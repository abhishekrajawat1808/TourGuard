"use client";
import { create } from "zustand";
import dayjs from "dayjs";
import { Geofence, Incident, RiskItem, Unit } from "./types";
import { assignUnit as _assignUnit, getGeofences, getIncidents, getUnits, riskFeed as _risk } from "./mock";

type Prefs = { language: 'English' | 'Hindi'; theme: 'light' | 'dark' };

type State = {
  incidents: Incident[];
  units: Unit[];
  geofences: Geofence[];
  riskFeed: RiskItem[];
  prefs: Prefs;
  setLanguage: (lang: Prefs['language']) => void;
  setTheme: (t: Prefs['theme']) => void;
  assignUnit: (incidentId: string, unitId: string) => void;
  updateIncident: (id: string, patch: Partial<Incident>) => void;
  refresh: () => void;
  clear: () => void;
};

const KEY = "tg-prefs";

const loadPrefs = (): Prefs => {
  if (typeof window === 'undefined') return { language: 'English', theme: 'dark' };
  try { return JSON.parse(localStorage.getItem(KEY) || "") || { language: 'English', theme: 'dark' }; }
  catch { return { language: 'English', theme: 'dark' }; }
};

export const useStore = create<State>((set, get) => ({
  incidents: getIncidents(),
  units: getUnits(),
  geofences: getGeofences(),
  riskFeed: _risk,
  prefs: loadPrefs(),
  setLanguage: (language) => set((s) => { const prefs = { ...s.prefs, language }; if (typeof window !== 'undefined') localStorage.setItem(KEY, JSON.stringify(prefs)); return { prefs }; }),
  setTheme: (theme) => set((s) => { const prefs = { ...s.prefs, theme }; if (typeof window !== 'undefined') localStorage.setItem(KEY, JSON.stringify(prefs)); return { prefs }; }),
  assignUnit: (incidentId, unitId) => set((s) => { _assignUnit(incidentId, unitId); return { incidents: getIncidents(), units: getUnits() }; }),
  updateIncident: (id, patch) => set((s) => ({ incidents: s.incidents.map(i => i.id === id ? { ...i, ...patch } : i) })),
  refresh: () => set(() => ({ incidents: getIncidents(), units: getUnits(), geofences: getGeofences() })),
  clear: () => set(() => ({ incidents: [], units: [], geofences: [], riskFeed: [] }))
}));

// Live updates simulation every 5s
if (typeof window !== 'undefined') {
  setInterval(() => {
    const { incidents } = useStore.getState();
    if (incidents.length === 0) return;
    const idx = Math.floor(Math.random() * incidents.length);
    const inc = incidents[idx];
    const nextStatus: Incident['status'] = inc.status === 'NEW' ? 'ASSIGNED' : inc.status === 'ASSIGNED' ? 'DISPATCHING' : inc.status === 'DISPATCHING' ? 'RESOLVED' : 'RESOLVED';
    useStore.getState().updateIncident(inc.id, { status: nextStatus, ts: Date.now() });
  }, 5000);
}


