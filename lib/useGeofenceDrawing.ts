'use client';
import { useMemo } from 'react';
import { calcAreaKm2, isValidPolygon, closeRing, type LngLat } from './geo';

export function useGeofenceDrawing(path: LngLat[]) {
  const stats = useMemo(() => {
    const vertices = path.length;
    const valid = isValidPolygon(path);
    const areaKm2 = valid ? calcAreaKm2(path as any) : 0;
    const closedPreview = closeRing(path);
    return { vertices, valid, areaKm2, closedPreview };
  }, [path]);
  return stats;
}


