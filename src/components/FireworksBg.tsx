"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  color: string;
  size: number;
}

interface Bokeh {
  x: number;
  y: number;
  r: number;
  speedY: number;
  color: string;
}

export default function FireworksBg({ celebrateTrigger }: { celebrateTrigger: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    if (celebrateTrigger <= 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const colors = ["#fde68a", "#fbbf24", "#67e8f9", "#fda4af", "#6ee7b7", "#ffffff"];
    const cx = canvas.width * (0.25 + Math.random() * 0.5);
    const cy = canvas.height * (0.2 + Math.random() * 0.35);
    for (let i = 0; i < 42; i++) {
      const angle = (Math.PI * 2 * i) / 42 + Math.random() * 0.2;
      const speed = 1.5 + Math.random() * 3.8;
      particlesRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        color: colors[i % colors.length],
        size: 1.8 + Math.random() * 2.2,
      });
    }
  }, [celebrateTrigger]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const bokeh: Bokeh[] = Array.from({ length: 24 }).map(() => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 20 + Math.random() * 60,
      speedY: 0.1 + Math.random() * 0.28,
      color:
        Math.random() > 0.45
          ? "rgba(245, 215, 155, 0.055)"
          : "rgba(56, 189, 248, 0.04)",
    }));

    let rafId = 0;
    let frame = 0;

    const render = () => {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Gradient malam lembut
      const grad = ctx.createRadialGradient(
        canvas.width * 0.5,
        canvas.height * 0.25,
        60,
        canvas.width * 0.5,
        canvas.height * 0.5,
        Math.max(canvas.width, canvas.height) * 0.85
      );
      grad.addColorStop(0, "#131c3d");
      grad.addColorStop(0.55, "#090f24");
      grad.addColorStop(1, "#040712");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Bokeh halus
      for (const b of bokeh) {
        b.y -= b.speedY;
        if (b.y + b.r < 0) {
          b.y = canvas.height + b.r;
          b.x = Math.random() * canvas.width;
        }
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = b.color;
        ctx.fill();
      }

      // Kembang api halus periodik
      if (frame % 210 === 0) {
        const cx = canvas.width * (0.18 + Math.random() * 0.64);
        const cy = canvas.height * (0.16 + Math.random() * 0.34);
        const colors = ["#f5d79b", "#eab308", "#93c5fd", "#fbcfe8"];
        const col = colors[Math.floor(Math.random() * colors.length)];
        for (let i = 0; i < 26; i++) {
          const a = (Math.PI * 2 * i) / 26;
          const sp = 0.8 + Math.random() * 2.2;
          particlesRef.current.push({
            x: cx,
            y: cy,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp,
            alpha: 0.78,
            color: col,
            size: 1.5 + Math.random() * 1.4,
          });
        }
      }

      // Update partikel
      const next: Particle[] = [];
      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.025;
        p.alpha -= 0.012;
        if (p.alpha > 0.02) {
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          next.push(p);
        }
      }
      ctx.globalAlpha = 1;
      particlesRef.current = next;

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 h-full w-full pointer-events-none" />;
}
