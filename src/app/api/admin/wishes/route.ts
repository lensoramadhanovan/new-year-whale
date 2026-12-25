import { NextRequest, NextResponse } from "next/server";
import { createSupabaseAdmin } from "@/lib/supabase/server";
import { sanitizeText } from "@/lib/moderation";

function verifyPin(req: NextRequest): boolean {
  const expected = process.env.ADMIN_MODERATION_PIN || "";
  const provided = req.headers.get("x-admin-pin") || "";
  return expected.length > 0 && provided === expected;
}

export async function GET(req: NextRequest) {
  if (!verifyPin(req)) {
    return NextResponse.json({ error: "PIN operator salah atau tidak valid." }, { status: 401 });
  }
  try {
    const eventId = sanitizeText(req.nextUrl.searchParams.get("event") ?? "ny2027", 32) || "ny2027";
    const supabase = createSupabaseAdmin();
    const { data, error } = await supabase
      .from("wishes")
      .select("id, event_id, name, message, theme, is_hidden, created_at")
      .eq("event_id", eventId)
      .order("created_at", { ascending: false })
      .limit(150);

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ wishes: data ?? [] });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  // Clear queue seluruh event
  if (!verifyPin(req)) {
    return NextResponse.json({ error: "PIN operator salah atau tidak valid." }, { status: 401 });
  }
  try {
    const eventId = sanitizeText(req.nextUrl.searchParams.get("event") ?? "ny2027", 32) || "ny2027";
    const supabase = createSupabaseAdmin();
    const { error } = await supabase.from("wishes").delete().eq("event_id", eventId);

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
