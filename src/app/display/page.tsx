"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Maximize2, Minimize2, Pause, Play, QrCode, Shield, Sparkles } from "lucide-react";
import { supabaseClient } from "@/lib/supabase/client";
import FireworksBg from "@/components/FireworksBg";
import WishBubble from "@/components/WishBubble";
import QrBadge from "@/components/QrBadge";
import ModerationDrawer from "@/components/ModerationDrawer";
import type { Wish } from "@/types/wish";

const DEFAULT_EVENT = process.env.NEXT_PUBLIC_DEFAULT_EVENT || "ny2027";

export default function DisplayPage() {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [adminWishes, setAdminWishes] = useState<Wish[]>([]);
  const [newWishId, setNewWishId] = useState<string | null>(null);
  const [latestToast, setLatestToast] = useState<Wish | null>(null);
  const [showQr, setShowQr] = useState(true);
  const [paused, setPaused] = useState(false);
  const [celebrateOnNew, setCelebrateOnNew] = useState(true);
  const [celebrateTrigger, setCelebrateTrigger] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [modOpen, setModOpen] = useState(false);
  const [adminPin, setAdminPin] = useState<string | null>(null);

  const qrUrl = useMemo(() => {
    const base =
      process.env.NEXT_PUBLIC_APP_URL ||
      (typeof window !== "undefined" ? window.location.origin : "http://localhost:3000");
    return `${base.replace(/\/$/, "")}/wish?event=${DEFAULT_EVENT}`;
  }, []);

  const loadWishes = useCallback(async () => {
    const res = await fetch(`/api/wishes?event=${DEFAULT_EVENT}`, { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      setWishes(data.wishes ?? []);
    }
  }, []);

  useEffect(() => {
    loadWishes();

    const channel = supabaseClient
      .channel(`wishes-${DEFAULT_EVENT}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "wishes",
          filter: `event_id=eq.${DEFAULT_EVENT}`,
        },
        (payload) => {
          if (payload.eventType === "INSERT") {
            const incoming = payload.new as Wish;
            if (!incoming.is_hidden) {
              setWishes((prev) => [incoming, ...prev].slice(0, 60));
              setNewWishId(incoming.id);
              setLatestToast(incoming);
              if (celebrateOnNew) setCelebrateTrigger((n) => n + 1);
              setTimeout(() => setLatestToast((cur) => (cur?.id === incoming.id ? null : cur)), 4500);
            }
          } else if (payload.eventType === "UPDATE") {
            const updated = payload.new as Wish;
            if (updated.is_hidden) {
              setWishes((prev) => prev.filter((w) => w.id !== updated.id));
            } else {
              setWishes((prev) =>
                prev.some((w) => w.id === updated.id)
                  ? prev.map((w) => (w.id === updated.id ? updated : w))
                  : [updated, ...prev]
              );
            }
          } else if (payload.eventType === "DELETE") {
            const removedId = (payload.old as { id?: string })?.id;
            if (removedId) {
              setWishes((prev) => prev.filter((w) => w.id !== removedId));
            }
          }
        }
      )
      .subscribe();

    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFsChange);

    return () => {
      supabaseClient.removeChannel(channel);
      document.removeEventListener("fullscreenchange", onFsChange);
    };
  }, [loadWishes, celebrateOnNew]);

  const toggleFullscreen = async () => {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  };

  const fetchAdminList = async (pin: string) => {
    const res = await fetch(`/api/admin/wishes?event=${DEFAULT_EVENT}`, {
      headers: { "x-admin-pin": pin },
    });
    if (!res.ok) return false;
    const data = await res.json();
    setAdminWishes(data.wishes ?? []);
    return true;
  };

  const handleUnlockMod = async (pin: string) => {
    const ok = await fetchAdminList(pin);
    if (ok) setAdminPin(pin);
    return ok;
  };

  const handleToggleHide = async (wish: Wish) => {
    if (!adminPin) return;
    await fetch(`/api/admin/wishes/${wish.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", "x-admin-pin": adminPin },
      body: JSON.stringify({ is_hidden: !wish.is_hidden }),
    });
    await fetchAdminList(adminPin);
    await loadWishes();
  };

  const handleDelete = async (id: string) => {
    if (!adminPin) return;
    await fetch(`/api/admin/wishes/${id}`, {
      method: "DELETE",
      headers: { "x-admin-pin": adminPin },
    });
    await fetchAdminList(adminPin);
    await loadWishes();
  };

  const handleClearAll = async () => {
    if (!adminPin) return;
    await fetch(`/api/admin/wishes?event=${DEFAULT_EVENT}`, {
      method: "DELETE",
      headers: { "x-admin-pin": adminPin },
    });
    setWishes([]);
    setAdminWishes([]);
  };

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-midnight select-none">
      <FireworksBg celebrateTrigger={celebrateTrigger} />

      {/* Header Judul LED */}
      <header className="relative z-30 flex items-center justify-between px-8 pt-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-champagne/90">
            Happy New Year 2027
          </p>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white drop-shadow">
            Wish Wall
          </h1>
        </div>

        {/* Toolbar operator ringkas (muncul transparan agar tidak mengganggu LED) */}
        <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-midnight/50 p-1.5 backdrop-blur-md">
          <button
            onClick={() => setPaused((p) => !p)}
            title={paused ? "Resume animasi" : "Pause animasi"}
            className="rounded-xl p-2 text-slate-200 hover:bg-white/10"
          >
            {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </button>
          <button
            onClick={() => setShowQr((q) => !q)}
            title="Toggle QR Code"
            className={`rounded-xl p-2 hover:bg-white/10 ${showQr ? "text-champagne" : "text-slate-400"}`}
          >
            <QrCode className="h-4 w-4" />
          </button>
          <button
            onClick={() => setCelebrateOnNew((c) => !c)}
            title="Toggle efek kembang api saat wish baru masuk"
            className={`rounded-xl p-2 hover:bg-white/10 ${celebrateOnNew ? "text-champagne" : "text-slate-400"}`}
          >
            <Sparkles className="h-4 w-4" />
          </button>
          <button
            onClick={() => setModOpen(true)}
            title="Moderasi Operator (PIN)"
            className="rounded-xl p-2 text-slate-200 hover:bg-white/10"
          >
            <Shield className="h-4 w-4" />
          </button>
          <button
            onClick={toggleFullscreen}
            title="Mode Fullscreen LED"
            className="rounded-xl p-2 text-slate-200 hover:bg-white/10"
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>
        </div>
      </header>

     {/* Area Gelembung Wish (Grid rapi & simetris di zona tengah 4:3) */}
      <section className="absolute inset-0 z-10 flex items-center justify-center px-6 pt-24 pb-10">
        <div className="grid w-full max-w-[70%] grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-h-full overflow-hidden content-center">
          {wishes.slice(0, 12).map((w, idx) => (
            <WishBubble key={w.id} wish={w} index={idx} paused={paused} isNew={w.id === newWishId} />
          ))}
        </div>
      </section>

      {/* Notifikasi Wish Baru Masuk */}
      {latestToast && (
        <div className="fixed left-1/2 top-24 z-40 -translate-x-1/2 rounded-full border border-champagne/40 bg-midnight/85 px-5 py-2 text-sm text-champagne shadow-xl backdrop-blur-lg">
          Wish baru dari <strong className="text-white">{latestToast.name}</strong>!
        </div>
      )}

      {/* QR Code Pengunjung */}
      {showQr && <QrBadge url={qrUrl} eventId={DEFAULT_EVENT} />}

      {/* Drawer Moderasi Operator */}
      <ModerationDrawer
        open={modOpen}
        onClose={() => setModOpen(false)}
        eventId={DEFAULT_EVENT}
        wishes={adminWishes}
        pin={adminPin}
        onUnlock={handleUnlockMod}
        onToggleHide={handleToggleHide}
        onDelete={handleDelete}
        onClearAll={handleClearAll}
      />
    </main>
  );
}
