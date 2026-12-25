import { NextRequest, NextResponse } from "next/server";
import { createSupabaseAdmin } from "@/lib/supabase/server";

function verifyPin(req: NextRequest): boolean {
  const expected = process.env.ADMIN_MODERATION_PIN || "";
  const provided = req.headers.get("x-admin-pin") || "";
  return expected.length > 0 && provided === expected;
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifyPin(req)) {
    return NextResponse.json({ error: "PIN operator salah." }, { status: 401 });
  }
  try {
    const { id } = await context.params;
    const body = await req.json();
    const is_hidden = Boolean(body?.is_hidden);

    const supabase = createSupabaseAdmin();
    const { data, error } = await supabase
      .from("wishes")
      .update({ is_hidden })
      .eq("id", id)
      .select("id, event_id, name, message, theme, is_hidden, created_at")
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ wish: data });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifyPin(req)) {
    return NextResponse.json({ error: "PIN operator salah." }, { status: 401 });
  }
  try {
    const { id } = await context.params;
    const supabase = createSupabaseAdmin();
    const { error } = await supabase.from("wishes").delete().eq("id", id);

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
