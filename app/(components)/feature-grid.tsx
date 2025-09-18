"use client";
import { motion } from "framer-motion";
import { Card } from "./ui";
import {
  MapPin,
  Siren,
  Route,
  ScanLine,
  QrCode,
  PhoneCall,
  Languages,
  Activity
} from "lucide-react";

const FEATURES = [
  { icon: MapPin, title: "GeoFence + anomaly detection", copy: "Smart perimeters watch crowds & patterns to flag risks early." },
  { icon: Siren, title: "SOS: 1-tap distress", copy: "Share live location and medical notes with verified responders." },
  { icon: Route, title: "Safe Route planner", copy: "Live incident overlay suggests safer paths in busy areas." },
  { icon: ScanLine, title: "Incident reporting", copy: "Attach photos/video; auto-capture time, GPS, and device context." },
  { icon: QrCode, title: "Digital ID / QR card", copy: "Quick verification for tourists in emergencies and checkpoints." },
  { icon: PhoneCall, title: "Crowd alerts & bridge", copy: "Broadcast advisories; connect directly to local authorities." },
  { icon: Languages, title: "Offline + multilingual", copy: "Works with low data; UI supports 10+ languages." },
  { icon: Activity, title: "Admin analytics & heatmaps", copy: "See trends, hotspots, and response effectiveness at a glance." }
];

export default function FeatureGrid() {
  return (
    <div className="container py-16 md:py-24">
      <h2 className="text-2xl md:text-4xl font-bold mb-6">Capabilities built for real streets</h2>
      <p className="text-muted-foreground mb-10 max-w-2xl">
        Safety that travels with you. From proactive risk warnings to rapid dispatch, TourGuard is
        designed for busy city centers and remote heritage sites alike.
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {FEATURES.map(({ icon: Icon, title, copy }) => (
          <motion.div key={title} whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300 }}>
            <Card className="relative group min-h-[160px]">
              <div className="flex items-start gap-3">
                <span className="inline-flex p-2 rounded-md bg-brand/20 text-brand"><Icon className="w-5 h-5" /></span>
                <div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{copy}</p>
                </div>
              </div>
              <span className="pointer-events-none absolute -top-1 -right-1 w-16 h-16 rounded-full blur-2xl opacity-0 group-hover:opacity-60 transition-opacity bg-brand" />
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}


