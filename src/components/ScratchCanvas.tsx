"use client";

import {
  useRef,
  useEffect,
  useCallback,
  forwardRef,
  useImperativeHandle,
} from "react";
import { wedding } from "@/config/wedding";

export interface ScratchCanvasHandle {
  reset: () => void;
}

interface ScratchCanvasProps {
  onRevealComplete: () => void;
  width: number;
  height: number;
  isRevealed: boolean;
}

// ────────────────────────────────────────────
// Premium gold foil — matches reference image
// Background: dark black (not gold all over)
// Foil panel: rich gold with directional shimmer
// Text: "Scratch / to reveal / · / Swipe gently / 👆"
// ────────────────────────────────────────────
function drawFoil(ctx: CanvasRenderingContext2D, w: number, h: number) {
  // ── Step 1: Deep obsidian backing ──
  ctx.fillStyle = "#0B0907";
  ctx.fillRect(0, 0, w, h);

  // ── Step 2: Warm Champagne Gold Foil Base ──
  const goldGrad = ctx.createLinearGradient(0, 0, w, h);
  goldGrad.addColorStop(0.00, "#8C6A2A");
  goldGrad.addColorStop(0.12, "#B38F44");
  goldGrad.addColorStop(0.28, "#D4AF57");
  goldGrad.addColorStop(0.42, "#E5C573");
  goldGrad.addColorStop(0.52, "#F3DC90");
  goldGrad.addColorStop(0.62, "#E0C068");
  goldGrad.addColorStop(0.78, "#B89445");
  goldGrad.addColorStop(0.90, "#947230");
  goldGrad.addColorStop(1.00, "#73551E");
  ctx.fillStyle = goldGrad;
  ctx.fillRect(0, 0, w, h);

  // ── Step 3: Directional Soft Lighting & Brushed Shimmer ──
  const shimmer1 = ctx.createLinearGradient(0, 0, w * 0.75, h * 0.5);
  shimmer1.addColorStop(0.00, "rgba(255, 248, 220, 0.00)");
  shimmer1.addColorStop(0.30, "rgba(255, 248, 220, 0.12)");
  shimmer1.addColorStop(0.50, "rgba(255, 248, 220, 0.38)");
  shimmer1.addColorStop(0.70, "rgba(255, 248, 220, 0.15)");
  shimmer1.addColorStop(1.00, "rgba(255, 248, 220, 0.00)");
  ctx.fillStyle = shimmer1;
  ctx.fillRect(0, 0, w, h);

  // Cross ambient light
  const shimmer2 = ctx.createLinearGradient(w, 0, 0, h);
  shimmer2.addColorStop(0.00, "rgba(120, 80, 20, 0.00)");
  shimmer2.addColorStop(0.45, "rgba(120, 80, 20, 0.08)");
  shimmer2.addColorStop(0.65, "rgba(255, 235, 170, 0.06)");
  shimmer2.addColorStop(1.00, "rgba(120, 80, 20, 0.00)");
  ctx.fillStyle = shimmer2;
  ctx.fillRect(0, 0, w, h);

  // ── Step 4: Fine Micro Grain ──
  applyGrain(ctx, w, h, 10);

  // ── Step 5: Soft Vignette & Radial Depth ──
  const innerShadow = ctx.createRadialGradient(
    w * 0.5, h * 0.45, Math.min(w, h) * 0.2,
    w * 0.5, h * 0.5, Math.min(w, h) * 0.75
  );
  innerShadow.addColorStop(0.0, "rgba(255, 245, 200, 0.04)");
  innerShadow.addColorStop(0.7, "rgba(20, 12, 2, 0.08)");
  innerShadow.addColorStop(1.0, "rgba(10, 6, 0, 0.28)");
  ctx.fillStyle = innerShadow;
  ctx.fillRect(0, 0, w, h);

  // ── Step 6: Hairline Framing Border ──
  ctx.strokeStyle = "rgba(255, 240, 180, 0.35)";
  ctx.lineWidth = 0.75;
  ctx.beginPath();
  ctx.roundRect(4, 4, w - 8, h - 8, 14);
  ctx.stroke();

  // Subtle inner hairline tick marks at corners
  drawSubtleCornerTicks(ctx, w, h);

  // ── Step 7: Centered Plaque Typography ──
  drawScratchText(ctx, w, h);
}

