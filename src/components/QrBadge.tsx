"use client";

import { QRCodeSVG } from "qrcode.react";
import { ScanLine } from "lucide-react";

export default function QrBadge({ url, eventId }: { url: string; eventId: string }) {
  return (
    <div className="fixed bottom-6 right-6 z-40 w-52 rounded-3xl border border-champagne/35 bg-midnight/85 p-4 text-center shadow-[0_12px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl">
      <div className="mb-2 flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-champagne">
        <ScanLine className="h-3.5 w-3.5" />
        Scan Kirim Wish
      </div>
      <div className="mx-auto inline-block rounded-2xl bg-white p-2.5 shadow-inner">
        <QRCodeSVG value={url} size={144} level="M" includeMargin={false} />
      </div>
      <p className="mt-2.5 text-[11px] leading-tight text-slate-300">
        Arahkan kamera HP untuk menuliskan harapanmu ke layar LED
      </p>
      <p className="mt-1 text-[10px] font-mono text-champagne/75">#{eventId}</p>
    </div>
  );
}
