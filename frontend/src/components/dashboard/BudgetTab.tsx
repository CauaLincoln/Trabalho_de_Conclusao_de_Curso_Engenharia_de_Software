"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { fetchBudgetStart, fetchBudgetSuccess, fetchBudgetFailure } from "@/store/budgetSlice";
import { API_BASE_URL } from "@/config/api";

interface BudgetTabProps {
  tripId: number;
  token: string | null;
}

export default function BudgetTab({ tripId, token }: BudgetTabProps) {
  const dispatch = useDispatch();
  const budgetState = useSelector((state: RootState) => state.budget);

  const [showAddExpense, setShowAddExpense] = useState(false);
  const [expCategory, setExpCategory] = useState("Alimentação");
  const [expCad, setExpCad] = useState("");
  const [expBrl, setExpBrl] = useState("");

  const loadBudgetBalances = async () => {
    if (!token) return;
    dispatch(fetchBudgetStart());
    try {
      const res = await fetch(`${API_BASE_URL}/trips/${tripId}/budget`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const balances = await res.json();
      dispatch(fetchBudgetSuccess(balances));
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Erro ao obter orçamentos.";
      dispatch(fetchBudgetFailure(message));
    }
  };

  useEffect(() => {
    let isMounted = true;
    if (!token) return;

    dispatch(fetchBudgetStart());
    fetch(`${API_BASE_URL}/trips/${tripId}/budget`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((balances) => {
        if (isMounted) dispatch(fetchBudgetSuccess(balances));
      })
      .catch((err: unknown) => {
        const message = err instanceof Error ? err.message : "Erro ao obter orçamentos.";
        if (isMounted) dispatch(fetchBudgetFailure(message));
      });

    return () => {
      isMounted = false;
    };
  }, [tripId, token, dispatch]);

  const handleAddExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;

    try {
      const response = await fetch(`${API_BASE_URL}/expenses`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          expense: {
            trip_id: tripId,
            amount_cad: parseFloat(expCad) || 0,
            amount_brl: parseFloat(expBrl) || 0,
            category: expCategory,
          },
        }),
      });

      if (!response.ok) throw new Error("Erro ao salvar despesa");

      setExpCad("");
      setExpBrl("");
      setShowAddExpense(false);
      loadBudgetBalances();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 space-y-4">
        <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
          <h3 className="font-bold text-neutral-100">Divisão de Custos (Trio)</h3>
          <button
            onClick={() => setShowAddExpense(!showAddExpense)}
            className="text-xs text-red-500 font-semibold hover:text-red-400"
          >
            {showAddExpense ? "Cancelar" : "+ Nova Despesa"}
          </button>
        </div>

        {showAddExpense && (
          <form onSubmit={handleAddExpense} className="bg-neutral-950 p-3.5 rounded-xl border border-neutral-800 space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] text-neutral-500 font-bold uppercase">CAD ($)</label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="Ex: 50.00"
                  value={expCad}
                  onChange={(e) => setExpCad(e.target.value)}
                  required
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-500 text-neutral-100"
                />
              </div>
              <div>
                <label className="text-[10px] text-neutral-500 font-bold uppercase">BRL (R$)</label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="Ex: 250.00"
                  value={expBrl}
                  onChange={(e) => setExpBrl(e.target.value)}
                  required
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-500 text-neutral-100"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] text-neutral-500 font-bold uppercase">Categoria</label>
                <select
                  value={expCategory}
                  onChange={(e) => setExpCategory(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-500 text-neutral-300"
                >
                  <option value="Hospedagem">Hospedagem</option>
                  <option value="Alimentação">Alimentação</option>
                  <option value="Transporte">Transporte</option>
                  <option value="Lazer">Lazer</option>
                </select>
              </div>
              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full bg-red-600 text-white font-semibold py-2 rounded-lg text-xs hover:bg-red-500"
                >
                  Salvar Despesa
                </button>
              </div>
            </div>
          </form>
        )}

        {budgetState.loading ? (
          <p className="text-xs text-neutral-500 text-center py-4">Carregando balanço...</p>
        ) : budgetState.balances ? (
          <div className="space-y-4">
            {Object.entries(budgetState.balances).map(([userId, data]) => {
              const balanceCad = data.balance_cad;
              const balanceBrl = data.balance_brl;
              return (
                <div key={userId} className="bg-neutral-950 p-3.5 rounded-xl border border-neutral-850 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-neutral-200 text-sm">{data.name}</span>
                    <span className="text-xs text-neutral-400">
                      Total Pago: <b className="text-neutral-200">${data.paid_cad.toFixed(2)}</b> (R$ {data.paid_brl.toFixed(2)})
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-1 border-t border-neutral-900">
                    <span className="text-neutral-500">Saldo Geral:</span>
                    <span className={`font-bold ${balanceCad >= 0 ? "text-green-500" : "text-red-500"}`}>
                      {balanceCad >= 0 ? "+" : ""}${balanceCad.toFixed(2)} / {balanceBrl >= 0 ? "+" : ""}R$ {balanceBrl.toFixed(2)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-xs text-neutral-600 italic py-4 text-center">Nenhum cálculo disponível.</p>
        )}
      </div>
    </div>
  );
}
