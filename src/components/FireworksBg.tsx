"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
}

interface Rocket {
  x: number;
  y: number;
  vy: number;
  targetY: number;
  color: string;
}

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  gold: boolean;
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
  const rocketsRef = useRef<Rocket[]>([]);

  const burst = (cx: number, cy: number, count = 48, power = 3.8) => {
    const palettes = [
      ["#fef3c7", "#fbbf24", "#f59e0b"], // Emas champagne
      ["#cffafe", "#22d3ee", "#38bdf8"], // Cyan
      ["#ffe4e6", "#fb7185", "#f472b6"], // Rose
      ["#d1fae5", "#34d399", "#2dd4bf"], // Emerald
    ];
    const pal = palettes[Math.floor(Math.random() * palettes.length)];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18;
      const speed = (0.45 + Math.random() * 0.85) * power;
      particlesRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: 0.008 + Math.random() * 0.008,
        color: pal[i % pal.length],
        size: 1.5 + Math.random() * 2.2,
      });
    }
    // Inti kilau putih emas di tengah ledakan
    for (let i = 0; i < 12; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = Math.random() * 1.3;
      particlesRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s,
        alpha: 1,
        decay: 0.018,
        color: "#ffffff",
        size: 2 + Math.random() * 1.5,
      });
    }
  };

  useEffect(() => {
    if (celebrateTrigger <= 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    // Ledakan meriah saat wish baru masuk
    burst(canvas.width * (0.25 + Math.random() * 0.5), canvas.height * (0.2 + Math.random() * 0.3), 60, 4.4);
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

    const stars: Star[] = Array.from({ length: 85 }).map(() => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height * 0.85,
      r: 0.8 + Math.random() * 1.8,
      phase: Math.random() * Math.PI * 2,
      speed: 0.018 + Math.random() * 0.03,
      gold: Math.random() > 0.35,
    }));

    const bokeh: Bokeh[] = Array.from({ length: 28 }).map(() => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 18 + Math.random() * 58,
      speedY: 0.14 + Math.random() * 0.28,
      color:
        Math.random() > 0.35
          ? "rgba(251, 191, 36, 0.065)"
          : Math.random() > 0.5
          ? "rgba(251, 113, 133, 0.045)"
          : "rgba(56, 189, 248, 0.045)",
    }));

    let rafId = 0;
    let frame = 0;

    const render = () => {
      frame++;
      const W = canvas.width;
      const H = canvas.height;

      // Langit malam Tahun Baru dengan pendar emas hangat di cakrawala bawah
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "#050714");
      bg.addColorStop(0.55, "#0d1433");
      bg.addColorStop(0.88, "#1b1d3d");
      bg.addColorStop(1, "#2a2026");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Pendar emas lembut di tengah-bawah layar
      const glow = ctx.createRadialGradient(W * 0.5, H * 0.92, 40, W * 0.5, H * 0.85, W * 0.6);
      glow.addColorStop(0, "rgba(251, 191, 36, 0.16)");
      glow.addColorStop(0.5, "rgba(245, 158, 11, 0.05)");
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // Bintang berkelip emas & putih
      for (const s of stars) {
        s.phase += s.speed;
        const tw = 0.25 + 0.75 * ((Math.sin(s.phase) + 1) / 2);
        ctx.globalAlpha = tw * 0.85;
        ctx.fillStyle = s.gold ? "#fde68a" : "#ffffff";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Watermark elegan "2027" di tengah belakang (tidak mengganggu keterbacaan bubble)
      ctx.save();
      ctx.font = `800 ${Math.min(W * 0.22, 260)}px Inter, system-ui, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const txtGrad = ctx.createLinearGradient(0, H * 0.35, 0, H * 0.65);
      txtGrad.addColorStop(0, "rgba(254, 243, 199, 0.075)");
      txtGrad.addColorStop(0.5, "rgba(251, 191, 36, 0.095)");
      txtGrad.addColorStop(1, "rgba(217, 119, 6, 0.03)");
      ctx.fillStyle = txtGrad;
      ctx.fillText("2027", W * 0.46, H * 0.5);
      ctx.restore();

      // Bokeh emas & pastel hangat naik perlahan
      for (const b of bokeh) {
        b.y -= b.speedY;
        if (b.y + b.r < 0) {
          b.y = H + b.r;
          b.x = Math.random() * W;
        }
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = b.color;
        ctx.fill();
      }

      // Luncurkan roket kembang api periodik
      if (frame % 95 === 0) {
        rocketsRef.current.push({
          x: W * (0.12 + Math.random() * 0.72),
          y: H + 10,
          vy: -(6.5 + Math.random() * 3.2),
          targetY: H * (0.14 + Math.random() * 0.32),
          color: Math.random() > 0.4 ? "#fde68a" : "#67e8f9",
        });
      }

      // Update roket yang meluncur ke atas
      const nextRockets: Rocket[] = [];
      for (const r of rocketsRef.current) {
        r.y += r.vy;
        r.vy *= 0.992;
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = r.color;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
        // Ekor cahaya
        const trail = ctx.createLinearGradient(r.x, r.y, r.x, r.y + 38);
        trail.addColorStop(0, "rgba(253, 230, 138, 0.7)");
        trail.addColorStop(1, "rgba(253, 230, 138, 0)");
        ctx.strokeStyle = trail;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(r.x, r.y);
        ctx.lineTo(r.x, r.y + 38);
        ctx.stroke();

        if (r.y <= r.targetY) {
          burst(r.x, r.y, 46, 3.6);
        } else {
          nextRockets.push(r);
        }
      }
      rocketsRef.current = nextRockets;

      // Update partikel ledakan kembang api
      const nextParticles: Particle[] = [];
      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.985;
        p.vy += 0.032;
        p.alpha -= p.decay;
        if (p.alpha > 0.02) {
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          nextParticles.push(p);
        }
      }
      ctx.globalAlpha = 1;
      particlesRef.current = nextParticles;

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
