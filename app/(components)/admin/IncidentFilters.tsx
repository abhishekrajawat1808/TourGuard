"use client";
import { useMemo } from "react";
import { Button, Badge } from "../ui";

type T = 'SOS' | 'Crowd' | 'Fence';

export default function IncidentFilters({
  incidents,
  active,
  onToggle
}: {
  incidents: { type: T }[];
  active: Record<T, boolean>;
  onToggle: (t: T) => void;
}) {
  const counts = useMemo(() => ({
    SOS: incidents.filter(i => i.type === 'SOS').length,
    Crowd: incidents.filter(i => i.type === 'Crowd').length,
    Fence: incidents.filter(i => i.type === 'Fence').length
  }), [incidents]);

  const Chip = ({ t, color }: { t: T; color: string }) => (
    <button
      onClick={() => onToggle(t)}
      aria-label={`Toggle ${t}`}
      className={`rounded-full px-3 py-1 text-sm border ${active[t] ? 'shadow-[0_0_20px_rgba(107,92,246,0.35)]' : ''} bg-white/5 border-white/10 hover:bg-white/10`}
    >
      <span className="mr-2 inline-block w-2 h-2 rounded-full" style={{ background: color }} />
      {t} <Badge className="ml-2" variant="default">{counts[t]}</Badge>
    </button>
  );

  return (
    <div className="flex items-center gap-2">
      <Chip t="SOS" color="#ef4444" />
      <Chip t="Crowd" color="#22c55e" />
      <Chip t="Fence" color="#3b82f6" />
    </div>
  );
}


