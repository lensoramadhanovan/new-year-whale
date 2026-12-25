// Filter kata kasar / spam sederhana (Bahasa Indonesia & Inggris).
// Silakan tambahkan kata sesuai kebutuhan acara Anda.
const BLOCKED_WORDS = [
  "anjing", "babi", "bangsat", "kontol", "memek", "ngentot", "tolol",
  "goblok", "bajingan", "kampret", "jancok", "jancuk", "asu", "pepek",
  "fuck", "shit", "bitch", "asshole", "bastard", "dick", "pussy",
  "judi online", "slot gacor", "pinjol", "bokep",
];

export function sanitizeText(input: string, maxLen: number): string {
  return input
    .replace(/\s+/g, " ")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, maxLen);
}

export function checkWishContent(message: string): { ok: boolean; reason?: string } {
  const trimmed = message.trim();
  if (trimmed.length < 2) {
    return { ok: false, reason: "Wish terlalu singkat (minimal 2 karakter)." };
  }
  if (trimmed.length > 120) {
    return { ok: false, reason: "Wish maksimal 120 karakter." };
  }

  const lower = trimmed.toLowerCase();

  // Blokir tautan / spam URL
  if (/https?:\/\/|www\.|\.(com|net|org|xyz|id|vip)\b/i.test(lower)) {
    return { ok: false, reason: "Tautan/URL tidak diperbolehkan di layar LED." };
  }

  // Blokir karakter berulang ekstrem (contoh: "aaaaaaaaaa")
  if (/(.)\1{7,}/.test(lower)) {
    return { ok: false, reason: "Mohon tulis wish yang wajar tanpa huruf berulang." };
  }

  // Cek kata tidak pantas
  for (const word of BLOCKED_WORDS) {
    const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`\\b${escaped}\\b`, "i");
    if (regex.test(lower)) {
      return { ok: false, reason: "Pesan mengandung kata yang tidak pantas untuk layar publik." };
    }
  }

  return { ok: true };
}
