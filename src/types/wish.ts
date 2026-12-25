export type WishTheme = "gold" | "cyan" | "rose" | "emerald";

export interface Wish {
  id: string;
  event_id: string;
  name: string;
  message: string;
  theme: WishTheme;
  is_hidden: boolean;
  created_at: string;
}

export const THEME_STYLES: Record<
  WishTheme,
  {
    label: string;
    bg: string;
    border: string;
    glow: string;
    text: string;
    badge: string;
    swatch: string;
  }
> = {
  gold: {
    label: "Gold",
    bg: "from-amber-400/25 via-yellow-500/15 to-amber-900/25",
    border: "border-amber-300/60",
    glow: "shadow-[0_0_28px_rgba(251,191,36,0.35)]",
    text: "text-amber-50",
    badge: "bg-amber-400/25 text-amber-200 border-amber-300/40",
    swatch: "bg-gradient-to-br from-amber-200 via-amber-400 to-yellow-600",
  },
  cyan: {
    label: "Cyan",
    bg: "from-cyan-400/25 via-sky-500/15 to-blue-950/30",
    border: "border-cyan-300/60",
    glow: "shadow-[0_0_28px_rgba(34,211,238,0.35)]",
    text: "text-cyan-50",
    badge: "bg-cyan-400/25 text-cyan-200 border-cyan-300/40",
    swatch: "bg-gradient-to-br from-cyan-200 via-cyan-400 to-blue-600",
  },
  rose: {
    label: "Rose",
    bg: "from-rose-400/25 via-pink-500/15 to-rose-950/30",
    border: "border-rose-300/60",
    glow: "shadow-[0_0_28px_rgba(251,113,133,0.35)]",
    text: "text-rose-50",
    badge: "bg-rose-400/25 text-rose-200 border-rose-300/40",
    swatch: "bg-gradient-to-br from-rose-200 via-rose-400 to-pink-600",
  },
  emerald: {
    label: "Emerald",
    bg: "from-emerald-400/25 via-teal-500/15 to-emerald-950/30",
    border: "border-emerald-300/60",
    glow: "shadow-[0_0_28px_rgba(52,211,153,0.35)]",
    text: "text-emerald-50",
    badge: "bg-emerald-400/25 text-emerald-200 border-emerald-300/40",
    swatch: "bg-gradient-to-br from-emerald-200 via-emerald-400 to-teal-600",
  },
};
