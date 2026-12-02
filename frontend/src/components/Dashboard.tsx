"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { logout } from "@/store/authSlice";
import {
  fetchTripStart,
  fetchTripSuccess,
  fetchTripFailure,
  selectDay,
  fetchDayDetailsSuccess,
  Activity,
} from "@/store/tripSlice";
import dynamic from "next/dynamic";
import { API_BASE_URL } from "@/config/api";
import TimelineSelector from "./dashboard/TimelineSelector";
import WeatherCard from "./dashboard/WeatherCard";
import ActivityList from "./dashboard/ActivityList";
import BudgetTab from "./dashboard/BudgetTab";
import DocumentsTab from "./dashboard/DocumentsTab";
import DeleteConfirmModal from "./dashboard/DeleteConfirmModal";

const MapComponent = dynamic(() => import("./MapComponent"), { ssr: false });

export default function Dashboard() {
  const dispatch = useDispatch();
  const auth = useSelector((state: RootState) => state.auth);
  const tripState = useSelector((state: RootState) => state.trip);

  const [activeTab, setActiveTab] = useState<"itinerary" | "budget" | "documents">("itinerary");
  const [deleteConfirmId, setDeleteConfirmId] = useState<number | null>(null);
  const [weather, setWeather] = useState<{ temp: number; emoji: string; description: string; cityName: string } | null>(null);

  // Carregar dados iniciais da viagem
  useEffect(() => {
    const loadTripData = async () => {
      dispatch(fetchTripStart());
      try {
        let res = await fetch(`${API_BASE_URL}/trips/1`, {
          headers: { Authorization: `Bearer ${auth.token}` },
        });
        if (res.status === 401) {
          dispatch(logout());
          return;
        }
        if (res.status === 404) {
          res = await fetch(`${API_BASE_URL}/trips`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${auth.token}`,
            },
            body: JSON.stringify({
              trip: {
                title: "Canadá 30 Dias 🇨🇦",
                start_date: new Date().toISOString().split("T")[0],
                end_date: new Date(Date.now() + 29 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
              },
            }),
          });
        }
        const trip = await res.json();
        dispatch(fetchTripSuccess(trip));
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "Erro ao carregar viagem.";
        dispatch(fetchTripFailure(message));
      }
    };

    loadTripData();
  }, [dispatch, auth.token]);

  // Carregar detalhes do dia selecionado
  useEffect(() => {
    if (!tripState.selectedDayId) return;

    const loadDayDetails = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/days/${tripState.selectedDayId}`, {
          headers: { Authorization: `Bearer ${auth.token}` },
        });
        if (res.status === 401) {
          dispatch(logout());
          return;
        }
        const day = await res.json();
        dispatch(fetchDayDetailsSuccess(day));
      } catch (err) {
        console.error("Erro ao carregar dia:", err);
      }
    };

    loadDayDetails();
  }, [tripState.selectedDayId, auth.token, dispatch]);

  // Buscar Clima do Dia
  useEffect(() => {
    const fetchWeather = async () => {
      if (!tripState.currentDayDetails) return;
      const acts = tripState.currentDayDetails.activities || [];
      const actWithCoords = acts.find((a) => a.latitude && a.longitude);

      const lat = actWithCoords ? actWithCoords.latitude : 45.4215;
      const lon = actWithCoords ? actWithCoords.longitude : -75.6972;
      const city = actWithCoords?.location_name || "Ottawa, ON";

      try {
        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code`
        );
        const data = await res.json();
        if (data.current) {
          const temp = Math.round(data.current.temperature_2m);
          setWeather({ temp, emoji: temp < 0 ? "❄️" : temp < 15 ? "⛅" : "☀️", description: "Clima Local", cityName: city });
        }
      } catch (err) {
        console.error("Erro ao obter previsão do tempo:", err);
      }
    };

    fetchWeather();
  }, [tripState.currentDayDetails]);

  const handleActivityAdded = (newAct: Activity) => {
    if (tripState.currentDayDetails) {
      const updatedActivities = [...(tripState.currentDayDetails.activities || []), newAct];
      dispatch(fetchDayDetailsSuccess({ ...tripState.currentDayDetails, activities: updatedActivities }));
    }
  };

  const handleDeleteActivity = async (id: number) => {
    try {
      const response = await fetch(`${API_BASE_URL}/activities/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${auth.token}` },
      });

      if (!response.ok) throw new Error("Erro ao excluir atividade");

      if (tripState.currentDayDetails) {
        const updatedActivities = (tripState.currentDayDetails.activities || []).filter((a) => a.id !== id);
        dispatch(fetchDayDetailsSuccess({ ...tripState.currentDayDetails, activities: updatedActivities }));
      }
      setDeleteConfirmId(null);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex flex-col min-h-screen pb-20">
      {/* Header */}
      <header className="bg-neutral-900 border-b border-neutral-800 px-4 py-4 sticky top-0 z-40 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-neutral-100">🇨🇦 Canadá 30 Dias</h1>
          <p className="text-xs text-neutral-400">Olá, {auth.user?.name}</p>
        </div>
        <button
          onClick={() => dispatch(logout())}
          className="text-xs font-semibold text-red-500 hover:text-red-400 bg-red-950/20 px-3 py-1.5 rounded-lg border border-red-900/30"
        >
          Sair
        </button>
      </header>

      <main className="flex-1 px-4 py-4 space-y-6">
        {/* Navigation Tabs */}
        <div className="flex bg-neutral-900 p-1 rounded-xl border border-neutral-800">
          <button
            onClick={() => setActiveTab("itinerary")}
            className={`flex-1 text-center py-2.5 rounded-lg font-semibold text-xs transition-all ${
              activeTab === "itinerary" ? "bg-red-600 text-white shadow-md shadow-red-900/20" : "text-neutral-400 hover:text-neutral-200"
            }`}
          >
            🗺️ Roteiro
          </button>
          <button
            onClick={() => setActiveTab("budget")}
            className={`flex-1 text-center py-2.5 rounded-lg font-semibold text-xs transition-all ${
              activeTab === "budget" ? "bg-red-600 text-white shadow-md shadow-red-900/20" : "text-neutral-400 hover:text-neutral-200"
            }`}
          >
            💸 Orçamento
          </button>
          <button
            onClick={() => setActiveTab("documents")}
            className={`flex-1 text-center py-2.5 rounded-lg font-semibold text-xs transition-all ${
              activeTab === "documents" ? "bg-red-600 text-white shadow-md shadow-red-900/20" : "text-neutral-400 hover:text-neutral-200"
            }`}
          >
            📁 Arquivos
          </button>
        </div>

        {/* Tab 1: Itinerary */}
        {activeTab === "itinerary" && (
          <div className="space-y-6 animate-fadeIn">
            <TimelineSelector
              days={tripState.days}
              selectedDayId={tripState.selectedDayId}
              onSelectDay={(id) => dispatch(selectDay(id))}
            />

            {tripState.currentDayDetails && (
              <div className="space-y-4">
                <WeatherCard weather={weather} />

                <MapComponent activities={tripState.currentDayDetails.activities || []} />

                <ActivityList
                  currentDay={tripState.currentDayDetails}
                  token={auth.token}
                  onActivityAdded={handleActivityAdded}
                  onRequestDelete={(id) => setDeleteConfirmId(id)}
                />
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Budget */}
        {activeTab === "budget" && tripState.activeTrip && (
          <BudgetTab tripId={tripState.activeTrip.id} token={auth.token} />
        )}

        {/* Tab 3: Documents */}
        {activeTab === "documents" && tripState.activeTrip && (
          <DocumentsTab tripId={tripState.activeTrip.id} token={auth.token} />
        )}
      </main>

      <DeleteConfirmModal
        isOpen={deleteConfirmId !== null}
        onClose={() => setDeleteConfirmId(null)}
        onConfirm={() => {
          if (deleteConfirmId) handleDeleteActivity(deleteConfirmId);
        }}
      />
    </div>
  );
}
