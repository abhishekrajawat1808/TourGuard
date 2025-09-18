"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Dialog, DialogContent, Button } from "../ui";
import maplibregl, { Map } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { getNearbyPlaceById, mockRisks, mockRoute } from "@/lib/mock";

const style = {
  version: 8,
  sources: {
    osm: { type: "raster", tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"], tileSize: 256, attribution: "© OpenStreetMap" }
  },
  layers: [{ id: "osm", type: "raster", source: "osm" }]
} as const;

export default function FullRouteMap({ open, onOpenChange, centerPlaceId }: { open: boolean; onOpenChange: (v: boolean) => void; centerPlaceId?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<Map | null>(null);
  const [ready, setReady] = useState(false);
  const [userDot, setUserDot] = useState<[number, number] | null>(null);

  const routeGeo = useMemo(() => ({ type: 'FeatureCollection', features: [{ type: 'Feature', geometry: { type: 'LineString', coordinates: mockRoute }, properties: {} }] }), []);
  const riskGeo = useMemo(() => ({ type: 'FeatureCollection', features: mockRisks.map(([lng, lat, intensity]) => ({ type: 'Feature', geometry: { type: 'Point', coordinates: [lng, lat] }, properties: { intensity } })) }), []);

  useEffect(() => {
    if (!open) return;
    if (!ref.current) return;
    const center = centerPlaceId ? [getNearbyPlaceById(centerPlaceId)?.lng || 73.8567, getNearbyPlaceById(centerPlaceId)?.lat || 18.5204] : mockRoute[0];
    const map = new maplibregl.Map({ container: ref.current, style: style as any, center: center as any, zoom: 12 });
    mapRef.current = map;
    map.on('load', () => {
      setReady(true);
      map.addSource('route', { type: 'geojson', data: routeGeo as any });
      map.addLayer({ id: 'route-line', type: 'line', source: 'route', paint: { 'line-color': ['interpolate', ['linear'], ['line-progress'], 0, '#2E65F3', 1, '#9C45FF'], 'line-width': 5, 'line-cap': 'round', 'line-join': 'round' } });
      map.addSource('risks', { type: 'geojson', data: riskGeo as any });
      map.addLayer({ id: 'risk-circles', type: 'circle', source: 'risks', paint: { 'circle-radius': ['interpolate', ['linear'], ['get', 'intensity'], 0, 4, 1, 12], 'circle-color': ['interpolate', ['linear'], ['get', 'intensity'], 0, '#FFE08A', 0.6, '#FF8A00', 1, '#FF3B30'], 'circle-opacity': 0.6 } });
      // place marker if provided
      if (centerPlaceId) {
        const p = getNearbyPlaceById(centerPlaceId);
        if (p) addDot(map, [p.lng, p.lat], '#ffffff');
      }
    });
    const watch = navigator.geolocation?.watchPosition?.((pos) => {
      const coord: [number, number] = [pos.coords.longitude, pos.coords.latitude];
      setUserDot(coord);
      if (mapRef.current) addDot(mapRef.current, coord, '#22d3ee');
    });
    return () => { if (typeof watch === 'number') navigator.geolocation.clearWatch(watch); map.remove(); };
  }, [open, centerPlaceId]);

  function fit() {
    if (!mapRef.current) return;
    const b = new maplibregl.LngLatBounds();
    mockRoute.forEach((c) => b.extend(c as any));
    mapRef.current.fitBounds(b, { padding: 40 });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-lg">Full Map</h3>
          <div className="flex items-center gap-2">
            <Button aria-label="Fit to route" onClick={fit}>Fit to route</Button>
            <Button aria-label="Close" variant="ghost" onClick={() => onOpenChange(false)}>Close</Button>
          </div>
        </div>
        <div ref={ref} className="h-[70vh] rounded-md border border-white/10 overflow-hidden" />
        <div className="absolute bottom-3 right-4 text-[10px] opacity-70">© OpenStreetMap</div>
        {!ready && <div className="absolute inset-0 flex items-center justify-center text-xs text-muted-foreground">Loading map…</div>}
      </DialogContent>
    </Dialog>
  );
}

function addDot(map: Map, coord: [number, number], color: string) {
  const el = document.createElement('div');
  el.style.width = '10px'; el.style.height = '10px'; el.style.borderRadius = '9999px'; el.style.background = color; el.style.boxShadow = '0 0 0 2px rgba(255,255,255,0.6)';
  new maplibregl.Marker({ element: el }).setLngLat(coord).addTo(map);
}


