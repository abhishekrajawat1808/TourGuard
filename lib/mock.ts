import { Geofence, Incident, NearbyPlace, RiskItem, Unit, TravelerProfile } from "./types";

let incidents: Incident[] = [
  { id: "TG-201", type: "SOS", status: "NEW", lat: 18.5204, lng: 73.8567, priority: 1, ts: Date.now()-1000*60*1, zone: "Camp", summary: "Tourist SOS near station" },
  { id: "TG-202", type: "Fence", status: "NEW", lat: 18.531, lng: 73.85, priority: 2, ts: Date.now()-1000*60*5, zone: "Old City", summary: "Geofence breach riverfront" },
  { id: "TG-203", type: "Crowd", status: "ASSIGNED", lat: 19.076, lng: 72.878, priority: 2, ts: Date.now()-1000*60*8, zone: "Link Rd", summary: "Crowd surge near mall" },
  { id: "TG-204", type: "SOS", status: "DISPATCHING", lat: 28.6139, lng: 77.209, priority: 1, ts: Date.now()-1000*60*10, zone: "Connaught", summary: "Medical help requested" },
  { id: "TG-205", type: "Fence", status: "RESOLVED", lat: 12.9716, lng: 77.5946, priority: 3, ts: Date.now()-1000*60*20, zone: "MG Rd", summary: "Fence breach resolved" },
  { id: "TG-206", type: "Crowd", status: "NEW", lat: 22.5726, lng: 88.3639, priority: 3, ts: Date.now()-1000*60*25, zone: "Park St", summary: "Procession planned" },
  { id: "TG-207", type: "SOS", status: "NEW", lat: 13.0827, lng: 80.2707, priority: 1, ts: Date.now()-1000*60*30, zone: "Marina", summary: "Lost child report" },
  { id: "TG-208", type: "Crowd", status: "ASSIGNED", lat: 26.9124, lng: 75.7873, priority: 2, ts: Date.now()-1000*60*35, zone: "Hawa Mahal", summary: "Tourist crowd spike" },
  { id: "TG-209", type: "Fence", status: "NEW", lat: 18.5704, lng: 73.908, priority: 2, ts: Date.now()-1000*60*40, zone: "Koregaon", summary: "Restricted zone entry" },
  { id: "TG-210", type: "SOS", status: "NEW", lat: 18.501, lng: 73.867, priority: 1, ts: Date.now()-1000*60*48, zone: "Shivajinagar", summary: "Accident minor injury" },
  { id: "TG-211", type: "Crowd", status: "NEW", lat: 18.558, lng: 73.89, priority: 3, ts: Date.now()-1000*60*55, zone: "University", summary: "Sports event" },
  { id: "TG-212", type: "Fence", status: "ASSIGNED", lat: 18.59, lng: 73.93, priority: 2, ts: Date.now()-1000*60*58, zone: "Stadium", summary: "Perimeter breach" }
];

let units: Unit[] = [
  { id: "U-1", name: "Medic Van 1", status: "Available", lat: 18.52, lng: 73.86, utilization: 42 },
  { id: "U-2", name: "Patrol 5", status: "Busy", lat: 18.53, lng: 73.85, utilization: 78 },
  { id: "U-3", name: "Rescue Bike 2", status: "Available", lat: 18.55, lng: 73.88, utilization: 20 },
  { id: "U-4", name: "Fire Response", status: "Offline", lat: 18.51, lng: 73.87, utilization: 0 },
  { id: "U-5", name: "Medic Van 2", status: "Busy", lat: 18.57, lng: 73.9, utilization: 65 },
  { id: "U-6", name: "Patrol 2", status: "Available", lat: 18.49, lng: 73.84, utilization: 33 }
];

