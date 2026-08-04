"use client";

import { Share2 } from "lucide-react";
import { wedding } from "@/config/wedding";

export function ShareButton() {
  const handleShare = async () => {
    const shareData = {
      title: wedding.share.title,
      text: wedding.share.message,
      url: window.location.href,
    };

    if (navigator.share && navigator.canShare?.(shareData)) {
      try {
        await navigator.share(shareData);
      } catch {
        // User cancelled — no action needed
      }
    } else {
      // Fallback: copy URL to clipboard
      try {
        await navigator.clipboard.writeText(window.location.href);
        // Brief visual feedback
        const btn = document.getElementById("share-btn");
        if (btn) {
          const original = btn.textContent;
          btn.textContent = "COPIED!";
          setTimeout(() => {
            if (btn) btn.textContent = original;
          }, 1800);
        }
      } catch {
        // Clipboard also failed — silent
      }
    }
  };

  return (
    <button
      id="share-btn"
      onClick={handleShare}
      className="flex items-center gap-2 font-cinzel"
      style={{
        color: "#c9a84c",
        fontSize: "clamp(10px, 2.5vw, 12px)",
        letterSpacing: "0.25em",
        background: "transparent",
        border: "1px solid rgba(201,168,76,0.35)",
        borderRadius: "100px",
        padding: "8px 20px",
        cursor: "pointer",
        transition: "all 0.25s ease",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLButtonElement).style.background =
          "rgba(201,168,76,0.1)";
        (e.currentTarget as HTMLButtonElement).style.borderColor =
          "rgba(201,168,76,0.7)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLButtonElement).style.background = "transparent";
        (e.currentTarget as HTMLButtonElement).style.borderColor =
          "rgba(201,168,76,0.35)";
      }}
      aria-label="Share this Save the Date"
    >
      <Share2 size={12} strokeWidth={1.5} />
      <span>SHARE</span>
    </button>
  );
}
