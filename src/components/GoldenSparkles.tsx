"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

// ────────────────────────────────────────────
// Gold dust particles — luxury reveal effect
// ────────────────────────────────────────────

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
}

const DUST_COLORS = [
  "#f2d878",
  "#e0c060",
  "#c8a040",
  "#d4a843",
  "#f0d878",
  "#ffe8a0",
];

function createDustBurst(cx: number, cy: number, w: number): DustParticle[] {
  // Fewer, more intentional particles
  const count = 18 + Math.floor(Math.random() * 10);
  return Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.5;
    const speed = 0.3 + Math.random() * 1.1;
    const life = 55 + Math.floor(Math.random() * 35);
    return {
      x: cx + (Math.random() - 0.5) * w * 0.3,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 0.5,
      alpha: 0.7 + Math.random() * 0.3,
      size: 0.8 + Math.random() * 1.4,
      life,
      maxLife: life,
      color: DUST_COLORS[Math.floor(Math.random() * DUST_COLORS.length)],
    };
  });
}

export function GoldenSparkles({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<DustParticle[]>([]);
  const rafRef = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!active || reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const w = canvas.offsetWidth;
    const h = canvas.offsetHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);

    // Three elegant bursts — staggered
    const positions = [
      { x: w * 0.5, y: h * 0.38 },  // center — first
      { x: w * 0.2, y: h * 0.55 },  // left
      { x: w * 0.8, y: h * 0.48 },  // right
    ];

    const timeouts: ReturnType<typeof setTimeout>[] = [];
    positions.forEach((pos, i) => {
      const t = setTimeout(() => {
        particlesRef.current = [
          ...particlesRef.current,
          ...createDustBurst(pos.x, pos.y, w),
        ];
      }, i * 500 + 200);
      timeouts.push(t);
    });

    function animate() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, w, h);

      particlesRef.current = particlesRef.current.filter((p) => {
        p.life--;
        if (p.life <= 0) return false;

        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.018; // very gentle gravity
        p.vx *= 0.992;
        const lifeRatio = p.life / p.maxLife;
        p.alpha = lifeRatio * 0.75;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;

        // Simple circle — not star shapes, feels more like dust
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        return true;
      });

      rafRef.current = requestAnimationFrame(animate);
    }

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      timeouts.forEach(clearTimeout);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      particlesRef.current = [];
    };
  }, [active, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 20, opacity: 0.85 }}
      aria-hidden="true"
    />
  );
}

// ────────────────────────────────────────────
// Sparkle ring — gentle twinkle around date
// ────────────────────────────────────────────
export function SparkleRing({ active }: { active: boolean }) {
  const reducedMotion = useReducedMotion();
  if (!active || reducedMotion) return null;

  // 6 sparkles — restraint
  const ring = Array.from({ length: 6 }, (_, i) => ({
    id: i,
    angle: i * 60 + 30,
    dist: 38 + Math.random() * 8,
    size: 2 + Math.random() * 2,
    delay: i * 0.22,
  }));

  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 15 }}
      aria-hidden="true"
    >
      {ring.map((s) => (
        <motion.div
          key={s.id}
          className="absolute"
          style={{
            left: `${50 + Math.cos((s.angle * Math.PI) / 180) * s.dist}%`,
            top: `${50 + Math.sin((s.angle * Math.PI) / 180) * s.dist * 0.5}%`,
          }}
          animate={{
            opacity: [0.1, 0.65, 0.1],
            scale: [0.6, 1.0, 0.6],
          }}
          transition={{
            duration: 2.8,
            delay: s.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <svg
            width={s.size * 2.5}
            height={s.size * 2.5}
            viewBox="0 0 10 10"
            fill="none"
          >
            <path
              d="M5 0 L5.5 4 L10 5 L5.5 6 L5 10 L4.5 6 L0 5 L4.5 4 Z"
              fill="#c8a040"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

// ────────────────────────────────────────────
// Warm glow — behind the revealed card
// ────────────────────────────────────────────
export function WarmGlow({ active }: { active: boolean }) {
  return (
    <motion.div
      className="absolute inset-0 pointer-events-none"
      style={{
        zIndex: 0,
        borderRadius: "inherit",
        background:
          "radial-gradient(ellipse 70% 60% at 50% 45%, rgba(196,163,80,0.14) 0%, rgba(0,0,0,0) 70%)",
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: active ? 1 : 0 }}
      transition={{ duration: 1.6, ease: "easeInOut" }}
      aria-hidden="true"
    />
  );
}

// ────────────────────────────────────────────
// Elegant fireworks — subtle, not flashy
// ────────────────────────────────────────────
interface FireworkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  color: string;
  size: number;
  life: number;
  maxLife: number;
}

interface FireworkBurst {
  x: number;
  y: number;
  particles: FireworkParticle[];
  done: boolean;
}

const FIREWORK_COLORS = [
  "#f0d878",
  "#c9a84c",
  "#e8c875",
  "#d4a843",
  "#f5e090",
];

function createBurst(cx: number, cy: number): FireworkBurst {
  const count = 22 + Math.floor(Math.random() * 10);
  const particles: FireworkParticle[] = [];
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
    const speed = 0.6 + Math.random() * 1.4;
    const life = 55 + Math.floor(Math.random() * 35);
    particles.push({
      x: cx,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 0.3,
      alpha: 1,
      color: FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)],
      size: 0.9 + Math.random() * 1.3,
      life,
      maxLife: life,
    });
  }
  return { x: cx, y: cy, particles, done: false };
}

export function ElegantFireworks({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const burstsRef = useRef<FireworkBurst[]>([]);
  const rafRef = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!active || reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const w = canvas.offsetWidth;
    const h = canvas.offsetHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);

    // Two subtle bursts — not three
    const positions = [
      { x: w * 0.28, y: h * 0.25 },
      { x: w * 0.72, y: h * 0.20 },
    ];

    const timeouts: ReturnType<typeof setTimeout>[] = [];
    positions.forEach((pos, i) => {
      const t = setTimeout(
        () => { burstsRef.current.push(createBurst(pos.x, pos.y)); },
        500 + i * 700
      );
      timeouts.push(t);
    });

    function animate() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      burstsRef.current = burstsRef.current.filter((burst) => {
        if (burst.done) return false;
        let allDead = true;
        burst.particles.forEach((p) => {
          p.life--;
          if (p.life <= 0) return;
          allDead = false;
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.02; // gentle gravity
          p.vx *= 0.988;
          p.alpha = (p.life / p.maxLife) * 0.65;

          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          // Simple circle — dust-like, elegant
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
        if (allDead) burst.done = true;
        return !burst.done;
      });

      rafRef.current = requestAnimationFrame(animate);
    }

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      timeouts.forEach(clearTimeout);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      burstsRef.current = [];
    };
  }, [active, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 5, opacity: 0.65 }}
      aria-hidden="true"
    />
  );
}
