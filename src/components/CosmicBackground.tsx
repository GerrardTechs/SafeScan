"use client";
import { useEffect, useRef } from "react";

export default function CosmicBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);

    // Partikel bintang & debu kosmik
    const count = Math.min(130, Math.floor((width * height) / 11000));
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.4 + 0.3,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -Math.random() * 0.22 - 0.04,
      alpha: Math.random() * 0.65 + 0.15,
      twinkle: Math.random() * 0.015 + 0.005,
      phase: Math.random() * Math.PI * 2,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += p.twinkle;

        if (p.y < -5) p.y = height + 5;
        if (p.x < -5) p.x = width + 5;
        if (p.x > width + 5) p.x = -5;

        const a = p.alpha * (0.65 + 0.35 * Math.sin(p.phase));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(210, 228, 255, ${a.toFixed(3)})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#04060c]">
      {/* Lapisan kabut / nebula halus di tengah */}
      <div
        className="absolute left-1/2 top-[-15%] h-[680px] w-[720px] -translate-x-1/2 rounded-full opacity-35 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle at 45% 45%, rgba(186,214,255,0.55), rgba(59,130,246,0.22) 45%, transparent 72%)",
        }}
      />
      <div
        className="absolute left-[46%] top-[32%] h-[520px] w-[420px] -translate-x-1/2 rotate-12 rounded-full opacity-25 blur-[110px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(226,232,240,0.45), rgba(37,99,235,0.18) 55%, transparent 75%)",
        }}
      />

      {/* Partikel bintang */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Vignette gelap di pinggir agar teks tetap tajam */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, transparent 25%, rgba(4,6,12,0.85) 100%)",
        }}
      />
    </div>
  );
}