function applyGrain(ctx: CanvasRenderingContext2D, w: number, h: number, intensity: number) {
  const sample = Math.floor(w * h * 0.4);
  for (let i = 0; i < sample; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const grain = (Math.random() - 0.5) * intensity;
    ctx.save();
    ctx.globalAlpha = Math.abs(grain) / intensity * 0.35;
    ctx.fillStyle = grain > 0 ? "rgba(255,245,210,1)" : "rgba(60,40,10,1)";
    ctx.fillRect(x, y, 1, 1);
    ctx.restore();
  }
}

function drawSubtleCornerTicks(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.save();
  ctx.strokeStyle = "rgba(255, 240, 180, 0.30)";
  ctx.lineWidth = 0.8;
  const margin = 12;
  const len = 8;

  // Top Left
  ctx.beginPath();
  ctx.moveTo(margin, margin + len); ctx.lineTo(margin, margin); ctx.lineTo(margin + len, margin);
  ctx.stroke();
  // Top Right
  ctx.beginPath();
  ctx.moveTo(w - margin - len, margin); ctx.lineTo(w - margin, margin); ctx.lineTo(w - margin, margin + len);
  ctx.stroke();
  // Bottom Left
  ctx.beginPath();
  ctx.moveTo(margin, h - margin - len); ctx.lineTo(margin, h - margin); ctx.lineTo(margin + len, h - margin);
  ctx.stroke();
  // Bottom Right
  ctx.beginPath();
  ctx.moveTo(w - margin - len, h - margin); ctx.lineTo(w - margin, h - margin); ctx.lineTo(w - margin, h - margin - len);
  ctx.stroke();

  ctx.restore();
}

function drawScratchText(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const cx = w / 2;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // ── 1. Single Elegant Sparkle ✦ ──
  const sparkleY = h * 0.28;
  ctx.save();
  ctx.font = `${Math.max(16, Math.min(w / 16, 24))}px serif`;
  ctx.fillStyle = "rgba(60, 36, 6, 0.65)";
  ctx.fillText("✦", cx + 0.5, sparkleY + 0.5);
  ctx.fillStyle = "rgba(255, 248, 220, 0.90)";
  ctx.fillText("✦", cx, sparkleY);
  ctx.restore();

  // ── 2. "Scratch" ──
  const scratchY = sparkleY + 34;
  const scratchSize = Math.max(34, Math.min(w / 6.5, 48));

  ctx.save();
  ctx.font = `italic 700 ${scratchSize}px "Playfair Display", Georgia, serif`;
  ctx.fillStyle = "rgba(40, 20, 2, 0.65)";
  ctx.fillText("Scratch", cx + 1, scratchY + 1);
  ctx.fillStyle = "rgba(80, 50, 10, 0.90)";
  ctx.fillText("Scratch", cx, scratchY);
  ctx.restore();

  // ── 3. "TO REVEAL" ──
  const toRevealY = scratchY + scratchSize * 0.58 + 6;
  const toRevealSize = Math.max(12, Math.min(w / 20, 15));

  ctx.save();
  ctx.font = `600 ${toRevealSize}px "Cinzel", Georgia, serif`;
  ctx.fillStyle = "rgba(60, 36, 6, 0.75)";
  ctx.fillText("TO REVEAL", cx, toRevealY);
  ctx.restore();

  // ── 4. Hairline Divider Line ──
  const lineY = toRevealY + 24;
  const lineW = Math.min(w * 0.45, 140);

  ctx.save();
  ctx.strokeStyle = "rgba(80, 50, 10, 0.40)";
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  ctx.moveTo(cx - lineW / 2, lineY);
  ctx.lineTo(cx + lineW / 2, lineY);
  ctx.stroke();
  ctx.restore();

  // ── 5. "Swipe →" ──
  const swipeY = lineY + 26;
  const swipeSize = Math.max(13, Math.min(w / 22, 16));

  ctx.save();
  ctx.font = `italic 500 ${swipeSize}px "Cormorant Garamond", Georgia, serif`;
  ctx.fillStyle = "rgba(60, 36, 6, 0.85)";
  ctx.fillText("Swipe →", cx, swipeY);
  ctx.restore();
}

