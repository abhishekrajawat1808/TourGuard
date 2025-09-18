import { Geofence } from './geofenceStore';
import * as turf from '@turf/turf';

export type LngLat = { lng: number; lat: number };

export function closeRing(path: LngLat[]): LngLat[] {
  if (!path || path.length === 0) return [];
  const first = path[0];
  const last = path[path.length - 1];
  if (first.lat === last.lat && first.lng === last.lng) return path;
  return [...path, first];
}

export function isValidPolygon(path: LngLat[]): boolean {
  return Array.isArray(path) && path.length >= 3;
}

export function toTurfPolygon(path: LngLat[]) {
  if (!isValidPolygon(path)) return null;
  const closed = closeRing(path);
  const ring = closed.map((p) => [p.lng, p.lat]) as [number, number][];
  try {
    return turf.polygon([ring]);
  } catch {
    return null;
  }
}

export function toGeoJSON(geofences: Geofence[]): turf.FeatureCollection<turf.Polygon> {
  const features = geofences.map((g) => turf.polygon([
    closeRing(g.polygon).map((p) => [p.lng, p.lat])
  ], { id: g.id, name: g.name, level: g.level, proactive: g.proactive, rule: g.rule, color: g.color, active: g.active, schedule: g.schedule, tags: g.tags }));
  return turf.featureCollection(features);
}

export function fromGeoJSON(fc: any): Geofence[] {
  if (!fc || fc.type !== 'FeatureCollection') return [];
  const out: Geofence[] = [];
  for (const f of fc.features || []) {
    if (!f || f.geometry?.type !== 'Polygon') continue;
    const coords: [number, number][] = f.geometry.coordinates?.[0];
    if (!coords || coords.length < 3) continue;
    const props = f.properties || {};
    out.push({
      id: props.id || crypto.randomUUID(),
      name: props.name || 'Unnamed',
      level: props.level || 'Low',
      proactive: !!props.proactive,
      rule: props.rule || '',
      color: props.color || '#6B5CF6',
      active: props.active ?? true,
      polygon: coords.map(([lng, lat]) => ({ lat, lng })),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      schedule: props.schedule || null,
      tags: props.tags || []
    });
  }
  return out;
}

export function calcAreaKm2(path: google.maps.LatLngLiteral[]): number {
  const poly = toTurfPolygon(path as unknown as LngLat[]);
  if (!poly) return 0;
  return +(turf.area(poly) / 1_000_000).toFixed(2);
}

export function calcPerimeterKm(path: google.maps.LatLngLiteral[]): number {
  const line = turf.lineString(path.map((p) => [p.lng, p.lat]));
  return +(turf.length(line, { units: 'kilometers' })).toFixed(2);
}

export function pointInAnyPolygon(pt: LngLat, polys: LngLat[][]): number {
  const tPt = turf.point([pt.lng, pt.lat]);
  for (let i = 0; i < polys.length; i++) {
    const poly = toTurfPolygon(polys[i]);
    try { if (poly && turf.booleanPointInPolygon(tPt, poly)) return i; } catch {}
  }
  return -1;
}


