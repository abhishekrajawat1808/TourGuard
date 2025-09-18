"use client";
import { motion } from "framer-motion";
import StepCard from "./step-card";

export default function HowItWorks() {
  return (
    <div className="container py-16 md:py-24">
      <h2 className="text-2xl md:text-4xl font-bold mb-6">How it works</h2>
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-5">
          <StepCard number={1} title="Detect & Prevent">
            Geofences and ML watch for anomalies. Warnings appear before tourists enter risky zones.
          </StepCard>
          <StepCard number={2} title="Respond">
            SOS triggers live tracking, dispatch suggestions, and the nearest verified help.
          </StepCard>
          <StepCard number={3} title="Resolve">
            Incident log compiles evidence and analytics so cities improve every week.
          </StepCard>
        </div>
        <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <Infographic />
        </motion.div>
      </div>
    </div>
  );
}

function Infographic() {
  return (
    <svg viewBox="0 0 260 200" className="w-full h-auto" role="img" aria-label="Process infographic">
      <defs>
        <linearGradient id="line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#2E65F3" />
          <stop offset="50%" stopColor="#6B5CF6" />
          <stop offset="100%" stopColor="#9C45FF" />
        </linearGradient>
      </defs>
      <circle cx="40" cy="40" r="18" fill="#2E65F3" />
      <circle cx="130" cy="100" r="18" fill="#6B5CF6" />
      <circle cx="220" cy="160" r="18" fill="#9C45FF" />
      <path d="M58 48 C 85 60, 105 75, 120 90" stroke="url(#line)" strokeWidth="3" fill="none" />
      <path d="M148 108 C 170 120, 190 135, 212 148" stroke="url(#line)" strokeWidth="3" fill="none" />
    </svg>
  );
}


