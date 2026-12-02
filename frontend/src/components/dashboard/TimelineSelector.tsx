"use client";

import { Day } from "@/store/tripSlice";

interface TimelineSelectorProps {
  days: Day[];
  selectedDayId: number | null;
  onSelectDay: (id: number) => void;
}

export default function TimelineSelector({
  days,
  selectedDayId,
  onSelectDay,
}: TimelineSelectorProps) {
  return (
    <div className="space-y-2">
      <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider">Selecione o Dia</span>
      <div className="flex overflow-x-auto gap-2.5 pb-2 scrollbar-thin">
        {days.map((day) => {
          const isSelected = selectedDayId === day.id;
          return (
            <button
              key={day.id}
              onClick={() => onSelectDay(day.id)}
              className={`flex-shrink-0 px-4 py-2.5 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1 transition-all ${
                isSelected
                  ? "bg-red-600 border-red-500 text-white shadow-lg shadow-red-900/20 scale-105"
                  : "bg-neutral-900 border-neutral-800 text-neutral-400 hover:border-neutral-700"
              }`}
            >
              <span>Dia {day.day_number}</span>
              <span className="text-[10px] opacity-70">
                {new Date(day.date + "T00:00:00").toLocaleDateString("pt-BR", { day: "2-digit", month: "short" })}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
