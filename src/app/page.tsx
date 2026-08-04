"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCw, Share2, CalendarDays } from "lucide-react";
import { WeddingMonogram } from "@/components/WeddingMonogram";
import { FloatingPetals } from "@/components/FloatingPetals";
import { ScratchCanvas } from "@/components/ScratchCanvas";
import type { ScratchCanvasHandle } from "@/components/ScratchCanvas";
import { HiddenDateCard } from "@/components/HiddenDateCard";
import {
  GoldenSparkles,
  SparkleRing,
  WarmGlow,
  ElegantFireworks,
} from "@/components/GoldenSparkles";
import { wedding } from "@/config/wedding";

// ─────────────────────────────────────────────
// Background — Deep obsidian, quiet vignette, < 5% opacity geometry
// ─────────────────────────────────────────────
function PageBackground() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    >
      {/* Subtle sacred geometry background — opacity < 0.045 */}
      <svg
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          opacity: 0.035,
          width: "min(600px, 120vw)",
          height: "min(600px, 120vw)",
        }}
        viewBox="0 0 200 200"
        fill="none"
      >
        <circle cx="100" cy="100" r="90" stroke="#E5C583" strokeWidth="0.5" />
        <circle cx="100" cy="100" r="65" stroke="#E5C583" strokeWidth="0.5" />
        <circle cx="100" cy="100" r="40" stroke="#E5C583" strokeWidth="0.5" />
        <path d="M100 10 L100 190 M10 100 L190 100" stroke="#E5C583" strokeWidth="0.3" />
        <polygon points="100,10 178,145 22,145" stroke="#E5C583" strokeWidth="0.3" />
        <polygon points="100,190 178,55 22,55" stroke="#E5C583" strokeWidth="0.3" />
      </svg>

      {/* Ambient center radial glow */}
      <div
        style={{
          position: "absolute",
          top: "40%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "min(400px, 90vw)",
          height: "min(300px, 70vw)",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse at center, rgba(229,197,131,0.04) 0%, rgba(123,30,45,0.03) 50%, transparent 75%)",
        }}
      />
    </div>
  );
}

// ─────────────────────────────────────────────
// Card Hairline Border Frame — Ultra thin gold accent
// ─────────────────────────────────────────────
function CardBorder({ width, height }: { width: number; height: number }) {
  if (!width || !height) return null;
  return (
    <svg
      className="absolute inset-0 pointer-events-none"
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      aria-hidden="true"
      style={{ zIndex: 12 }}
    >
      <rect
        x={0.75}
        y={0.75}
        width={width - 1.5}
        height={height - 1.5}
        rx={23}
        ry={23}
        stroke="rgba(229,197,131,0.40)"
        strokeWidth={0.75}
      />
    </svg>
  );
}

// ─────────────────────────────────────────────
// Action Button — iOS Settings Style Dark Glass Pill (Bold & Readable)
// ─────────────────────────────────────────────
function ActionButton({
  icon,
  label,
  onClick,
  id,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  id?: string;
}) {
  const [pressed, setPressed] = useState(false);

  return (
    <button
      id={id}
      onClick={onClick}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
        width: "100%",
        padding: "14px 24px",
        background: pressed
          ? "rgba(229,197,131,0.14)"
          : "rgba(20, 16, 12, 0.78)",
        border: "0.8px solid rgba(229,197,131,0.38)",
        borderRadius: 14,
        color: "#FAF8F5",
        fontSize: "clamp(11.5px, 2.8vw, 13px)",
        letterSpacing: "0.22em",
        cursor: "pointer",
        fontFamily: "var(--font-cinzel)",
        fontWeight: 600,
        transition: "all 0.2s cubic-bezier(0.22, 1, 0.36, 1)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        transform: pressed ? "scale(0.975)" : "scale(1)",
        boxShadow: "0 4px 20px rgba(0,0,0,0.45)",
        minHeight: 48,
      }}
      aria-label={label}
    >
      <span style={{ opacity: 0.8, display: "flex", alignItems: "center", flexShrink: 0 }}>
        {icon}
      </span>
      <span>{label}</span>
    </button>
  );
}

