"use client";

import { CalendarDays } from "lucide-react";
import { wedding } from "@/config/wedding";

function buildICS(): string {
  const { ics } = wedding.weddingDates;
  const { title, description, location } = wedding.calendar;
  const now = new Date()
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//ParthNamrata//SaveTheDate//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:parth-namrata-wedding-2027@savethedate`,
    `DTSTAMP:${now}Z`,
    `DTSTART;VALUE=DATE:${ics.start}`,
    `DTEND;VALUE=DATE:${ics.end}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  return lines.join("\r\n");
}

export function AddToCalendarButton() {
  const handleAddToCalendar = () => {
    const icsContent = buildICS();
    const blob = new Blob([icsContent], {
      type: "text/calendar;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "parth-namrata-wedding.ics";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <button
      onClick={handleAddToCalendar}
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
      aria-label="Add wedding dates to your calendar"
    >
      <CalendarDays size={12} strokeWidth={1.5} />
      <span>ADD TO CALENDAR</span>
    </button>
  );
}
