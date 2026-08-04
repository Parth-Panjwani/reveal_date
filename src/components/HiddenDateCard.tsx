"use client";

import { motion } from "framer-motion";
import { wedding } from "@/config/wedding";

interface HiddenDateCardProps {
  isVisible: boolean;
}

// ──────────────────────────────────────────────
// Luxury Ivory Reveal Card — Apple & Pentagram Standard
// Responsive Editorial Layout (Zero Overlaps / Wraps)
// ──────────────────────────────────────────────
export function HiddenDateCard({ isVisible }: HiddenDateCardProps) {
  const r = wedding.reveal;
  const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

  const fade = (delay: number, duration = 0.65) => ({
    initial: { opacity: 0 },
    animate: { opacity: isVisible ? 1 : 0 },
    transition: { delay, duration, ease },
  });

  const riseIn = (delay: number) => ({
    initial: { opacity: 0, y: 10 },
    animate: { opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 10 },
    transition: { delay, duration: 0.72, ease },
  });

  const scaleIn = (delay: number) => ({
    initial: { opacity: 0, scale: 0.90 },
    animate: { opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0.90 },
    transition: { delay, duration: 0.82, ease },
  });

  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-between paper-texture overflow-hidden"
      style={{
        padding: "clamp(32px, 6vw, 44px) clamp(20px, 5vw, 32px)",
        background: "#FAF8F5",
        borderRadius: "inherit",
      }}
      aria-live="polite"
      aria-label={
        isVisible
          ? `Save the date. ${r.groomName} and ${r.brideName} are getting married on 24 and 25 February 2027`
          : undefined
      }
    >
      {/* Hairline Gold Frame with Corner L-ticks */}
      <div
        className="absolute inset-2.5 pointer-events-none rounded-[18px]"
        style={{
          border: "0.8px solid rgba(196, 163, 90, 0.35)",
          zIndex: 5,
        }}
      >
        {/* Crisp Hairline Corner Ticks */}
        <span className="absolute top-2 left-2 w-3 h-3 border-t-[1.2px] border-l-[1.2px] border-[#C4923A] opacity-75" />
        <span className="absolute top-2 right-2 w-3 h-3 border-t-[1.2px] border-r-[1.2px] border-[#C4923A] opacity-75" />
        <span className="absolute bottom-2 left-2 w-3 h-3 border-b-[1.2px] border-l-[1.2px] border-[#C4923A] opacity-75" />
        <span className="absolute bottom-2 right-2 w-3 h-3 border-b-[1.2px] border-r-[1.2px] border-[#C4923A] opacity-75" />
      </div>

      {/* Top Section — Names & Copy */}
      <div className="flex flex-col items-center w-full pt-1" style={{ zIndex: 10 }}>
        {/* Together with our families */}
        <motion.p
          className="font-cormorant text-center font-medium"
          style={{
            color: "#5A4028",
            fontSize: "clamp(14px, 3.2vw, 17px)",
            letterSpacing: "0.10em",
            fontStyle: "italic",
            lineHeight: 1.3,
          }}
          {...fade(0.12)}
        >
          {r.line1}
        </motion.p>

        {/* Parth & Namrata — No Wrap */}
        <motion.h2
          className="font-playfair text-center font-extrabold whitespace-nowrap"
          style={{
            color: "#16100C",
            fontSize: "clamp(26px, 6.5vw, 38px)",
            lineHeight: 1.1,
            letterSpacing: "0.01em",
            marginTop: "clamp(4px, 1vw, 8px)",
          }}
          {...riseIn(0.20)}
        >
          Parth <span className="font-playfair font-normal" style={{ color: "#C4923A", fontSize: "0.85em" }}>&amp;</span> Namrata
        </motion.h2>

        {/* are getting married */}
        <motion.p
          className="font-cormorant text-center"
          style={{
            color: "#5A4028",
            fontSize: "clamp(14px, 3.2vw, 17px)",
            letterSpacing: "0.10em",
            fontStyle: "italic",
            marginTop: "clamp(3px, 0.8vw, 6px)",
          }}
          {...fade(0.30)}
        >
          {r.gettingMarried}
        </motion.p>
      </div>

      {/* Center Section — HERO EDITORIAL DATE */}
      <div
        className="flex flex-col items-center w-full my-auto"
        style={{ zIndex: 10 }}
      >
        {/* Top Rule */}
        <motion.div
          className="flex items-center justify-center w-full"
          style={{ width: "clamp(100px, 28vw, 150px)", marginBottom: "clamp(10px, 2.2vw, 14px)" }}
          {...fade(0.38, 0.5)}
          aria-hidden="true"
        >
          <div style={{ flex: 1, height: "1px", background: "linear-gradient(90deg, transparent, rgba(196,146,58,0.50))" }} />
          <span style={{ margin: "0 8px", color: "#C4923A", fontSize: 9, opacity: 0.8 }}>✦</span>
          <div style={{ flex: 1, height: "1px", background: "linear-gradient(90deg, rgba(196,146,58,0.50), transparent)" }} />
        </motion.div>

        {/* Date Layout: 24 & 25 */}
        <motion.div
          className="flex items-center justify-center"
          style={{ gap: "clamp(10px, 2.5vw, 18px)", position: "relative" }}
          {...scaleIn(0.45)}
        >
          <span
            className="font-playfair font-black text-center"
            style={{
              color: "#7B1E2D",
              fontSize: "clamp(60px, 15vw, 86px)",
              lineHeight: 0.95,
              letterSpacing: "-0.02em",
              display: "block",
            }}
          >
            24
          </span>
          <span
            className="font-playfair font-normal text-center"
            style={{
              color: "#C4923A",
              fontSize: "clamp(28px, 7vw, 42px)",
              lineHeight: 1,
              display: "block",
              alignSelf: "center",
              transform: "translateY(3px)",
            }}
          >
            &amp;
          </span>
          <span
            className="font-playfair font-black text-center"
            style={{
              color: "#7B1E2D",
              fontSize: "clamp(60px, 15vw, 86px)",
              lineHeight: 0.95,
              letterSpacing: "-0.02em",
              display: "block",
            }}
          >
            25
          </span>
        </motion.div>

        {/* FEBRUARY */}
        <motion.p
          className="font-cinzel text-center font-bold"
          style={{
            color: "#24180E",
            fontSize: "clamp(13px, 3.2vw, 17px)",
            letterSpacing: "0.50em",
            marginTop: "clamp(8px, 2vw, 14px)",
          }}
          {...fade(0.60)}
        >
          FEBRUARY
        </motion.p>

        {/* 2027 */}
        <motion.p
          className="font-cormorant text-center font-semibold"
          style={{
            color: "#4A3622",
            fontSize: "clamp(18px, 4.2vw, 24px)",
            letterSpacing: "0.38em",
            marginTop: "clamp(3px, 0.8vw, 6px)",
          }}
          {...fade(0.68)}
        >
          2027
        </motion.p>

        {/* Bottom Rule */}
        <motion.div
          className="flex items-center justify-center w-full"
          style={{ width: "clamp(100px, 28vw, 150px)", marginTop: "clamp(10px, 2.2vw, 14px)" }}
          {...fade(0.74, 0.5)}
          aria-hidden="true"
        >
          <div style={{ flex: 1, height: "1px", background: "linear-gradient(90deg, transparent, rgba(196,146,58,0.50))" }} />
          <span style={{ margin: "0 8px", color: "#C4923A", fontSize: 9, opacity: 0.8 }}>✦</span>
          <div style={{ flex: 1, height: "1px", background: "linear-gradient(90deg, rgba(196,146,58,0.50), transparent)" }} />
        </motion.div>
      </div>

      {/* Bottom Section — Tagline */}
      <div className="flex flex-col items-center w-full pb-1" style={{ zIndex: 10 }}>
        <motion.p
          className="font-cormorant text-center font-medium"
          style={{
            color: "#5A4028",
            fontSize: "clamp(14px, 3.4vw, 17px)",
            letterSpacing: "0.06em",
            fontStyle: "italic",
            lineHeight: 1.4,
          }}
          {...fade(0.82)}
        >
          {r.tagline}
        </motion.p>
      </div>
    </div>
  );
}
