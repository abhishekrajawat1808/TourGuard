"use client";
import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { useStore } from "@/lib/store";

export default function AdminMap() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { incidents } = useStore();

  useEffect(() => {
    if (!ref.current) return;
    const map = new maplibregl.Map({
      container: ref.current,
      style: "https://demotiles.maplibre.org/style.json",
      center: [73.8567, 18.5204],
      zoom: 9
    });
    incidents.forEach((i) => {
      const el = document.createElement('div');
      el.className = 'rounded-full w-3 h-3';
      el.style.background = i.type === 'SOS' ? '#ef4444' : i.type === 'Fence' ? '#f59e0b' : '#22d3ee';
      new maplibregl.Marker({ element: el }).setLngLat([i.lng, i.lat]).addTo(map);
    });
    return () => map.remove();
  }, []);

  return <div ref={ref} className="w-full h-[360px] rounded-md overflow-hidden" />;
}


