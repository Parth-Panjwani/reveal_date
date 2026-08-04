"use client";

// InvitationCanvas — the outer centered portrait canvas wrapper

export function InvitationCanvas({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="min-h-screen min-h-dvh w-full flex items-center justify-center"
      style={{
        background: "transparent",
        padding: "env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)",
      }}
    >
      {/* Outer decorative vignette */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.55) 100%)",
          zIndex: 0,
        }}
        aria-hidden="true"
      />

      {/* Portrait invitation canvas */}
      <main
        className="relative flex flex-col items-center"
        style={{
          width: "min(440px, 100vw)",
          minHeight: "100dvh",
          padding: "clamp(24px, 5vw, 48px) clamp(20px, 5vw, 40px)",
          zIndex: 1,
        }}
        role="main"
      >
        {children}
      </main>
    </div>
  );
}
