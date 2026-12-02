"use client";

import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { Day, Activity } from "@/store/tripSlice";
import { API_BASE_URL } from "@/config/api";

interface LocationSuggestion {
  display_name: string;
  name?: string;
  lat: string;
  lon: string;
}

interface ActivityListProps {
  currentDay: Day;
  token: string | null;
  onActivityAdded: (act: Activity) => void;
  onRequestDelete: (id: number) => void;
}

export default function ActivityList({
  currentDay,
  token,
  onActivityAdded,
  onRequestDelete,
}: ActivityListProps) {
  const [showAddActivity, setShowAddActivity] = useState(false);
  const [actTitle, setActTitle] = useState("");
  const [actLoc, setActLoc] = useState("");
  const [actLat, setActLat] = useState("");
  const [actLon, setActLon] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState<LocationSuggestion[]>([]);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    if (searchQuery.trim().length < 3) return;

    const delayDebounce = setTimeout(async () => {
      setSearching(true);
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}&countrycodes=ca&limit=5`,
          { headers: { "Accept-Language": "pt-BR,en" } }
        );
        const data = await res.json();
        setSuggestions(data);
      } catch (err) {
        console.error("Erro ao buscar locais:", err);
      } finally {
        setSearching(false);
      }
    }, 600);

    return () => clearTimeout(delayDebounce);
  }, [searchQuery]);

  const handleAddActivity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;

    try {
      const response = await fetch(`${API_BASE_URL}/activities`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          activity: {
            day_id: currentDay.id,
            title: actTitle,
            location_name: actLoc,
            latitude: actLat ? parseFloat(actLat) : null,
            longitude: actLon ? parseFloat(actLon) : null,
          },
        }),
      });

      if (!response.ok) throw new Error("Erro ao criar atividade");

      const newAct = await response.json();
      onActivityAdded(newAct);

      setActTitle("");
      setActLoc("");
      setActLat("");
      setActLon("");
      setSearchQuery("");
      setShowAddActivity(false);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-bold text-neutral-300 uppercase tracking-wider">Atividades do Dia</h4>
        <button
          onClick={() => setShowAddActivity(!showAddActivity)}
          className="text-xs text-red-500 font-semibold hover:text-red-400"
        >
          {showAddActivity ? "Cancelar" : "+ Nova"}
        </button>
      </div>

      {showAddActivity && (
        <form onSubmit={handleAddActivity} className="bg-neutral-950 p-3.5 rounded-xl border border-neutral-800 space-y-3">
          <input
            type="text"
            placeholder="Título da Atividade"
            value={actTitle}
            onChange={(e) => setActTitle(e.target.value)}
            required
            className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-500 text-neutral-100"
          />
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar Local (Ex: CN Tower, Toronto)"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (e.target.value.trim().length < 3) setSuggestions([]);
              }}
              className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-500 text-neutral-100"
            />
            {searching && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-neutral-500 animate-pulse">
                Buscando...
              </div>
            )}
            {suggestions.length > 0 && (
              <div className="absolute left-0 right-0 mt-1 bg-neutral-900 border border-neutral-800 rounded-lg shadow-xl z-50 max-h-48 overflow-y-auto">
                {suggestions.map((sug, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setActLoc(sug.name || sug.display_name.split(",")[0]);
                      setActLat(sug.lat);
                      setActLon(sug.lon);
                      setSearchQuery(sug.display_name);
                      setSuggestions([]);
                    }}
                    className="w-full text-left px-3 py-2 text-xs text-neutral-300 hover:bg-neutral-800 border-b border-neutral-850 last:border-0 truncate"
                  >
                    {sug.display_name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {actLoc && (
            <div className="bg-neutral-950 p-2.5 rounded-lg border border-neutral-850/80 text-[11px] text-neutral-400 space-y-1">
              <div>
                <span className="font-bold text-neutral-300">Local:</span> {actLoc}
              </div>
              <div className="flex gap-4">
                <div>
                  <span className="font-bold text-neutral-300">Lat:</span> {parseFloat(actLat).toFixed(4)}
                </div>
                <div>
                  <span className="font-bold text-neutral-300">Lon:</span> {parseFloat(actLon).toFixed(4)}
                </div>
              </div>
            </div>
          )}
          <button
            type="submit"
            className="w-full bg-red-600 text-white font-semibold py-2 rounded-lg text-xs hover:bg-red-500"
          >
            Salvar Atividade
          </button>
        </form>
      )}

      <div className="space-y-2">
        {currentDay.activities && currentDay.activities.length > 0 ? (
          currentDay.activities.map((act) => (
            <div key={act.id} className="bg-neutral-950 p-3 rounded-xl border border-neutral-850 flex items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="text-base mt-0.5">📌</span>
                <div>
                  <div className="font-semibold text-neutral-200 text-sm">{act.title}</div>
                  {act.location_name && <div className="text-xs text-neutral-500">{act.location_name}</div>}
                </div>
              </div>
              <button
                type="button"
                onClick={() => onRequestDelete(act.id)}
                className="text-neutral-500 hover:text-red-500 p-1.5 rounded-lg hover:bg-red-950/20 transition-colors"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))
        ) : (
          <p className="text-xs text-neutral-600 italic py-4 text-center">Nenhuma atividade planejada para este dia.</p>
        )}
      </div>
    </div>
  );
}
