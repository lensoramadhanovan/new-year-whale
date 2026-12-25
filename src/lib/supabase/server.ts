import { createClient } from "@supabase/supabase-js";

/**
 * Client server-side dengan SERVICE_ROLE_KEY untuk aksi moderasi admin.
 * JANGAN PERNAH import file ini di komponen client!
 */
export function createSupabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    throw new Error("Missing Supabase admin environment variables.");
  }

  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
