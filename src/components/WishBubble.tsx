"use client";

import { Sparkles } from "lucide-react";
import { THEME_STYLES, type Wish } from "@/types/wish";

interface WishBubbleProps {
  wish: Wish;
  index: number;
  paused: boolean;
  isNew?: boolean;
}

export default function WishBubble({ wish, index, paused, isNew }: WishBubbleProps) {
  const theme = THEME_STYLES[wish.theme] ?? THEME_STYLES.gold;
  const len = wish.message.length;

  // Ukuran dinamis mengikuti panjang teks
  const widthClass =
    len > 85 ? "max-w-[340px]" : len > 45 ? "max-w-[290px]" : "max-w-[235px]";
  const fontSizeClass = len > 85 ? "text-sm md:text-base" : "text-base md:text-lg";

  // Posisi & kecepatan deterministik per wish agar tidak melompat saat re-render
  const leftPct = 4 + ((index * 19 + wish.id.charCodeAt(0) * 7) % 68);
  const durationSec = 20 + ((index * 5) % 14);
  const delaySec = -((index * 4.7) % durationSec);
  const driftPx = (index % 2 === 0 ? 1 : -1) * (14 + (index % 4) * 8);

  const initials = (wish.name || "A")
    .split(" ")
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <div
      className={`bubble-float ${paused ? "bubble-paused" : ""} absolute bottom-0 select-none ${widthClass}`}
      style={
        {
          left: `${leftPct}%`,
          animationDuration: `${durationSec}s`,
          animationDelay: isNew ? "0s" : `${delaySec}s`,
          "--drift-x": `${driftPx}px`,
          zIndex: isNew ? 30 : 10 + (index % 5),
        } as React.CSSProperties
      }
    >
      <div
        className={`relative rounded-[28px] border backdrop-blur-md bg-gradient-to-br px-5 py-4 transition-transform ${theme.bg} ${theme.border} ${theme.glow}`}
      >
        {/* Kilau bintang */}
        <Sparkles
          className="sparkle-twinkle absolute -top-2 -right-2 h-4 w-4 text-champagne"
          strokeWidth={2}
        />

        <p className={`${fontSizeClass} font-medium leading-snug ${theme.text}`}>
          “{wish.message}”
        </p>

        <div className="mt-2.5 flex items-center gap-2">
          <span
            className={`inline-flex h-6 w-6 items-center justify-center rounded-full border text-[11px] font-bold ${theme.badge}`}
          >
            {initials || "A"}
          </span>
          <span className="truncate text-xs font-medium text-white/80">
            {wish.name || "Anonim"}
          </span>
        </div>
      </div>
    </div>
  );
}
