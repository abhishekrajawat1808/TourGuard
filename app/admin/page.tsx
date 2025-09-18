"use client";
import RequireRole from "../(components)/require-role";
import AdminHeader from "../(components)/admin/header-bar";
import IncidentMapGoogle from "../(components)/admin/IncidentMapGoogle";
import IncidentFilters from "../(components)/admin/IncidentFilters";
import { useEffect, useMemo, useState } from "react";
import { incidents as seedIncidents, mutateIncidentsRandomly } from "../mocks/incidents";
import IncidentQueue from "../(components)/admin/incident-queue";
import IncidentDrawer from "../(components)/admin/incident-drawer";
import IncidentTable from "../(components)/admin/incident-table";
import UnitsBoard from "../(components)/admin/units-board";
import GeofenceList from "../(components)/admin/geofence-list";
import GeofenceEditor from "../(components)/admin/geofence-editor";
import BroadcastComposer from "../(components)/admin/broadcast-composer";
import AnalyticsKPIs from "../(components)/admin/analytics-kpis";
import AuditLog from "../(components)/admin/audit-log";
import AdminExtras from "../(components)/admin/x-extras";

export default function AdminPage() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [editG, setEditG] = useState<string | undefined>(undefined);
  const [live, setLive] = useState(true);
  const [data, setData] = useState(seedIncidents);
  const [active, setActive] = useState({ SOS: true, Crowd: true, Fence: true });
  useEffect(() => {
    if (!live) return;
    const t = setInterval(() => setData((d) => mutateIncidentsRandomly([...d])), 15000);
    return () => clearInterval(t);
  }, [live]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key.toLowerCase() === 'l') setLive((v) => !v); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  const filtered = useMemo(() => data.filter(i => (active as any)[i.type]), [data, active]);
  const [drawing, setDrawing] = useState(false);
  return (
    <RequireRole allow="admin">
      <div className="container pt-20 pb-16 space-y-6">
        <AdminHeader />
        <AnalyticsKPIs />
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="glass rounded-2xl p-4 md:p-6 border border-white/10">
              <div className="flex items-center justify-between mb-3">
                <IncidentFilters incidents={data} active={active as any} onToggle={(t) => setActive((a: any) => ({ ...a, [t]: !a[t] }))} />
                <label className="text-xs flex items-center gap-2"><input type="checkbox" checked={live} onChange={(e) => setLive(e.target.checked)} /> Live 15s</label>
              </div>
              <IncidentMapGoogle incidents={filtered as any} initialCenter={{ lat: 18.5204, lng: 73.8567 }} initialZoom={5} cluster height={480} drawingEnabled={drawing} onExitDrawing={() => setDrawing(false)} />
            </div>
            <IncidentTable />
            <UnitsBoard />
            <AdminExtras />
          </div>
          <div className="space-y-6">
            <IncidentQueue onOpen={(id) => setOpenId(id)} />
            <GeofenceList onEdit={(id) => setEditG(id)} onCreate={() => setDrawing(true)} />
            <BroadcastComposer />
            <AuditLog />
          </div>
        </div>
      </div>
      <IncidentDrawer openId={openId} onClose={() => setOpenId(null)} />
      <GeofenceEditor open={!!editG} geofenceId={editG} onOpenChange={(v) => !v && setEditG(undefined)} />
    </RequireRole>
  );
}


