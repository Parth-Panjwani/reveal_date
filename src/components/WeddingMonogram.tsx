"use client";

// WeddingMonogram — Apple & Pentagram luxury standard
// Ultra-clean hairline square border with P & N in warm champagne gold

export function WeddingMonogram() {
  return (
    <div
      className="flex flex-col items-center"
      style={{ gap: 0 }}
      aria-label="P and N monogram for Parth and Namrata"
    >
      <div
        style={{
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "10px 22px 9px",
        }}
      >
        {/* Hairline border frame */}
        <svg
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            overflow: "visible",
          }}
          preserveAspectRatio="none"
        >
          {/* Main rect */}
          <rect
            x="0.5"
            y="0.5"
            width="99%"
            height="99%"
            rx="2"
            ry="2"
            stroke="rgba(229,197,131,0.40)"
            strokeWidth="0.75"
            fill="none"
          />
          {/* Subtle corner ticks */}
          <line x1="0.5" y1="0.5" x2="6" y2="0.5" stroke="rgba(229,197,131,0.75)" strokeWidth="1.2" />
          <line x1="0.5" y1="0.5" x2="0.5" y2="6" stroke="rgba(229,197,131,0.75)" strokeWidth="1.2" />
          <line x1="99%" y1="0.5" x2="93%" y2="0.5" stroke="rgba(229,197,131,0.75)" strokeWidth="1.2" />
          <line x1="99%" y1="0.5" x2="99%" y2="6" stroke="rgba(229,197,131,0.75)" strokeWidth="1.2" />
          <line x1="0.5" y1="99%" x2="6" y2="99%" stroke="rgba(229,197,131,0.75)" strokeWidth="1.2" />
          <line x1="0.5" y1="99%" x2="0.5" y2="93%" stroke="rgba(229,197,131,0.75)" strokeWidth="1.2" />
          <line x1="99%" y1="99%" x2="93%" y2="99%" stroke="rgba(229,197,131,0.75)" strokeWidth="1.2" />
          <line x1="99%" y1="99%" x2="99%" y2="93%" stroke="rgba(229,197,131,0.75)" strokeWidth="1.2" />
        </svg>

        {/* P */}
        <span
          className="font-cinzel"
          style={{
            color: "#E5C583",
            fontSize: "clamp(24px, 6vw, 34px)",
            fontWeight: 500,
            lineHeight: 1,
            letterSpacing: "0.08em",
          }}
        >
          P
        </span>

        {/* & */}
        <span
          className="font-cormorant"
          style={{
            color: "rgba(229,197,131,0.50)",
            fontSize: "clamp(10px, 2.4vw, 13px)",
            fontWeight: 300,
            fontStyle: "italic",
            lineHeight: 1,
            margin: "0 4px",
            marginBottom: "5px",
          }}
        >
          &amp;
        </span>

        {/* N */}
        <span
          className="font-cinzel"
          style={{
            color: "#E5C583",
            fontSize: "clamp(24px, 6vw, 34px)",
            fontWeight: 500,
            lineHeight: 1,
            letterSpacing: "0.08em",
          }}
        >
          N
        </span>
      </div>
    </div>
  );
}