// ────────────────────────────────────────────
// Pixel counting
// ────────────────────────────────────────────
function getScratchedPercent(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number
): number {
  const imageData = ctx.getImageData(0, 0, w, h);
  const data = imageData.data;
  let transparent = 0;
  const step = 4 * 4;
  const total = data.length / step;
  for (let i = 3; i < data.length; i += step) {
    if (data[i] < 64) transparent++;
  }
  return transparent / total;
}

// ────────────────────────────────────────────
// Main Component
// ────────────────────────────────────────────
const ScratchCanvas = forwardRef<ScratchCanvasHandle, ScratchCanvasProps>(
  function ScratchCanvas({ onRevealComplete, width, height, isRevealed }, ref) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
    const isDrawingRef = useRef(false);
    const lastPosRef = useRef<{ x: number; y: number } | null>(null);
    const revealedRef = useRef(false);
    const sampleTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const dprRef = useRef(1);
    const brushRef = useRef<number>(wedding.scratch.brushSize);

    const getBrushSize = useCallback(() => {
      const vw = window.innerWidth;
      const base = wedding.scratch.brushSize;
      return Math.max(
        wedding.scratch.brushSizeMin,
        Math.min(wedding.scratch.brushSizeMax, (base * vw) / 390)
      );
    }, []);

    const initCanvas = useCallback(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      dprRef.current = dpr;
      brushRef.current = getBrushSize();

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;
      ctx.scale(dpr, dpr);
      ctxRef.current = ctx;

      if (!isRevealed) {
        drawFoil(ctx, width, height);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    }, [width, height, isRevealed, getBrushSize]);

    useEffect(() => { revealedRef.current = isRevealed; }, [isRevealed]);
    useEffect(() => { initCanvas(); }, [initCanvas]);

    const scratchAt = useCallback(
      (x: number, y: number, fromX?: number, fromY?: number) => {
        const ctx = ctxRef.current;
        if (!ctx || revealedRef.current) return;

        const brush = brushRef.current;
        ctx.save();
        ctx.globalCompositeOperation = "destination-out";

        if (fromX !== undefined && fromY !== undefined) {
          const steps = Math.ceil(Math.hypot(x - fromX, y - fromY) / (brush * 0.22));
          for (let i = 0; i <= steps; i++) {
            const t = steps === 0 ? 0 : i / steps;
            const ix = fromX + (x - fromX) * t;
            const iy = fromY + (y - fromY) * t;
            if (!isFinite(ix) || !isFinite(iy)) continue;
            const grad = ctx.createRadialGradient(ix, iy, 0, ix, iy, brush);
            grad.addColorStop(0,    "rgba(0,0,0,1)");
            grad.addColorStop(0.55, "rgba(0,0,0,0.90)");
            grad.addColorStop(0.80, "rgba(0,0,0,0.40)");
            grad.addColorStop(1,    "rgba(0,0,0,0)");
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(ix, iy, brush, 0, Math.PI * 2);
            ctx.fill();
          }
        } else {
          const grad = ctx.createRadialGradient(x, y, 0, x, y, brush);
          grad.addColorStop(0,    "rgba(0,0,0,1)");
          grad.addColorStop(0.55, "rgba(0,0,0,0.90)");
          grad.addColorStop(0.80, "rgba(0,0,0,0.40)");
          grad.addColorStop(1,    "rgba(0,0,0,0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(x, y, brush, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      },
      []
    );

    const getPos = useCallback(
      (e: MouseEvent | Touch): { x: number; y: number } => {
        const canvas = canvasRef.current;
        if (!canvas) return { x: 0, y: 0 };
        const rect = canvas.getBoundingClientRect();
        return { x: e.clientX - rect.left, y: e.clientY - rect.top };
      },
      []
    );

    const checkReveal = useCallback(() => {
      const ctx = ctxRef.current;
      const canvas = canvasRef.current;
      if (!ctx || !canvas || revealedRef.current) return;
      const dpr = dprRef.current;
      const pct = getScratchedPercent(ctx, width * dpr, height * dpr);
      if (pct >= wedding.scratch.revealThreshold) {
        revealedRef.current = true;
        if (sampleTimerRef.current) clearInterval(sampleTimerRef.current);
        const startTime = performance.now();
        const fadeDuration = wedding.animation.foilFadeOut;
        function fadeStep(now: number) {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / fadeDuration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          if (canvas) canvas.style.opacity = String(1 - eased);
          if (progress < 1) {
            requestAnimationFrame(fadeStep);
          } else {
            if (canvas) canvas.style.display = "none";
            onRevealComplete();
          }
        }
        requestAnimationFrame(fadeStep);
      }
    }, [width, height, onRevealComplete]);

    const startSampling = useCallback(() => {
      if (sampleTimerRef.current) return;
      sampleTimerRef.current = setInterval(checkReveal, wedding.scratch.sampleInterval);
    }, [checkReveal]);

    const stopSampling = useCallback(() => {
      if (sampleTimerRef.current) {
        clearInterval(sampleTimerRef.current);
        sampleTimerRef.current = null;
      }
    }, []);

    // Mouse events
    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const onMouseDown = (e: MouseEvent) => {
        if (revealedRef.current) return;
        isDrawingRef.current = true;
        const pos = getPos(e);
        lastPosRef.current = pos;
        scratchAt(pos.x, pos.y);
        startSampling();
      };
      const onMouseMove = (e: MouseEvent) => {
        if (!isDrawingRef.current || revealedRef.current) return;
        const pos = getPos(e);
        scratchAt(pos.x, pos.y, lastPosRef.current?.x, lastPosRef.current?.y);
        lastPosRef.current = pos;
      };
      const onMouseUp = () => {
        isDrawingRef.current = false;
        lastPosRef.current = null;
        stopSampling();
        checkReveal();
      };
      canvas.addEventListener("mousedown", onMouseDown);
      window.addEventListener("mousemove", onMouseMove);
      window.addEventListener("mouseup", onMouseUp);
      return () => {
        canvas.removeEventListener("mousedown", onMouseDown);
        window.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("mouseup", onMouseUp);
      };
    }, [scratchAt, getPos, startSampling, stopSampling, checkReveal]);

    // Touch events
    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const onTouchStart = (e: TouchEvent) => {
        if (revealedRef.current) return;
        e.preventDefault();
        isDrawingRef.current = true;
        const touch = e.touches[0];
        const pos = getPos(touch);
        lastPosRef.current = pos;
        scratchAt(pos.x, pos.y);
        startSampling();
      };
      const onTouchMove = (e: TouchEvent) => {
        if (!isDrawingRef.current || revealedRef.current) return;
        e.preventDefault();
        const touch = e.touches[0];
        const pos = getPos(touch);
        scratchAt(pos.x, pos.y, lastPosRef.current?.x, lastPosRef.current?.y);
        lastPosRef.current = pos;
      };
      const onTouchEnd = () => {
        isDrawingRef.current = false;
        lastPosRef.current = null;
        stopSampling();
        checkReveal();
      };
      canvas.addEventListener("touchstart", onTouchStart, { passive: false });
      canvas.addEventListener("touchmove", onTouchMove, { passive: false });
      canvas.addEventListener("touchend", onTouchEnd);
      return () => {
        canvas.removeEventListener("touchstart", onTouchStart);
        canvas.removeEventListener("touchmove", onTouchMove);
        canvas.removeEventListener("touchend", onTouchEnd);
      };
    }, [scratchAt, getPos, startSampling, stopSampling, checkReveal]);

    useImperativeHandle(ref, () => ({
      reset() {
        revealedRef.current = false;
        stopSampling();
        const canvas = canvasRef.current;
        if (canvas) {
          canvas.style.opacity = "1";
          canvas.style.display = "block";
        }
        const ctx = ctxRef.current;
        if (ctx) {
          ctx.clearRect(0, 0, width * dprRef.current, height * dprRef.current);
          drawFoil(ctx, width, height);
        }
      },
    }));

    return (
      <canvas
        ref={canvasRef}
        className="scratch-canvas absolute inset-0"
        aria-label="Scratch here to reveal the wedding date"
        role="img"
        style={{ touchAction: "none", zIndex: 10, borderRadius: "inherit" }}
      />
    );
  }
);

ScratchCanvas.displayName = "ScratchCanvas";
export { ScratchCanvas };
