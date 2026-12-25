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

  const widthClass =
    len > 85 ? "max-w-[320px]" : len > 45 ? "max-w-[270px]" : "max-w-[225px]";
  const fontSizeClass = len > 85 ? "text-sm" : "text-base";

  // Sebar merata di tengah layar LED (menghindari header atas & QR kanan bawah)
  const seed = hashId(wish.id);
  const cols = [10, 32, 54, 20, 44, 62, 14, 38];
  const rows = [28, 48, 34, 62, 52, 38, 56, 30];
  const jitterX = ((seed % 9) - 4); // -4% s.d. +4%
  const jitterY = (((seed >> 4) % 9) - 4); // -4% s.d. +4%

  const leftPct = Math.min(68, Math.max(5, cols[index % cols.length] + jitterX));
  const topPct = Math.min(68, Math.max(22, rows[index % rows.length] + jitterY));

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
        className={`bubble-bob ${paused ? "bubble-paused" : ""} ${widthClass} relative rounded-[26px] border backdrop-blur-md bg-gradient-to-br px-5 py-3.5 ${theme.bg} ${theme.border} ${theme.glow}`}
        style={
          {
            animationDuration: `${bobDuration}s`,
            "--drift-x": `${driftPx}px`,
          } as React.CSSProperties
        }
      >
        <Sparkles
          className="sparkle-twinkle absolute -top-2 -right-2 h-4 w-4 text-champagne"
          strokeWidth={2}
        />

        <p className={`${fontSizeClass} font-medium leading-snug ${theme.text}`}>
          “{wish.message}”
        </p>

        <div className="mt-2 flex items-center gap-2">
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
