"use client";
import { useState } from "react";
import { Badge, Select } from "../ui";

export default function AdminHeader() {
  const [city, setCity] = useState("Pune");
  const [ops, setOps] = useState<"Normal" | "Elevated" | "Critical">("Normal");
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <label className="text-sm" htmlFor="city">City</label>
        <Select id="city" value={city} onChange={(e) => setCity(e.target.value)}>
          <option>Mumbai</option>
          <option>Pune</option>
          <option>Jaipur</option>
        </Select>
      </div>
      <div className="flex items-center gap-3">
        <label className="text-sm" htmlFor="ops">Ops status</label>
        <Select id="ops" value={ops} onChange={(e) => setOps(e.target.value as any)}>
          <option>Normal</option>
          <option>Elevated</option>
          <option>Critical</option>
        </Select>
        <Badge variant={ops === 'Critical' ? 'warning' : ops === 'Elevated' ? 'info' : 'success'}>{ops}</Badge>
      </div>
      <div className="text-sm text-muted-foreground">SLA today: 93% within 5 min</div>
    </div>
  );
}


