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

  const fontSizeClass =
    len > 85 ? "text-base md:text-lg" : "text-lg md:text-xl";

  const bobDuration = 4.5 + (index % 4) * 0.9;
  const driftPx = (index % 2 === 0 ? 1 : -1) * 4;

  const initials = (wish.name || "A")
    .split(" ")
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <div className="bubble-stay h-full">
      <div
        className={`bubble-bob ${paused ? "bubble-paused" : ""} relative flex h-full flex-col justify-between rounded-[28px] border-2 backdrop-blur-md bg-gradient-to-br px-6 py-5 ${theme.bg} ${theme.border} ${theme.glow} ${
          isNew ? "ring-2 ring-champagne/80" : ""
        }`}
        style={
          {
            animationDuration: `${bobDuration}s`,
            "--drift-x": `${driftPx}px`,
          } as React.CSSProperties
        }
      >
        <Sparkles
          className="sparkle-twinkle absolute -top-2 -right-2 h-5 w-5 text-champagne"
          strokeWidth={2}
        />

        <p className={`${fontSizeClass} font-semibold leading-snug ${theme.text}`}>
          “{wish.message}”
        </p>

        <div className="mt-3 flex items-center gap-2.5">
          <span
            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-bold ${theme.badge}`}
          >
            {initials || "A"}
          </span>
          <span className="truncate text-sm md:text-base font-medium text-white/85">
            {wish.name || "Anonim"}
          </span>
        </div>
      </div>
    </div>
  );
}