let geofences = [
  { id: "G-1", name: "Old City", polygon: [[73.84,18.5],[73.86,18.5],[73.86,18.54],[73.84,18.54]], rule: "18:00-22:00 high crowd", proactive: true },
  { id: "G-2", name: "Riverfront", polygon: [[73.9,18.55],[73.93,18.55],[73.93,18.58],[73.9,18.58]], rule: "Water level alert", proactive: false },
  { id: "G-3", name: "Stadium", polygon: [[73.92,18.6],[73.95,18.6],[73.95,18.63],[73.92,18.63]], rule: "Event crowd mgmt", proactive: true },
  { id: "G-4", name: "Fort", polygon: [[73.82,18.48],[73.84,18.48],[73.84,18.5],[73.82,18.5]], rule: "Restricted access", proactive: true }
] as const;

export const riskFeed: RiskItem[] = [
  { id: "R-1", kind: "Official", message: "Weather alert: heavy rain after 6pm", ts: Date.now()-3600_000 },
  { id: "R-2", kind: "Community", message: "Crowd surge near University gate", ts: Date.now()-1800_000 },
  { id: "R-3", kind: "System", message: "Route risk rising on MG Rd", ts: Date.now()-1200_000 },
  { id: "R-4", kind: "Official", message: "Protest route set near Park St", ts: Date.now()-900_000 },
  { id: "R-5", kind: "Community", message: "Lost phone found at station", ts: Date.now()-600_000 },
  { id: "R-6", kind: "System", message: "Footfall spike 500m ahead", ts: Date.now()-300_000 }
];

export const nearby: NearbyPlace[] = [
  { id: "N-1", name: "Police Helpdesk", kind: "Police", distanceKm: 0.4, tel: "+10000000001" },
  { id: "N-2", name: "City Hospital", kind: "Hospital", distanceKm: 1.2, tel: "+10000000002" },
  { id: "N-3", name: "Tourist Information", kind: "Tourist", distanceKm: 0.8 },
  { id: "N-4", name: "Consulate", kind: "Embassy", distanceKm: 3.4 },
  { id: "N-5", name: "Emergency Van", kind: "Ambulance", distanceKm: 1.8, tel: "+10000000005" }
];

export const traveler: TravelerProfile = { id: "P-1", name: "Aarav Mehta", passportId: "X12345678", nationality: "India" };

// utilities (in-memory)
export function getIncidents() { return incidents; }
export function getUnits() { return units; }
export function getGeofences() { return geofences as unknown as Geofence[]; }
export function updateIncident(id: string, patch: Partial<Incident>) {
  incidents = incidents.map(i => i.id === id ? { ...i, ...patch } : i);
}
export function assignUnit(incidentId: string, unitId: string) {
  updateIncident(incidentId, { status: "ASSIGNED" });
  units = units.map(u => u.id === unitId ? { ...u, status: "Busy", utilization: Math.min(100, u.utilization + 10) } : u);
}

// Route & risks for user map (Pune area, mocked coordinates)
export const mockRoute: [number, number][] = [
  [73.84, 18.50], [73.85, 18.51], [73.855, 18.515], [73.86, 18.52], [73.865, 18.525], [73.87, 18.53], [73.875, 18.535], [73.88, 18.54]
];

export const mockRisks: [number, number, number][] = [
  [73.857, 18.517, 0.3], [73.868, 18.528, 0.6], [73.872, 18.533, 0.8]
];

export const nearbyHelp = [
  { id: 'police', name: 'Police Helpdesk', km: 0.4, type: 'call', phone: '+91112', lat: 18.52, lng: 73.86 },
  { id: 'hospital', name: 'City Hospital', km: 1.2, type: 'call', phone: '+91222', lat: 18.51, lng: 73.87 },
  { id: 'tourist', name: 'Tourist Information', km: 0.8, type: 'map', lat: 18.519, lng: 73.855 },
  { id: 'consulate', name: 'Consulate', km: 3.4, type: 'map', lat: 18.508, lng: 73.84 },
  { id: 'van', name: 'Emergency Van', km: 1.8, type: 'call', phone: '+91333', lat: 18.522, lng: 73.865 },
] as const;

export function getNearbyPlaceById(id: string) {
  return (nearbyHelp as any).find((p: any) => p.id === id) || null;
}


