"use client";

import { useState } from "react";
import { Eye, EyeOff, Lock, Trash2, X } from "lucide-react";
import type { Wish } from "@/types/wish";

interface ModerationDrawerProps {
  open: boolean;
  onClose: () => void;
  eventId: string;
  wishes: Wish[];
  pin: string | null;
  onUnlock: (pin: string) => Promise<boolean>;
  onToggleHide: (wish: Wish) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onClearAll: () => Promise<void>;
}

export default function ModerationDrawer({
  open,
  onClose,
  wishes,
  pin,
  onUnlock,
  onToggleHide,
  onDelete,
  onClearAll,
}: ModerationDrawerProps) {
  const [pinInput, setPinInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (!open) return null;

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const ok = await onUnlock(pinInput);
    setBusy(false);
    if (!ok) setError("PIN operator tidak valid.");
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-champagne/25 bg-[#090e22]/95 shadow-2xl backdrop-blur-xl">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <div className="flex items-center gap-2">
          <Lock className="h-4 w-4 text-champagne" />
          <h2 className="text-sm font-semibold text-white">Moderasi Operator</h2>
        </div>
        <button
          onClick={onClose}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {!pin ? (
        <form onSubmit={handleUnlock} className="flex flex-1 flex-col justify-center p-6">
          <p className="mb-3 text-sm text-slate-300">
            Masukkan PIN operator untuk menyembunyikan, menghapus, atau membersihkan wish.
          </p>
          <input
            type="password"
            inputMode="numeric"
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value)}
            placeholder="PIN Operator"
            className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-champagne"
          />
          {error && <p className="mt-2 text-xs text-rose-300">{error}</p>}
          <button
            type="submit"
            disabled={busy}
            className="mt-4 rounded-xl bg-champagne px-4 py-2.5 text-sm font-semibold text-midnight hover:bg-amber-200 disabled:opacity-60"
          >
            {busy ? "Memverifikasi..." : "Buka Panel Moderasi"}
          </button>
        </form>
      ) : (
        <>
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
            <span className="text-xs text-slate-300">Total: {wishes.length} wish</span>
            <button
              onClick={onClearAll}
              className="rounded-lg border border-rose-400/40 bg-rose-500/15 px-3 py-1.5 text-xs font-medium text-rose-200 hover:bg-rose-500/25"
            >
              Clear Queue
            </button>
          </div>
          <div className="flex-1 space-y-2.5 overflow-y-auto p-4">
            {wishes.map((w) => (
              <div
                key={w.id}
                className={`rounded-2xl border p-3.5 ${
                  w.is_hidden
                    ? "border-white/10 bg-white/[0.02] opacity-55"
                    : "border-white/15 bg-white/[0.06]"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-white">{w.message}</p>
                    <p className="mt-1 text-xs text-slate-400">
                      {w.name} • {w.theme} {w.is_hidden ? "• Disembunyikan" : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onToggleHide(w)}
                      title={w.is_hidden ? "Tampilkan lagi" : "Sembunyikan"}
                      className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
                    >
                      {w.is_hidden ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                    </button>
                    <button
                      onClick={() => onDelete(w.id)}
                      title="Hapus permanen"
                      className="rounded-lg p-1.5 text-rose-300 hover:bg-rose-500/20"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
