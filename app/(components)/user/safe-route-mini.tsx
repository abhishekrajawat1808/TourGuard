"use client";
import { useState } from "react";
import { Card, Button, Input } from "../ui";
import SafeRouteMap from "./safe-route-map";
import { mockRoute, mockRisks } from "@/lib/mock";

const PLACES = ["Gateway of India", "Marine Drive", "Shaniwar Wada", "City Museum", "Central Station"];

export default function SafeRouteMini({ onOpen }: { onOpen: () => void }) {
  const [start, setStart] = useState(PLACES[0]);
  const [end, setEnd] = useState(PLACES[2]);
  const [avoid, setAvoid] = useState(true);
  return (
    <Card>
      <div className="grid md:grid-cols-2 gap-3">
        <div>
          <label className="text-sm" htmlFor="start">Start</label>
          <Input id="start" list="places" value={start} onChange={(e) => setStart(e.target.value)} />
        </div>
        <div>
          <label className="text-sm" htmlFor="end">End</label>
          <Input id="end" list="places" value={end} onChange={(e) => setEnd(e.target.value)} />
        </div>
        <datalist id="places">
          {PLACES.map((p) => (<option key={p} value={p} />))}
        </datalist>
        <label className="flex items-center gap-2 text-sm md:col-span-2">
          <input type="checkbox" checked={avoid} onChange={(e) => setAvoid(e.target.checked)} />
          Avoid risky zones
        </label>
      </div>
      <div className="my-4">
        <SafeRouteMap points={mockRoute} risks={mockRisks} />
      </div>
      <div className="flex items-center justify-between">
        <div className="text-xs text-muted-foreground">Risk overlay</div>
        <Button aria-label="Open full map" onClick={onOpen}>Open full map</Button>
      </div>
    </Card>
  );
}


