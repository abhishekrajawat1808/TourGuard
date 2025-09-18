"use client";
import { motion } from "framer-motion";
import { Button, Badge } from "./ui";
import { MapPin, ShieldCheck, Siren, Route, QrCode, Lock } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };
  return (
    <div className="container pt-16 md:pt-24 pb-10">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.12 } } }}>
          <motion.h1 variants={item} className="text-4xl md:text-6xl font-bold tracking-tight">
            <span className="gradient-text">TourGuard</span>
          </motion.h1>
          <motion.p variants={item} className="mt-3 text-xl md:text-2xl text-muted-foreground">
            Smart Tourist Safety & Instant Response—anywhere, anytime.
          </motion.p>
          <motion.p variants={item} className="mt-6 text-muted-foreground max-w-prose">
            TourGuard connects tourists, local responders, and city systems to prevent incidents and
            accelerate help—without extra hardware.
          </motion.p>
          <motion.ul variants={item} className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { icon: MapPin, text: "Real-time GeoFence Alerts" },
              { icon: Siren, text: "1-Tap SOS & Live Tracking" },
              { icon: Route, text: "Safe Route Planner" },
              { icon: QrCode, text: "Digital Tourist ID (secure)" }
            ].map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2">
                <Icon className="w-4 h-4 text-brand" />
                <span className="text-sm">{text}</span>
              </li>
            ))}
          </motion.ul>
          <motion.div variants={item} className="mt-8 flex items-center gap-3">
            <a href="#simulation">
              <Button aria-label="Try the simulation">Try the Simulation</Button>
            </a>
            <a href="/admin">
              <Button variant="outline" aria-label="View admin dashboard">View Admin Dashboard</Button>
            </a>
          </motion.div>
          <motion.div variants={item} className="mt-4 flex items-center gap-2">
            <Badge variant="info">End-to-end TLS</Badge>
            <Badge variant="success">Minimum data retention</Badge>
            <Badge variant="default" className="flex items-center gap-1">
              <Lock className="w-3 h-3" />
              Role-based access & audit logs
            </Badge>
          </motion.div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative">
          <GlobeMesh />
        </motion.div>
      </div>
    </div>
  );
}

function GlobeMesh() {
  return (
    <div className="relative aspect-square w-full max-w-[520px] mx-auto">
      <div className="absolute inset-0 rounded-full glass" />
      <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full" aria-label="Animated globe">
        <defs>
          <radialGradient id="g" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#6B5CF6" stopOpacity="0.5" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="90" fill="url(#g)" stroke="rgba(255,255,255,0.2)" />
        {[...Array(10)].map((_, i) => (
          <circle key={i} cx={100} cy={100} r={10 + i * 8} fill="none" stroke="rgba(255,255,255,0.12)" />
        ))}
      </svg>
      {[...Array(8)].map((_, i) => (
        <div key={i} className="absolute w-2 h-2 bg-[#00E5FF] rounded-full animate-pulseDot" style={{ left: `${(i * 113) % 90 + 5}%`, top: `${(i * 47) % 90 + 5}%` }} />
      ))}
    </div>
  );
}


