"use client";
import { useEffect, useMemo, useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent, Button, Card, Badge, Dialog, DialogTrigger, DialogContent, Input } from "./ui";
import { Siren, MapPin, ShieldCheck, PhoneCall } from "lucide-react";

type State = "Idle" | "Detected_Risk" | "SOS_Sent" | "Dispatching" | "Resolved";

const INCIDENTS = [
  { id: "TG-101", type: "SOS", lat: 18.521, lng: 73.8567, status: "Open", timestamp: "10:24" },
  { id: "TG-102", type: "Fence breach", lat: 19.076, lng: 72.8777, status: "Investigating", timestamp: "10:26" },
  { id: "TG-103", type: "SOS", lat: 28.6139, lng: 77.209, status: "Dispatching", timestamp: "10:28" },
  { id: "TG-104", type: "SOS", lat: 12.9716, lng: 77.5946, status: "Resolved", timestamp: "10:30" },
  { id: "TG-105", type: "Fence breach", lat: 22.5726, lng: 88.3639, status: "Open", timestamp: "10:31" },
  { id: "TG-106", type: "SOS", lat: 13.0827, lng: 80.2707, status: "Open", timestamp: "10:32" }
];

const UNITS = [
  { id: "U-1", status: "Available" },
  { id: "U-2", status: "Busy" },
  { id: "U-3", status: "Available" },
  { id: "U-4", status: "Available" },
  { id: "U-5", status: "Busy" }
];

export default function Simulation({ fullscreen = false }: { fullscreen?: boolean }) {
  const [state, setState] = useState<State>("Idle");
  const [location, setLocation] = useState("Gateway of India, Mumbai");
  const [risk, setRisk] = useState(false);
  const [progress, setProgress] = useState(0);

  // State machine progression
  useEffect(() => {
    if (state === "Detected_Risk") {
      const t = setTimeout(() => setState("SOS_Sent"), 1500);
      return () => clearTimeout(t);
    }
    if (state === "SOS_Sent") {
      setProgress(0);
      const tm = setInterval(() => setProgress((p) => Math.min(100, p + 10)), 400);
      const t = setTimeout(() => setState("Dispatching"), 2500);
      return () => {
        clearInterval(tm);
        clearTimeout(t);
      };
    }
    if (state === "Dispatching") {
      const t = setTimeout(() => setState("Resolved"), 2500);
      return () => clearTimeout(t);
    }
  }, [state]);

  const languages = useMemo(
    () => ["Hindi", "English", "Marathi", "Bengali", "Tamil", "Telugu", "Gujarati", "Kannada", "Punjabi", "Urdu"],
    []
  );

  return (
    <div className={`container py-16 ${fullscreen ? "" : "md:py-24"}`}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl md:text-3xl font-semibold">Interactive Simulation</h2>
        <a href="/simulate" className="text-sm underline text-muted-foreground">Open Full Simulation</a>
      </div>
      <Tabs defaultValue="citizen">
        <TabsList>
          <TabsTrigger value="citizen">Citizen</TabsTrigger>
          <TabsTrigger value="authority">Authority</TabsTrigger>
        </TabsList>
        <TabsContent value="citizen" className="mt-4">
          <Card>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="text-sm" htmlFor="loc">Current location</label>
                <Input id="loc" aria-label="Mock location" value={location} onChange={(e) => setLocation(e.target.value)} />
                <label className="flex items-center gap-2 text-sm">
                  <input aria-label="Unsafe zone nearby" type="checkbox" checked={risk} onChange={(e) => setRisk(e.target.checked)} />
                  Unsafe zone nearby
                </label>
                <div className="flex gap-2">
                  <Button aria-label="Check risk" onClick={() => setState(risk ? "Detected_Risk" : "Idle")}>Check risk</Button>
                  <Button aria-label="Send SOS" variant="outline" onClick={() => setState("SOS_Sent")}>
                    <Siren className="w-4 h-4 mr-1" /> Send SOS
                  </Button>
                </div>
                <div className="text-sm text-muted-foreground">
                  Languages: {languages.join(", ")}
                </div>
              </div>
              <div>
                <div className="text-sm mb-2">Status: <Badge variant={state === "Resolved" ? "success" : state === "Dispatching" ? "warning" : "info"}>{state}</Badge></div>
                <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                  <div className="h-full bg-brand" style={{ width: `${progress}%` }} />
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <Card className="p-3 text-xs"><MapPin className="w-4 h-4 inline mr-1" /> Safe route suggested</Card>
                  <Card className="p-3 text-xs"><ShieldCheck className="w-4 h-4 inline mr-1" /> Verified responders active</Card>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>
        <TabsContent value="authority" className="mt-4">
          <Card>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <h3 className="font-medium mb-2">Incoming incidents</h3>
                <ul className="space-y-2">
                  {INCIDENTS.map((inc) => (
                    <li key={inc.id} className="flex items-center justify-between text-sm">
                      <span>
                        <Badge variant={inc.type === "SOS" ? "warning" : "info"} className="mr-2">{inc.type}</Badge>
                        {inc.id} · {inc.lat},{inc.lng} · {inc.status}
                      </span>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button aria-label={`Open ${inc.id}`} variant="outline" className="h-8 px-3">Open</Button>
                        </DialogTrigger>
                        <DialogContent>
                          <h4 className="font-semibold mb-2">{inc.type} – {inc.id}</h4>
                          <p className="text-sm text-muted-foreground mb-3">Lat {inc.lat}, Lng {inc.lng} · {inc.timestamp}</p>
                          <div className="h-40 rounded-md bg-muted flex items-center justify-center">Mini map placeholder</div>
                        </DialogContent>
                      </Dialog>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-medium mb-2">Units</h3>
                <ul className="space-y-2 text-sm">
                  {UNITS.map((u) => (
                    <li key={u.id} className="flex items-center justify-between">
                      <span>{u.id}</span>
                      <Badge variant={u.status === "Available" ? "success" : "warning"}>{u.status}</Badge>
                    </li>
                  ))}
                </ul>
                <Button aria-label="Call nearest unit" className="w-full mt-3"><PhoneCall className="w-4 h-4 mr-1" /> Call nearest</Button>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}


