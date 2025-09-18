"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { GoogleMap, Marker, InfoWindow, useJsApiLoader, DrawingManager, Polygon } from "@react-google-maps/api";
import { MarkerClusterer } from "@googlemaps/markerclusterer";
import { useGeofenceStore } from "@/lib/geofenceStore";
import * as turf from "@turf/turf";
import { pointInAnyPolygon, toTurfPolygon } from "@/lib/geo";
import { toast } from "sonner";

export type Incident = {
  id: string;
  type: 'SOS' | 'Crowd' | 'Fence';
  status: 'DISPATCHING' | 'ASSIGNED' | 'RESOLVED';
  lat: number;
  lng: number;
  zone?: string;
  time?: string;
  unit?: string;
};

interface Props {
  incidents: Incident[];
  initialCenter: google.maps.LatLngLiteral;
  initialZoom?: number;
  cluster?: boolean;
  height?: number;
  drawingEnabled?: boolean;
  onExitDrawing?: () => void;
}

const containerStyle = (h: number) => ({ width: '100%', height: `${h}px`, borderRadius: 16 } as const);

const mapOptions: google.maps.MapOptions = {
  disableDefaultUI: false,
  styles: [
    { elementType: 'geometry', stylers: [{ color: '#1f1f2e' }] },
    { elementType: 'labels.text.fill', stylers: [{ color: '#eaeaf0' }] },
    { elementType: 'labels.text.stroke', stylers: [{ color: '#1f1f2e' }] },
    { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#2c2c3c' }] },
    { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#171725' }] },
    { featureType: 'poi', stylers: [{ visibility: 'off' }] }
  ],
  clickableIcons: false,
  fullscreenControl: false,
  mapTypeControl: false,
  streetViewControl: false
};

const COLORS = { SOS: '#ef4444', Crowd: '#22c55e', Fence: '#3b82f6' } as const;

export default function IncidentMapGoogle({ incidents, initialCenter, initialZoom = 5, cluster = true, height = 480, drawingEnabled, onExitDrawing }: Props) {
  const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY;
  const { isLoaded, loadError } = useJsApiLoader({ id: 'google-map', googleMapsApiKey: key || '', libraries: ['drawing'] as any });
  const [selected, setSelected] = useState<string | null>(null);
  const [enableCluster, setEnableCluster] = useState(cluster);
  const mapRef = useRef<google.maps.Map | null>(null);
  const clusterRef = useRef<MarkerClusterer | null>(null);
  const markersRef = useRef<Map<string, google.maps.Marker>>(new Map());
  const { geofences, add, update, remove, select, selectedId, seedIfEmpty } = useGeofenceStore();
  const [flashId, setFlashId] = useState<string | null>(null);

  const onLoad = useCallback((map: google.maps.Map) => {
    mapRef.current = map;
    // seed demo fences around center
    seedIfEmpty(map.getCenter()?.toJSON() || initialCenter);
  }, []);

  useEffect(() => {
    if (!mapRef.current) return;
    // Create/update markers without recreating on every render
    const toKeep = new Set<string>();
    incidents.forEach((i) => {
      toKeep.add(i.id);
      let m = markersRef.current.get(i.id);
      if (!m) {
        m = new google.maps.Marker({ position: { lat: i.lat, lng: i.lng }, icon: dot(COLORS[i.type], i.type === 'SOS') });
        m.addListener('click', () => setSelected(i.id));
        markersRef.current.set(i.id, m);
        m.setMap(mapRef.current);
      } else {
        m.setPosition({ lat: i.lat, lng: i.lng });
        m.setIcon(dot(COLORS[i.type], i.type === 'SOS'));
      }
    });
    // Remove stale markers
    markersRef.current.forEach((marker, id) => {
      if (!toKeep.has(id)) { marker.setMap(null); markersRef.current.delete(id); }
    });

    if (enableCluster) {
      if (clusterRef.current) clusterRef.current.clearMarkers();
      clusterRef.current = new MarkerClusterer({ markers: Array.from(markersRef.current.values()), map: mapRef.current! });
    } else if (clusterRef.current) {
      clusterRef.current.clearMarkers();
      clusterRef.current = null;
    }
  }, [incidents, enableCluster]);

  // Helper: normalize Geofence -> Turf polygon (safe)
  function ringsEqual(a: number[], b: number[]) { return a.length === 2 && b.length === 2 && a[0] === b[0] && a[1] === b[1]; }

  // breach simulation: check incidents within active fences (level != Low)
  useEffect(() => {
    if (!mapRef.current) return;
    const fences = geofences.filter((g) => g.active && g.level !== 'Low');
    if (!fences.length || !incidents.length) return;
    const fencePaths = fences.filter((g) => Array.isArray(g.polygon) && g.polygon.length >= 3).map((g) => g.polygon as any);
    if (!fencePaths.length) return;
    for (const inc of incidents) {
      const insideIdx = pointInAnyPolygon({ lng: inc.lng, lat: inc.lat }, fencePaths as any);
      if (insideIdx >= 0) {
        const fence = fences[insideIdx];
        toast.warning(`Fence breach: ${fence.name}`);
        setFlashId(fence.id);
        setTimeout(() => setFlashId(null), 1200);
        break;
      }
    }
  }, [incidents, geofences]);

  const fitBounds = () => {
    if (!mapRef.current || incidents.length === 0) return;
    const b = new google.maps.LatLngBounds();
    incidents.forEach((i) => b.extend({ lat: i.lat, lng: i.lng }));
    mapRef.current.fitBounds(b);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'f') fitBounds();
      if (e.key.toLowerCase() === 'c') setEnableCluster((v) => !v);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (!key) return (
    <div className="h-[420px] md:h-[480px] rounded-2xl border border-white/10 bg-white/5 backdrop-blur flex items-center justify-center">
      <div className="text-sm text-muted-foreground">Map unavailable. Add NEXT_PUBLIC_GOOGLE_MAPS_KEY in .env.local</div>
    </div>
  );

  if (loadError) return <div className="h-[420px] md:h-[480px] rounded-2xl border border-white/10 bg-white/5 backdrop-blur flex items-center justify-center">Failed to load Google Maps.</div>;

  return (
    <div className="relative">
      {!isLoaded && <div className="absolute inset-0 animate-pulse bg-white/5 rounded-2xl" />}
      {isLoaded && (
        <GoogleMap onLoad={onLoad} center={initialCenter} zoom={initialZoom} options={mapOptions} mapContainerStyle={containerStyle(height)}>
          {/* Geofence polygons */}
          {geofences.map((g) => (
            <Polygon
              key={g.id}
              path={g.polygon}
              options={{ strokeColor: g.color, fillColor: g.color, fillOpacity: 0.2, strokeWeight: selectedId === g.id ? 4 : 2, clickable: true, zIndex: flashId === g.id ? 999 : 1 }}
              onClick={() => select(g.id)}
              editable={selectedId === g.id}
              draggable={false}
              onMouseUp={(e) => {
                // vertex edit complete triggers path changed
              }}
              onDragEnd={() => {}}
              onPathChanged={(poly) => {
                if (selectedId === g.id) {
                  const path = (poly as any).getPath?.().getArray?.().map((ll: google.maps.LatLng) => ll.toJSON()) || g.polygon;
                  update(g.id, { polygon: path });
                }
              }}
            />
          ))}
          {/* Drawing Manager */}
          {drawingEnabled && (
            <DrawingManager
              options={{ drawingMode: google.maps.drawing.OverlayType.POLYGON, polygonOptions: { strokeColor: '#9C45FF', fillColor: '#9C45FF', fillOpacity: 0.2, strokeWeight: 2 }, drawingControl: false }}
              onPolygonComplete={(poly) => {
                const path = poly.getPath().getArray().map((p) => p.toJSON());
                const id = add({ name: 'New Geofence', level: 'Low', proactive: false, rule: '', color: '#9C45FF', active: true, polygon: path, schedule: null, tags: [] });
                select(id);
                poly.setMap(null);
                onExitDrawing?.();
              }}
            />
          )}
          {selected && markersRef.current.get(selected) && (
            <InfoWindow anchor={markersRef.current.get(selected)!} onCloseClick={() => setSelected(null)}>
              <div className="text-sm">
                {(() => {
                  const d = incidents.find(i => i.id === selected)!;
                  return (
                    <div>
                      <div className="font-medium"><span className="inline-block w-2 h-2 rounded-full mr-2" style={{ background: COLORS[d.type] }} />{d.type}</div>
                      <div className="text-xs text-muted-foreground">Status: {d.status}</div>
                      {d.time && <div className="text-xs text-muted-foreground">Time: {d.time}</div>}
                      {d.zone && <div className="text-xs text-muted-foreground">Zone: {d.zone}</div>}
                      {d.unit && <div className="text-xs text-muted-foreground">Unit: {d.unit}</div>}
                    </div>
                  );
                })()}
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      )}
      <div className="absolute top-3 right-3 flex items-center gap-2">
        <button className="px-3 py-1 rounded-md text-xs bg-black/50 hover:bg-black/60" onClick={fitBounds} aria-label="Fit to results">Fit</button>
        <button className="px-3 py-1 rounded-md text-xs bg-black/50 hover:bg-black/60" onClick={() => setEnableCluster(v => !v)} aria-label="Toggle clustering">{enableCluster ? 'Cluster: On' : 'Cluster: Off'}</button>
        {selectedId && <button className="px-3 py-1 rounded-md text-xs bg-black/50 hover:bg-black/60" onClick={() => remove(selectedId)} aria-label="Delete geofence">Delete fence</button>}
      </div>
      <div className="absolute bottom-3 right-3 text-xs bg-black/50 px-2 py-1 rounded-md flex items-center gap-2">
        <span className="inline-flex items-center gap-1"><span className="w-2 h-2 rounded-full" style={{ background: COLORS.SOS }} /> SOS</span>
        <span className="inline-flex items-center gap-1"><span className="w-2 h-2 rounded-full" style={{ background: COLORS.Crowd }} /> Crowd</span>
        <span className="inline-flex items-center gap-1"><span className="w-2 h-2 rounded-full" style={{ background: COLORS.Fence }} /> Fence</span>
      </div>
      <style jsx global>{`
        @keyframes sosPulse { 0% { transform: scale(1); opacity: .8 } 50% { transform: scale(1.2); opacity: 1 } 100% { transform: scale(1); opacity: .8 } }
      `}</style>
    </div>
  );
}

function dot(color: string, pulse = false): google.maps.Symbol {
  return {
    path: google.maps.SymbolPath.CIRCLE,
    scale: 6,
    fillColor: color,
    fillOpacity: 1,
    strokeColor: 'white',
    strokeOpacity: 0.8,
    strokeWeight: 1
  } as google.maps.Symbol;
}


