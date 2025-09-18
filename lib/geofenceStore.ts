"use client";
import { create } from 'zustand';
import { nanoid } from 'nanoid';

export type Geofence = {
  id: string;
  name: string;
  level: 'Low' | 'Medium' | 'High';
  proactive: boolean;
  rule: string;
  color: string;
  active: boolean;
  polygon: google.maps.LatLngLiteral[];
  createdAt: string;
  updatedAt: string;
  schedule?: { days: number[]; start: string; end: string } | null;
  tags?: string[];
};

type State = {
  geofences: Geofence[];
  selectedId: string | null;
  add: (g: Omit<Geofence, 'id' | 'createdAt' | 'updatedAt'>) => string;
  update: (id: string, patch: Partial<Geofence>) => void;
  remove: (id: string) => void;
  select: (id: string | null) => void;
  setActive: (id: string, active: boolean) => void;
  replaceAll: (list: Geofence[]) => void;
  seedIfEmpty: (center: google.maps.LatLngLiteral) => void;
};

const KEY = 'tg-geofences';

function load(): Geofence[] {
  if (typeof window === 'undefined') return [];
  try { return JSON.parse(localStorage.getItem(KEY) || '[]') as Geofence[]; } catch { return []; }
}

function save(list: Geofence[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEY, JSON.stringify(list));
}

export const useGeofenceStore = create<State>((set, get) => ({
  geofences: load(),
  selectedId: null,
  add: (g) => {
    const id = nanoid();
    const now = new Date().toISOString();
    const next = [...get().geofences, { ...g, id, createdAt: now, updatedAt: now }];
    save(next); set({ geofences: next, selectedId: id });
    return id;
  },
  update: (id, patch) => {
    const now = new Date().toISOString();
    const next = get().geofences.map(f => f.id === id ? { ...f, ...patch, updatedAt: now } : f);
    save(next); set({ geofences: next });
  },
  remove: (id) => {
    const next = get().geofences.filter(f => f.id !== id);
    save(next); set({ geofences: next, selectedId: null });
  },
  select: (id) => set({ selectedId: id }),
  setActive: (id, active) => get().update(id, { active }),
  replaceAll: (list) => { save(list); set({ geofences: list }); },
  seedIfEmpty: (center) => {
    if (get().geofences.length > 0) return;
    const mk = (name: string, level: Geofence['level'], color: string, dx: number, dy: number): Omit<Geofence, 'id' | 'createdAt' | 'updatedAt'> => ({
      name, level, color, proactive: true, rule: 'Crowd threshold & time window', active: true,
      polygon: [
        { lat: center.lat + dy, lng: center.lng + dx },
        { lat: center.lat + dy + 0.05, lng: center.lng + dx + 0.02 },
        { lat: center.lat + dy - 0.03, lng: center.lng + dx + 0.05 }
      ],
      schedule: null, tags: []
    });
    get().add(mk('Old City', 'Medium', '#f59e0b', -0.1, -0.05));
    get().add(mk('Riverfront', 'High', '#ef4444', 0.1, 0.0));
    get().add(mk('Stadium', 'Medium', '#3b82f6', 0.0, 0.1));
  }
}));
