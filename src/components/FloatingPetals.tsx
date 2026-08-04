"use client";

import { motion, useReducedMotion } from "framer-motion";

interface PetalProps {
  id: number;
  startX: number;
  delay: number;
  duration: number;
  size: number;
  rotation: number;
  drift: number;
  opacity: number;
}

// Very few petals — luxury restraint
// Slow, elegant, different sizes
function generatePetals(count: number): PetalProps[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    startX: 8 + Math.random() * 84,
    delay: Math.random() * 4,
    duration: 7 + Math.random() * 6,     // 7–13s — slow, elegant
    size: 7 + Math.random() * 11,         // 7–18px — varied sizes
    rotation: Math.random() * 360,
    drift: (Math.random() - 0.5) * 55,   // gentle horizontal drift
    opacity: 0.25 + Math.random() * 0.35, // 0.25–0.60 — never opaque
  }));
}

// 8 petals total — restraint is luxury
const PETALS = generatePetals(8);

export function FloatingPetals({ active }: { active: boolean }) {
  const reducedMotion = useReducedMotion();
  if (!active || reducedMotion) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 30 }}
      aria-hidden="true"
    >
      {PETALS.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute"
          style={{
            left: `${petal.startX}%`,
            top: "-5%",
            width: petal.size,
            height: petal.size,
          }}
          initial={{ y: 0, x: 0, rotate: petal.rotation, opacity: 0 }}
          animate={{
            y: "110vh",
            x: petal.drift,
            rotate: petal.rotation + 160 + Math.random() * 80,
            opacity: [0, petal.opacity, petal.opacity * 0.8, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            ease: [0.22, 0, 0.36, 1],
            times: [0, 0.08, 0.88, 1],
            repeat: Infinity,
            repeatDelay: 1.5 + Math.random() * 2.5,
          }}
        >
          <PetalSvg size={petal.size} />
        </motion.div>
      ))}
    </div>
  );
}

function PetalSvg({ size }: { size: number }) {
  return (
    <svg width={size} height={size * 1.3} viewBox="0 0 20 26" fill="none">
      {/* Elegant elongated petal */}
      <path
        d="M10 1 C15 4 17 11 15 17 C13 22 10 25 10 25 C10 25 7 22 5 17 C3 11 5 4 10 1Z"
        fill="#6b1a2e"
        opacity="0.80"
      />
      {/* Center vein — subtle */}
      <path
        d="M10 2 C10.1 8 10 15 9.8 23"
        stroke="#9e3358"
        strokeWidth="0.5"
        strokeOpacity="0.35"
        fill="none"
      />
      {/* Soft highlight */}
      <path
        d="M10 1 C11.5 4 12 9 11.5 14"
        stroke="rgba(255,200,200,0.15)"
        strokeWidth="0.8"
        fill="none"
      />
    </svg>
  );
}
