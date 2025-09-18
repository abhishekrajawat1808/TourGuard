"use client";
import { useMemo, useState } from "react";
import { useStore } from "@/lib/store";
import { Card, Button, Input } from "../ui";

export default function IncidentTable() {
  const { incidents } = useStore();
  const [type, setType] = useState<string>("All");
  const [status, setStatus] = useState<string>("All");
  const [priority, setPriority] = useState<string>("All");
  const filtered = useMemo(() => incidents.filter(i => (type === 'All' || i.type === type) && (status === 'All' || i.status === status) && (priority === 'All' || `P${i.priority}` === priority)), [incidents, type, status, priority]);
  return (
    <Card>
      <div className="flex flex-wrap items-center gap-2 mb-3 text-sm">
        <select className="bg-transparent border border-border rounded-md px-2 py-1" value={type} onChange={(e) => setType(e.target.value)}>
          <option>All</option>
          <option>SOS</option>
          <option>Fence</option>
          <option>Crowd</option>
        </select>
        <select className="bg-transparent border border-border rounded-md px-2 py-1" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option>All</option>
          <option>NEW</option>
          <option>ASSIGNED</option>
          <option>DISPATCHING</option>
          <option>RESOLVED</option>
        </select>
        <select className="bg-transparent border border-border rounded-md px-2 py-1" value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option>All</option>
          <option>P1</option>
          <option>P2</option>
          <option>P3</option>
        </select>
        <div className="ml-auto text-xs text-muted-foreground">{filtered.length} results</div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left text-muted-foreground">
            <tr>
              <th className="py-2">ID</th><th>Type</th><th>Priority</th><th>Status</th><th>Zone</th><th>Summary</th><th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((i) => (
              <tr key={i.id} className="border-t border-white/10">
                <td className="py-2">{i.id}</td>
                <td>{i.type}</td>
                <td>P{i.priority}</td>
                <td>{i.status}</td>
                <td>{i.zone}</td>
                <td className="truncate max-w-[280px]">{i.summary}</td>
                <td className="text-right"><Button aria-label={`Resolve ${i.id}`} className="h-8 px-3" variant="outline">Resolve</Button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}


