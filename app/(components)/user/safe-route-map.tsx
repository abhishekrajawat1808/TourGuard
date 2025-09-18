"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import maplibregl, { Map } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

type Props = {
  start?: string;
  end?: string;
  points: [number, number][];
  risks: [number, number, number][];
};

const style = {
  version: 8,
  sources: {
    osm: {
      type: "raster",
      tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
      tileSize: 256,
      attribution: "© OpenStreetMap"
    }
  },
  layers: [{ id: "osm", type: "raster", source: "osm" }]
} as const;

export default function SafeRouteMap({ points, risks }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<Map | null>(null);
  const [ready, setReady] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const routeGeo = useMemo(() => ({ type: 'FeatureCollection', features: [{ type: 'Feature', geometry: { type: 'LineString', coordinates: points }, properties: {} }] }), [points]);
  const riskGeo = useMemo(() => ({ type: 'FeatureCollection', features: risks.map(([lng, lat, intensity]) => ({ type: 'Feature', geometry: { type: 'Point', coordinates: [lng, lat] }, properties: { intensity } })) }), [risks]);

  useEffect(() => {
    if (!ref.current) return;
    try {
      const map = new maplibregl.Map({ container: ref.current, style: style as any, center: points[0] || [73.8567, 18.5204], zoom: 12 });
      mapRef.current = map;
      map.on('load', () => {
        setReady(true);
        map.addSource('route', { type: 'geojson', data: routeGeo as any });
        map.addLayer({ id: 'route-line', type: 'line', source: 'route', paint: { 'line-color': ['interpolate', ['linear'], ['line-progress'], 0, '#2E65F3', 1, '#9C45FF'], 'line-width': 5, 'line-cap': 'round', 'line-join': 'round' } });
        map.addSource('risks', { type: 'geojson', data: riskGeo as any });
        map.addLayer({ id: 'risk-circles', type: 'circle', source: 'risks', paint: { 'circle-radius': ['interpolate', ['linear'], ['get', 'intensity'], 0, 4, 1, 12], 'circle-color': ['interpolate', ['linear'], ['get', 'intensity'], 0, '#FFE08A', 0.6, '#FF8A00', 1, '#FF3B30'], 'circle-opacity': 0.6 } });
        // start/end markers
        if (points.length > 0) addDot(map, points[0], '#30D158');
        if (points.length > 1) addDot(map, points[points.length - 1], '#FFB020');
      });
      return () => map.remove();
    } catch (e: any) {
      setErr(e?.message || 'Map error');
    }
  }, []);

  useEffect(() => {
    if (!ready || !mapRef.current) return;
    const m = mapRef.current;
    (m.getSource('route') as any)?.setData(routeGeo as any);
    (m.getSource('risks') as any)?.setData(riskGeo as any);
  }, [routeGeo, riskGeo, ready]);

  function useMyLocation() {
    if (!navigator.geolocation || !mapRef.current) return;
    navigator.geolocation.getCurrentPosition((pos) => {
      const lng = pos.coords.longitude; const lat = pos.coords.latitude;
      addDot(mapRef.current!, [lng, lat], '#22d3ee');
      mapRef.current!.flyTo({ center: [lng, lat], zoom: 14 });
    });
  }

  return (
    <div className="relative">
      {err ? (
        <div className="h-56 md:h-72 rounded-2xl border border-white/10 bg-black/10 flex items-center justify-center">Map failed, showing placeholder.</div>
      ) : (
        <div ref={ref} className="h-56 md:h-72 rounded-2xl border border-white/10 overflow-hidden" />
      )}
      <button onClick={useMyLocation} aria-label="Use my location" title="Use my location" className="absolute top-2 left-2 text-xs px-2 py-1 rounded-md bg-black/50 hover:bg-black/60">Use my location</button>
      <div className="absolute bottom-1 right-2 text-[10px] opacity-70">© OpenStreetMap</div>
      {!ready && !err && <div className="absolute inset-0 flex items-center justify-center text-xs text-muted-foreground">Loading map…</div>}
    </div>
  );
}

function addDot(map: Map, coord: [number, number], color: string) {
  const el = document.createElement('div');
  el.style.width = '10px'; el.style.height = '10px'; el.style.borderRadius = '9999px'; el.style.background = color; el.style.boxShadow = '0 0 0 2px rgba(255,255,255,0.6)';
  new maplibregl.Marker({ element: el }).setLngLat(coord).addTo(map);
}


