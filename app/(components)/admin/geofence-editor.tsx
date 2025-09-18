"use client";
import { Dialog, DialogContent, Button, Input, Textarea } from "../ui";
import { useEffect, useMemo, useState } from "react";
import { useGeofenceStore } from "@/lib/geofenceStore";
import { calcAreaKm2, calcPerimeterKm } from "@/lib/geo";
import { toast } from "sonner";

export default function GeofenceEditor({ open, onOpenChange, geofenceId }: { open: boolean; onOpenChange: (v: boolean) => void; geofenceId?: string; }) {
  const { geofences, update } = useGeofenceStore();
  const g = geofences.find(x => x.id === geofenceId);
  const [name, setName] = useState(g?.name || "");
  const [rule, setRule] = useState(g?.rule || "");
  const [proactive, setProactive] = useState(g?.proactive ?? true);
  const [color, setColor] = useState(g?.color || '#9C45FF');
  const [level, setLevel] = useState(g?.level || 'Low');
  const [active, setActive] = useState(g?.active ?? true);
  const area = useMemo(() => g ? calcAreaKm2(g.polygon) : 0, [g]);
  const perim = useMemo(() => g ? calcPerimeterKm(g.polygon) : 0, [g]);

  useEffect(() => {
    if (!open) return;
    setName(g?.name || ''); setRule(g?.rule || ''); setProactive(g?.proactive ?? true); setColor(g?.color || '#9C45FF'); setLevel(g?.level || 'Low'); setActive(g?.active ?? true);
  }, [open, geofenceId]);

  function save() {
    if (!g) return onOpenChange(false);
    if (g.polygon.length < 3) { toast.error('Add at least 3 points to create a geofence.'); return; }
    if (!name.trim()) { toast.error('Name is required.'); return; }
    // auto-close ring for persistence (store keeps as-is; toTurfPolygon closes again)
    const path = [...g.polygon];
    const first = path[0], last = path[path.length - 1];
    if (first && last && (first.lat !== last.lat || first.lng !== last.lng)) path.push(first);
    update(g.id, { name, rule, proactive, color, level: level as any, active, polygon: path });
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <h3 className="font-semibold text-lg">Edit Geofence</h3>
        <div className="grid gap-2 mt-2">
          <label className="text-sm" htmlFor="gname">Name</label>
          <Input id="gname" value={name} onChange={(e) => setName(e.target.value)} />
          <label className="text-sm" htmlFor="glevel">Level</label>
          <select id="glevel" value={level} onChange={(e) => setLevel(e.target.value)} className="tg-select">
            <option>Low</option><option>Medium</option><option>High</option>
          </select>
          <label className="text-sm" htmlFor="grule">Rule</label>
          <Textarea id="grule" value={rule} onChange={(e) => setRule(e.target.value)} placeholder="Time window, crowd density threshold" />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={proactive} onChange={(e) => setProactive(e.target.checked)} /> Proactive
          </label>
          <label className="text-sm" htmlFor="gcolor">Color</label>
          <input id="gcolor" type="color" value={color} onChange={(e) => setColor(e.target.value)} className="w-24 h-8" />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} /> Active
          </label>
          {g && (
            <div className="text-xs text-muted-foreground">Area ~ {area} km² · Perimeter ~ {perim} km · Add ≥ 3 points; first and last auto-closed.</div>
          )}
        </div>
        <div className="mt-3 flex items-center gap-2">
          <Button aria-label="Save geofence" onClick={save} disabled={!!g && g.polygon.length < 3}>Save</Button>
          <Button aria-label="Cancel" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}


