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
    bg: "from-[#3a2806] via-[#2b1d05] to-[#1c1303]",
    border: "border-amber-400",
    glow: "shadow-[0_8px_30px_rgba(251,191,36,0.42)]",
    text: "text-amber-50",
    badge: "bg-amber-400 text-[#1c1303] border-amber-300",
    swatch: "bg-gradient-to-br from-amber-200 via-amber-400 to-yellow-600",
  },
  cyan: {
    label: "Cyan",
    bg: "from-[#073247] via-[#062436] to-[#041824]",
    border: "border-cyan-400",
    glow: "shadow-[0_8px_30px_rgba(34,211,238,0.42)]",
    text: "text-cyan-50",
    badge: "bg-cyan-400 text-[#041824] border-cyan-300",
    swatch: "bg-gradient-to-br from-cyan-200 via-cyan-400 to-blue-600",
  },
  rose: {
    label: "Rose",
    bg: "from-[#420d26] via-[#310a1d] to-[#200613]",
    border: "border-rose-400",
    glow: "shadow-[0_8px_30px_rgba(251,113,133,0.42)]",
    text: "text-rose-50",
    badge: "bg-rose-400 text-[#200613] border-rose-300",
    swatch: "bg-gradient-to-br from-rose-200 via-rose-400 to-pink-600",
  },
  emerald: {
    label: "Emerald",
    bg: "from-[#073b2c] via-[#062a20] to-[#041b15]",
    border: "border-emerald-400",
    glow: "shadow-[0_8px_30px_rgba(52,211,153,0.42)]",
    text: "text-emerald-50",
    badge: "bg-emerald-400 text-[#041b15] border-emerald-300",
    swatch: "bg-gradient-to-br from-emerald-200 via-emerald-400 to-teal-600",
  },
};
