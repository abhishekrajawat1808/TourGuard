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

const cities = {
  mumbai: { lat: 19.076, lng: 72.8777 },
  pune: { lat: 18.5204, lng: 73.8567 },
  delhi: { lat: 28.6139, lng: 77.209 },
  jaipur: { lat: 26.9124, lng: 75.7873 },
  kolkata: { lat: 22.5726, lng: 88.3639 },
  chennai: { lat: 13.0827, lng: 80.2707 },
  bengaluru: { lat: 12.9716, lng: 77.5946 },
  hyderabad: { lat: 17.385, lng: 78.4867 }
};

function jitter({ lat, lng }: { lat: number; lng: number }, d = 0.2) {
  return { lat: lat + (Math.random() - 0.5) * d, lng: lng + (Math.random() - 0.5) * d };
}

export let incidents: Incident[] = Array.from({ length: 50 }).map((_, i) => {
  const keys = Object.keys(cities) as (keyof typeof cities)[];
  const city = cities[keys[i % keys.length]];
  const p = jitter(city, 0.6);
  const types: Incident['type'][] = ['SOS','Crowd','Fence'];
  const statuses: Incident['status'][] = ['DISPATCHING','ASSIGNED','RESOLVED'];
  return { id: `G-${i+1}`, type: types[i % 3], status: statuses[i % 3], lat: p.lat, lng: p.lng, zone: keys[i % keys.length], time: `${9 + (i%12)}:${(i*5)%60}` };
});

export function mutateIncidentsRandomly(list: Incident[]) {
  for (let k = 0; k < 3; k++) {
    const idx = Math.floor(Math.random() * list.length);
    const s: Incident['status'][] = ['DISPATCHING','ASSIGNED','RESOLVED'];
    list[idx].status = s[Math.floor(Math.random() * s.length)];
    list[idx].time = new Date().toLocaleTimeString();
  }
  return [...list];
}


