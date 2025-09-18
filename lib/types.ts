export type IncidentType = 'SOS' | 'Fence' | 'Crowd';
export type IncidentStatus = 'NEW' | 'ASSIGNED' | 'DISPATCHING' | 'RESOLVED';

export interface Incident {
  id: string;
  type: IncidentType;
  status: IncidentStatus;
  lat: number;
  lng: number;
  priority: 1 | 2 | 3;
  ts: number;
  zone: string;
  summary: string;
}

export interface Unit {
  id: string;
  name: string;
  status: 'Available' | 'Busy' | 'Offline';
  lat: number;
  lng: number;
  utilization: number; // 0..100
}

export interface Geofence {
  id: string;
  name: string;
  polygon: [number, number][];
  rule: string;
  proactive: boolean;
}

export interface RiskItem {
  id: string;
  kind: 'Official' | 'Community' | 'System';
  message: string;
  ts: number;
}

export interface NearbyPlace {
  id: string;
  name: string;
  kind: 'Police' | 'Hospital' | 'Tourist' | 'Embassy' | 'Ambulance';
  distanceKm: number;
  tel?: string;
}

export interface TravelerProfile {
  id: string;
  name: string;
  passportId: string;
  nationality: string;
  photoUrl?: string;
}