// ─────────────────────────────────────────────
// Main Save The Date Page Component
// ─────────────────────────────────────────────
export default function SaveTheDatePage() {
  const [isRevealed, setIsRevealed] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [cardSize, setCardSize] = useState({ width: 0, height: 0 });
  const cardRef = useRef<HTMLDivElement>(null);
  const scratchRef = useRef<ScratchCanvasHandle>(null);

  useEffect(() => {
    const measure = () => {
      const el = cardRef.current;
      if (!el) return;
      setCardSize({ width: el.offsetWidth, height: el.offsetHeight });
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (cardRef.current) ro.observe(cardRef.current);
    return () => ro.disconnect();
  }, []);

  const handleRevealComplete = useCallback(() => {
    setIsRevealed(true);
    setTimeout(() => setCelebrating(true), 200);
  }, []);

  const handleReplay = useCallback(() => {
    setCelebrating(false);
    setIsRevealed(false);
    setTimeout(() => scratchRef.current?.reset(), 120);
  }, []);

  const handleShare = async () => {
    const data = {
      title: wedding.share.title,
      text: wedding.share.message,
      url: window.location.href,
    };
    if (navigator.share && navigator.canShare?.(data)) {
      try {
        await navigator.share(data);
      } catch {
        /* cancelled */
      }
    } else {
      try {
        await navigator.clipboard.writeText(window.location.href);
        const btn = document.getElementById("share-btn");
        if (btn) {
          const o = btn.textContent;
          btn.textContent = "✓  COPIED";
          setTimeout(() => {
            if (btn) btn.textContent = o;
          }, 1800);
        }
      } catch {
        /* silent */
      }
    }
  };

  const handleCalendar = () => {
    const { ics } = wedding.weddingDates;
    const now = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//ParthNamrata//SaveTheDate//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `UID:parth-namrata-2027@savethedate`,
      `DTSTAMP:${now}Z`,
      `DTSTART;VALUE=DATE:${ics.start}`,
      `DTEND;VALUE=DATE:${ics.end}`,
      `SUMMARY:${wedding.calendar.title}`,
      `DESCRIPTION:${wedding.calendar.description}`,
      `LOCATION:${wedding.calendar.location}`,
      "STATUS:CONFIRMED",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const blob = new Blob([lines], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "parth-namrata-wedding.ics";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Card Height — Ample vertical height so content never collides or overflows
  const cardHeight = isRevealed
    ? "clamp(420px, 65dvh, 540px)"
    : "clamp(340px, 55dvh, 450px)";

  return (
    <>
      <PageBackground />
      <FloatingPetals active={celebrating} />

      <div
        style={{
          minHeight: "100dvh",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          overflowY: "auto",
          WebkitOverflowScrolling: "touch",
          paddingTop: "clamp(20px, 4dvh, 36px)",
          paddingBottom: "clamp(20px, 4dvh, 32px)",
        }}
      >
        <main
          role="main"
          style={{
            position: "relative",
            zIndex: 1,
            width: "min(430px, 94vw)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            margin: "0 auto",
          }}
        >
          {/* ── 1. Monogram Header ── */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <WeddingMonogram />
          </motion.div>

          {/* ── 2. Header Typography Block ── */}
          <motion.div
            className="flex flex-col items-center"
            style={{ marginTop: "clamp(10px, 2.5vw, 16px)", marginBottom: "clamp(14px, 3.5vw, 20px)" }}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <p
              className="font-cinzel text-center font-bold"
              style={{
                color: "rgba(229, 197, 131, 0.85)",
                fontSize: "clamp(10px, 2.6vw, 13px)",
                letterSpacing: "0.42em",
              }}
            >
              SAVE THE DATE
            </p>

            <h1
              className="font-playfair text-center font-bold"
              style={{
                color: "#FAF8F5",
                fontSize: "clamp(30px, 8vw, 44px)",
                lineHeight: 1.1,
                letterSpacing: "0.01em",
                marginTop: "clamp(4px, 1vw, 8px)",
              }}
            >
              Parth &amp; Namrata
            </h1>

            <p
              className="font-cormorant text-center italic font-medium"
              style={{
                color: "rgba(250, 248, 245, 0.65)",
                fontSize: "clamp(14px, 3.5vw, 17px)",
                letterSpacing: "0.08em",
                marginTop: "clamp(2px, 0.6vw, 4px)",
              }}
            >
              A beautiful surprise awaits
            </p>
          </motion.div>

          {/* ── 3. HERO INVITATION CARD / PLAQUE (NO FLOATING MOTION) ── */}
          <motion.div
            style={{
              width: "100%",
              flex: "0 0 auto",
            }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              ref={cardRef}
              className="relative overflow-hidden"
              style={{
                width: "100%",
                height: cardHeight,
                background: isRevealed ? "#FAF8F5" : "transparent",
                borderRadius: 24, // Squircle radius
                boxShadow:
                  "0 30px 90px rgba(0,0,0,0.85), 0 8px 30px rgba(0,0,0,0.50), 0 0 40px rgba(229,197,131,0.06)",
                transition: "all 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              role="region"
              aria-label="Wedding date scratch card"
            >
              <WarmGlow active={celebrating} />
              <ElegantFireworks active={celebrating} />
              <HiddenDateCard isVisible={isRevealed} />
              <SparkleRing active={celebrating} />

              {cardSize.width > 0 && (
                <ScratchCanvas
                  ref={scratchRef}
                  width={cardSize.width}
                  height={cardSize.height}
                  onRevealComplete={handleRevealComplete}
                  isRevealed={isRevealed}
                />
              )}

              <GoldenSparkles active={celebrating} />
              <CardBorder width={cardSize.width} height={cardSize.height} />

              {/* Accessible skip for screen readers */}
              {!isRevealed && (
                <button
                  onClick={handleRevealComplete}
                  className="sr-only focus:not-sr-only"
                  style={{
                    position: "absolute",
                    bottom: 12,
                    left: "50%",
                    transform: "translateX(-50%)",
                    padding: "6px 16px",
                    background: "rgba(229,197,131,0.15)",
                    border: "0.75px solid rgba(229,197,131,0.45)",
                    color: "#E5C583",
                    borderRadius: 100,
                    fontSize: 11,
                    letterSpacing: "0.20em",
                    cursor: "pointer",
                    zIndex: 50,
                    fontFamily: "var(--font-cinzel)",
                  }}
                  aria-label="Reveal the wedding date directly"
                >
                  REVEAL DATE
                </button>
              )}
            </div>
          </motion.div>

          {/* ── 4. Sequential Action Buttons ── */}
          <AnimatePresence>
            {isRevealed && (
              <motion.div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  width: "100%",
                  marginTop: "clamp(18px, 4vw, 24px)",
                }}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <ActionButton
                  icon={<RefreshCw size={14} strokeWidth={1.5} />}
                  label="REPLAY"
                  onClick={handleReplay}
                />
                <ActionButton
                  id="share-btn"
                  icon={<Share2 size={14} strokeWidth={1.5} />}
                  label="SHARE"
                  onClick={handleShare}
                />
                <ActionButton
                  icon={<CalendarDays size={14} strokeWidth={1.5} />}
                  label="ADD TO CALENDAR"
                  onClick={handleCalendar}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Screen reader status */}
          {isRevealed && (
            <p className="sr-only" role="status" aria-live="polite">
              Reveal complete. Parth and Namrata are getting married on 24 and 25 February 2027.
            </p>
          )}

          {/* ── 5. Minimalist Footer ── */}
          <motion.footer
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
              marginTop: "clamp(24px, 5vw, 36px)",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0, duration: 0.8 }}
            aria-hidden="true"
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                width: "clamp(80px, 20vw, 110px)",
              }}
            >
              <div
                style={{
                  flex: 1,
                  height: "0.5px",
                  background: "linear-gradient(90deg, transparent, rgba(229,197,131,0.25))",
                }}
              />
              <span style={{ fontSize: 7, color: "#E5C583", opacity: 0.35 }}>✦</span>
              <div
                style={{
                  flex: 1,
                  height: "0.5px",
                  background: "linear-gradient(90deg, rgba(229,197,131,0.25), transparent)",
                }}
              />
            </div>

            <p
              className="font-cinzel text-center font-medium"
              style={{
                color: "rgba(229, 197, 131, 0.32)",
                fontSize: "clamp(7.5px, 2vw, 9px)",
                letterSpacing: "0.32em",
              }}
            >
              PARTH &amp; NAMRATA
            </p>
          </motion.footer>
        </main>
      </div>
    </>
  );
}
