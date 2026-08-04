// ============================================================
// Wedding Configuration
// All content lives here — do not hardcode in components
// ============================================================

export type RevealMode = "scratch" | "fireworks";

export const wedding = {
  // Names
  groomName: "Parth",
  brideName: "Namrata",
  displayNames: "Parth & Namrata",

  // Dates
  weddingDates: {
    day1: "24",
    day2: "25",
    month: "February",
    year: "2027",
    display: "24 & 25 February 2027",
    // For ICS file
    ics: {
      start: "20270224",
      end: "20270226", // exclusive end (day after last)
    },
  },

  // Pre-reveal content (visible before scratching)
  preReveal: {
    names: "Parth & Namrata",
    tagline: "A beautiful surprise awaits",
    instruction: "Use your finger to scratch and reveal our special date",
    scratchHint: "Scratch to reveal",
  },

  // Hidden content (revealed after scratching)
  reveal: {
    line1: "Together with our families",
    groomName: "Parth",
    brideName: "Namrata",
    connector: "&",
    gettingMarried: "are getting married",
    saveTheDate: "SAVE THE DATE",
    dayNumbers: "24 & 25",
    month: "FEBRUARY",
    year: "2027",
    tagline: "A beautiful beginning awaits.",
    subTagline: "We cannot wait to celebrate with you.",
  },

  // Post-reveal instruction replacement
  postRevealInstruction: "We cannot wait to celebrate with you.",

  // Share content
  share: {
    title: "Save the Date — Parth & Namrata",
    message:
      "We're getting married! Save the dates: 24 & 25 February 2027. ✨",
    url: typeof window !== "undefined" ? window.location.href : "",
  },

  // Calendar event
  calendar: {
    title: "Parth & Namrata's Wedding",
    description:
      "Save the dates for the wedding celebration of Parth & Namrata.",
    location: "India",
  },

  // Scratch interaction
  scratch: {
    revealThreshold: 0.60, // 60% removed → auto-complete
    brushSize: 48, // base brush radius in px
    brushSizeMin: 32,
    brushSizeMax: 64,
    sampleInterval: 300, // ms between pixel counting
  },

  // Animation timing (ms)
  animation: {
    foilFadeOut: 600,
    sparkleDelay: 200,
    fireworksDelay: 400,
    petalsDelay: 300,
    dateScaleIn: 800,
    glowDelay: 100,
    finalMessageDelay: 900,
    fireworkDuration: 2200,
    petalDuration: 4000,
  },

  // Reveal mode — "scratch" | "fireworks"
  // Only change this in code — not exposed to users
  revealMode: "scratch" as RevealMode,
} as const;

export type WeddingConfig = typeof wedding;
