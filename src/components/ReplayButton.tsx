"use client";

import { RefreshCw } from "lucide-react";

interface ReplayButtonProps {
  onReplay: () => void;
}

export function ReplayButton({ onReplay }: ReplayButtonProps) {
  return (
    <button
      onClick={onReplay}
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
      aria-label="Replay the scratch reveal interaction"
    >
      <RefreshCw size={12} strokeWidth={1.5} />
      <span>REPLAY</span>
    </button>
  );
}
