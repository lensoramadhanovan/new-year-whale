"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Send, Sparkles } from "lucide-react";
import { THEME_STYLES, type WishTheme } from "@/types/wish";

const THEMES: WishTheme[] = ["gold", "cyan", "rose", "emerald"];
const MAX_LEN = 120;

export default function VisitorWishForm({ eventId }: { eventId: string }) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [theme, setTheme] = useState<WishTheme>("gold");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentWish, setSentWish] = useState<{ name: string; message: string; theme: WishTheme } | null>(null);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cooldown > 0) return;
    const trimmed = message.trim();
    if (trimmed.length < 2) {
      setError("Tulis harapanmu minimal 2 karakter ya!");
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event: eventId,
          name: name.trim() || "Anonim",
          message: trimmed,
          theme,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Gagal mengirim wish. Coba lagi sebentar.");
        return;
      }
      setSentWish({
        name: name.trim() || "Anonim",
        message: trimmed,
        theme,
      });
      setMessage("");
      setCooldown(15);
    } catch {
      setError("Koneksi terputus. Periksa jaringan internetmu lalu coba lagi.");
    } finally {
      setSubmitting(false);
    }
  };

  if (sentWish) {
    const st = THEME_STYLES[sentWish.theme];
    return (
      <div className="w-full max-w-md rounded-3xl border border-champagne/30 bg-[#0d1430]/90 p-6 text-center shadow-2xl backdrop-blur-xl">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
        <h2 className="mt-3 text-xl font-bold text-white">Wish Berhasil Terkirim!</h2>
        <p className="mt-1 text-sm text-slate-300">
          Lihat ke layar LED — gelembung harapanmu sedang meluncur naik.
        </p>

        <div
          className={`mt-5 rounded-3xl border bg-gradient-to-br px-5 py-4 text-left ${st.bg} ${st.border} ${st.glow}`}
        >
          <p className={`text-base font-medium leading-snug ${st.text}`}>“{sentWish.message}”</p>
          <p className="mt-2 text-xs text-white/80">— {sentWish.name}</p>
        </div>

        <button
          onClick={() => setSentWish(null)}
          disabled={cooldown > 0}
          className="mt-6 w-full rounded-2xl bg-champagne py-3 text-sm font-semibold text-midnight transition hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {cooldown > 0 ? `Kirim Wish Lagi (${cooldown}d)` : "Tulis Wish Baru"}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-md rounded-3xl border border-champagne/25 bg-[#0d1430]/85 p-6 shadow-2xl backdrop-blur-xl"
    >
      <div className="mb-5 text-center">
        <div className="mx-auto inline-flex items-center gap-1.5 rounded-full border border-champagne/30 bg-champagne/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-champagne">
          <Sparkles className="h-3.5 w-3.5" />
          New Year 2027
        </div>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-white">Kirim Harapanmu</h1>
        <p className="mt-1 text-xs text-slate-300">
          Halaman ini khusus untuk mengirim wish ke layar LED utama.
        </p>
      </div>

      <label className="block text-xs font-medium text-slate-200">Nama / Inisial (Opsional)</label>
      <input
        type="text"
        maxLength={40}
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Kosongkan untuk tampil sebagai Anonim"
        className="mt-1.5 w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-400 outline-none transition focus:border-champagne"
      />

      <div className="mt-4 flex items-center justify-between">
        <label className="text-xs font-medium text-slate-200">Wish Tahun Baru</label>
        <span className="text-[11px] font-mono text-slate-400">
          {message.length}/{MAX_LEN}
        </span>
      </div>
      <textarea
        rows={4}
        maxLength={MAX_LEN}
        required
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Semoga tahun 2027 penuh kesehatan, kebahagiaan, dan keberhasilan..."
        className="mt-1.5 w-full resize-none rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-400 outline-none transition focus:border-champagne"
      />

      <label className="mt-4 block text-xs font-medium text-slate-200">Warna Gelembung</label>
      <div className="mt-2 grid grid-cols-4 gap-2">
        {THEMES.map((t) => {
          const st = THEME_STYLES[t];
          const active = theme === t;
          return (
            <button
              key={t}
              type="button"
              onClick={() => setTheme(t)}
              className={`flex flex-col items-center gap-1.5 rounded-2xl border p-2.5 text-xs transition ${
                active
                  ? "border-champagne bg-white/10 text-white"
                  : "border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.07]"
              }`}
            >
              <span className={`h-5 w-5 rounded-full ${st.swatch} shadow`} />
              <span className="text-[11px] font-medium">{st.label}</span>
            </button>
          );
        })}
      </div>

      {error && (
        <div className="mt-4 rounded-xl border border-rose-400/40 bg-rose-500/15 px-3.5 py-2.5 text-xs text-rose-200">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting || cooldown > 0}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-300 py-3.5 text-sm font-bold text-midnight shadow-lg transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-55"
      >
        <Send className="h-4 w-4" />
        {submitting ? "Mengirim..." : "Terbangkan ke Layar LED"}
      </button>
    </form>
  );
}
