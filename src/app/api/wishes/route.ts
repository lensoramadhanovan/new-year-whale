import { NextRequest, NextResponse } from "next/server";
import { createSupabaseAdmin } from "@/lib/supabase/server";
import { checkWishContent, sanitizeText } from "@/lib/moderation";
import { checkRateLimit } from "@/lib/rate-limit";
import type { WishTheme } from "@/types/wish";

const VALID_THEMES: WishTheme[] = ["gold", "cyan", "rose", "emerald"];

export async function GET(req: NextRequest) {
  try {
    const eventId = sanitizeText(req.nextUrl.searchParams.get("event") ?? "ny2027", 32) || "ny2027";
    const supabase = createSupabaseAdmin();

    const { data, error } = await supabase
      .from("wishes")
      .select("id, event_id, name, message, theme, is_hidden, created_at")
      .eq("event_id", eventId)
      .eq("is_hidden", false)
      .order("created_at", { ascending: false })
      .limit(80);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ wishes: data ?? [] });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "anonymous";

    const limit = checkRateLimit(ip);
    if (!limit.allowed) {
      return NextResponse.json(
        { error: `Terlalu cepat! Tunggu ${limit.retryAfterSec} detik sebelum kirim wish lagi.` },
        { status: 429 }
      );
    }

    const body = await req.json();
    const event_id = sanitizeText(String(body?.event ?? "ny2027"), 32) || "ny2027";
    const rawName = sanitizeText(String(body?.name ?? ""), 40);
    const name = rawName.length > 0 ? rawName : "Anonim";
    const message = sanitizeText(String(body?.message ?? ""), 120);
    const themeCandidate = String(body?.theme ?? "gold") as WishTheme;
    const theme: WishTheme = VALID_THEMES.includes(themeCandidate) ? themeCandidate : "gold";

    const moderation = checkWishContent(message);
    if (!moderation.ok) {
      return NextResponse.json({ error: moderation.reason }, { status: 400 });
    }

    const supabase = createSupabaseAdmin();
    const { data, error } = await supabase
      .from("wishes")
      .insert({ event_id, name, message, theme, is_hidden: false })
      .select("id, event_id, name, message, theme, created_at")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ wish: data }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
