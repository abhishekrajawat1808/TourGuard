"use client";
import { motion, useReducedMotion } from "framer-motion";

export default function AnimatedBackground() {
  const prefersReduced = useReducedMotion();
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <svg className="absolute inset-0 w-full h-full opacity-60" role="img" aria-label="Gradient mesh">
        <defs>
          <radialGradient id="g1" cx="10%" cy="10%" r="80%">
            <stop offset="0%" stopColor="#2E65F3" stopOpacity="0.35" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
          <radialGradient id="g2" cx="90%" cy="10%" r="80%">
            <stop offset="0%" stopColor="#9C45FF" stopOpacity="0.3" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#g1)" />
        <rect width="100%" height="100%" fill="url(#g2)" />
      </svg>
      {!prefersReduced && (
        <motion.svg
          className="absolute inset-0 w-full h-full"
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.2 } } }}
        >
          {[...Array(18)].map((_, i) => (
            <motion.circle
              key={i}
              cx={`${(i * 53) % 100}%`}
              cy={`${(i * 29) % 100}%`}
              r="3"
              fill="#00E5FF"
              opacity="0.7"
              className="mix-blend-screen"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2 + (i % 5) * 0.4, repeat: Infinity }}
            />
          ))}
        </motion.svg>
      )}
    </div>
  );
}


