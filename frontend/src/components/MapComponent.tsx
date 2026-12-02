"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

interface MapComponentProps {
  activities: Array<{
    id: number;
    title: string;
    latitude?: number | string;
    longitude?: number | string;
    location_name?: string;
  }>;
}

export default function MapComponent({ activities }: MapComponentProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    delete (L.Icon.Default.prototype as unknown as { _getIconUrl?: unknown })._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
      iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
      shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
    });

    const map = L.map(containerRef.current).setView([45.4215, -75.6972], 5); // Default Ottawa coordinates

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    const markersLayer = L.layerGroup().addTo(map);
    markersLayerRef.current = markersLayer;
    mapRef.current = map;

    // Ajuste de tamanho após montagem para garantir tiles visíveis
    setTimeout(() => {
      map.invalidateSize();
    }, 150);

    return () => {
      map.remove();
      mapRef.current = null;
      markersLayerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const markersLayer = markersLayerRef.current;
    if (!map || !markersLayer) return;

    markersLayer.clearLayers();

    const validActivities = activities.filter(
      (a) => a.latitude && a.longitude && !isNaN(Number(a.latitude)) && !isNaN(Number(a.longitude))
    );

    if (validActivities.length > 0) {
      const markers: L.Marker[] = [];
      validActivities.forEach((act) => {
        const marker = L.marker([Number(act.latitude), Number(act.longitude)])
          .bindPopup(`<b>${act.title}</b><br>${act.location_name || ""}`);
        markersLayer.addLayer(marker);
        markers.push(marker);
      });

      const group = L.featureGroup(markers);
      map.fitBounds(group.getBounds().pad(0.2));
    }
  }, [activities]);

  return (
    <div className="w-full h-64 rounded-2xl overflow-hidden border border-neutral-800 shadow-inner relative z-0">
      <div ref={containerRef} className="w-full h-full bg-neutral-900" />
    </div>
  );
}
