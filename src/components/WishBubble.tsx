"use client";

import { Sparkles } from "lucide-react";
import { THEME_STYLES, type Wish } from "@/types/wish";

interface WishBubbleProps {
  wish: Wish;
  index: number;
  paused: boolean;
  isNew?: boolean;
}

function hashId(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0;
  }
  return h;
}

export default function WishBubble({ wish, index, paused, isNew }: WishBubbleProps) {
  const theme = THEME_STYLES[wish.theme] ?? THEME_STYLES.gold;
  const len = wish.message.length;

  // Ukuran bubble diperbesar agar jelas terbaca dari jarak jauh di LED wall
  const widthClass =
    len > 85 ? "max-w-[440px]" : len > 45 ? "max-w-[360px]" : "max-w-[300px]";
  const fontSizeClass =
    len > 85 ? "text-lg md:text-xl" : "text-xl md:text-2xl";

  // Sebar merata di tengah layar & jaga jarak dari area QR kanan bawah
  const seed = hashId(wish.id);
  const cols = [6, 28, 48, 16, 38, 56, 10, 34];
  const rows = [24, 46, 30, 60, 48, 34, 54, 26];
  const jitterX = (seed % 9) - 4;
  const jitterY = ((seed >> 4) % 9) - 4;

  const leftPct = Math.min(60, Math.max(4, cols[index % cols.length] + jitterX));
  const topPct = Math.min(66, Math.max(18, rows[index % rows.length] + jitterY));

  const bobDuration = 5 + (seed % 5);
  const driftPx = (seed % 2 === 0 ? 1 : -1) * (4 + (seed % 6));

  // Wish terbaru tampil paling depan & menindih bubble lama
  const zIndex = isNew ? 200 : Math.max(10, 120 - index);

  const initials = (wish.name || "A")
    .split(" ")
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <div
      className="bubble-stay absolute select-none"
      style={{
        left: `${leftPct}%`,
        top: `${topPct}%`,
        zIndex,
      }}
    >
      <div
        className={`bubble-bob ${paused ? "bubble-paused" : ""} ${widthClass} relative rounded-[32px] border-2 backdrop-blur-md bg-gradient-to-br px-7 py-5 ${theme.bg} ${theme.border} ${theme.glow}`}
        style={
          {
            animationDuration: `${bobDuration}s`,
            "--drift-x": `${driftPx}px`,
          } as React.CSSProperties
        }
      >
        <Sparkles
          className="sparkle-twinkle absolute -top-2.5 -right-2.5 h-5 w-5 text-champagne"
          strokeWidth={2}
        />

        <p className={`${fontSizeClass} font-semibold leading-snug ${theme.text}`}>
          “{wish.message}”
        </p>

        <div className="mt-3 flex items-center gap-2.5">
          <span
            className={`inline-flex h-8 w-8 items-center justify-center rounded-full border text-sm font-bold ${theme.badge}`}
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
