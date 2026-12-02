"use client";

interface WeatherCardProps {
  weather: {
    temp: number;
    emoji: string;
    description: string;
    cityName: string;
  } | null;
}

export default function WeatherCard({ weather }: WeatherCardProps) {
  if (!weather) return null;

  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <span className="text-3xl">{weather.emoji}</span>
        <div>
          <div className="font-bold text-neutral-100 text-sm">{weather.cityName}</div>
          <div className="text-xs text-neutral-400">{weather.description}</div>
        </div>
      </div>
      <div className="text-2xl font-black text-neutral-100">{weather.temp}°C</div>
    </div>
  );
}
