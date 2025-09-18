"use client";
import { Card, Button, Input, Badge } from "../ui";
import { useGeofenceStore, Geofence } from "@/lib/geofenceStore";
import { toGeoJSON, fromGeoJSON } from "@/lib/geo";
import { toast } from "sonner";
import { useMemo, useState } from "react";

type Filter = 'All' | 'Active' | 'High' | 'Medium' | 'Low';

export default function GeofenceList({ onEdit, onCreate }: { onEdit: (id: string) => void; onCreate: () => void; }) {
  const { geofences, setActive, remove, select } = useGeofenceStore();
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<Filter>('All');
  const list = useMemo(() => geofences.filter((g) => g.name.toLowerCase().includes(q.toLowerCase()) && (filter === 'All' || (filter === 'Active' ? g.active : g.level === filter))), [geofences, q, filter]);

  function exportGeo() {
    const fc = toGeoJSON(geofences);
    const blob = new Blob([JSON.stringify(fc, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'geofences.geojson'; a.click();
    toast.success('Exported GeoJSON');
  }

  async function importGeo(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]; if (!file) return;
    const text = await file.text();
    let merged;
    try { merged = fromGeoJSON(JSON.parse(text)); }
    catch { toast.error('Invalid GeoJSON file'); return; }
    // naive merge: append
    const existing = new Map(geofences.map(g => [g.id, g] as const));
    const final: Geofence[] = [...geofences];
    for (const f of merged) {
      if (existing.has(f.id)) final[final.findIndex(x => x.id === f.id)] = f; else final.push(f);
    }
    useGeofenceStore.setState({ geofences: final });
    toast.success('Imported GeoJSON');
    (e.target as HTMLInputElement).value = '';
  }

  const Chip = ({ t }: { t: Filter }) => (
    <button onClick={() => setFilter(t)} className={`rounded-full px-3 py-1 text-xs border ${filter === t ? 'shadow-[0_0_20px_rgba(107,92,246,0.35)]' : ''} bg-white/5 border-white/10 hover:bg-white/10`}>{t}</button>
  );

  return (
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <Button aria-label="Create geofence" onClick={onCreate}>Create</Button>
          <label className="text-xs bg-white/5 px-3 py-1 rounded-md border border-white/10 cursor-pointer">Import GeoJSON<input type="file" accept="application/geo+json,application/json" className="hidden" onChange={importGeo} /></label>
          <Button aria-label="Export GeoJSON" variant="outline" onClick={exportGeo}>Export GeoJSON</Button>
        </div>
        <div className="flex items-center gap-2">
          <Chip t="All" />
          <Chip t="Active" />
          <Chip t="High" />
          <Chip t="Medium" />
          <Chip t="Low" />
          <Input placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} className="h-8 w-40" />
        </div>
      </div>
      {list.length === 0 ? (
        <div className="text-sm text-muted-foreground">No geofences found.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-muted-foreground">
              <tr><th className="py-2">Name</th><th>Level</th><th>Active</th><th>Updated</th><th></th></tr>
            </thead>
            <tbody>
              {list.map((g) => (
                <tr key={g.id} className="border-t border-white/10 hover:bg-white/5" onMouseEnter={() => useGeofenceStore.setState({ selectedId: g.id })} onMouseLeave={() => useGeofenceStore.setState({ selectedId: null })}>
                  <td className="py-2 cursor-pointer" onClick={() => { select(g.id); onEdit(g.id); }}>{g.name}</td>
                  <td><span className="inline-flex items-center gap-1 text-xs"><span className="w-2 h-2 rounded-full" style={{ background: g.level === 'High' ? '#ef4444' : g.level === 'Medium' ? '#f59e0b' : '#22c55e' }} /> {g.level}</span></td>
                  <td><input type="checkbox" checked={g.active} onChange={(e) => setActive(g.id, e.target.checked)} /></td>
                  <td className="text-muted-foreground text-xs">{new Date(g.updatedAt).toLocaleString()}</td>
                  <td className="text-right">
                    <Button aria-label={`Edit ${g.name}`} variant="outline" className="h-8 px-3 mr-2" onClick={() => onEdit(g.id)}>Edit</Button>
                    <Button aria-label={`Delete ${g.name}`} className="h-8 px-3" onClick={() => { if (confirm('Delete geofence?')) remove(g.id); }}>Delete</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}


