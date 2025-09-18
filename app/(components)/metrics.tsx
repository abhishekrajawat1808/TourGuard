"use client";
import { motion } from "framer-motion";

const METRICS = [
  { label: "< 15s average dispatch trigger", value: 15, suffix: "s" },
  { label: "99.9% uptime (pilot)", value: 99.9, suffix: "%" },
  { label: "10+ languages", value: 10, suffix: "+" },
  { label: "Cities ready: 6", value: 6, suffix: "" }
];

export default function Metrics() {
  return (
    <div className="container py-16 md:py-24">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {METRICS.map((m, i) => (
          <motion.div key={m.label} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="glass rounded-xl p-6">
            <div className="text-3xl font-bold">
              {m.value}
              {m.suffix}
            </div>
            <div className="text-sm text-muted-foreground mt-1">{m.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}


