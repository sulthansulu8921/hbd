"use client";

import { useEffect, useRef } from "react";

export default function BackgroundEffects() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Create 120 twinkling stars
    const stars = Array.from({ length: 120 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.8 + 0.5,
      alpha: Math.random(),
      speed: Math.random() * 0.02 + 0.005,
    }));

    // Create 25 floating pink & gold celebratory heart-like particles
    const particles = Array.from({ length: 25 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height + height,
      size: Math.random() * 4 + 2,
      speedY: Math.random() * 0.8 + 0.3,
      speedX: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.6 + 0.2,
      color: ["#ec4899", "#f43f5e", "#f59e0b", "#d946ef", "#fda4af"][Math.floor(Math.random() * 5)],
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const isLight = document.documentElement.classList.contains("light");

      // Draw Twinkling Stars
      stars.forEach((star) => {
        star.alpha += star.speed;
        if (star.alpha > 1 || star.alpha < 0) {
          star.speed = -star.speed;
        }
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = isLight
          ? `rgba(219, 39, 119, ${Math.abs(star.alpha) * 0.6})`
          : `rgba(255, 228, 230, ${Math.abs(star.alpha)})`;
        ctx.fill();
      });

      // Draw Floating Particles
      particles.forEach((p) => {
        p.y -= p.speedY;
        p.x += p.speedX;
        if (p.y < -20) {
          p.y = height + 20;
          p.x = Math.random() * width;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.globalAlpha = 1.0;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Dynamic Pink Aurora Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-rose-950 via-pink-950 to-purple-950 dark-gradient" />
      <div className="absolute inset-0 bg-gradient-to-br from-rose-50 via-pink-100/60 to-purple-50 light-gradient opacity-0 html.light:&:opacity-100 transition-opacity duration-500" />

      {/* Glowing Ambient Pink & Rose Orbs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-pink-600/30 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute top-1/3 -right-40 w-96 h-96 bg-rose-500/25 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-10 left-1/4 w-96 h-96 bg-fuchsia-600/20 rounded-full blur-3xl animate-pulse-glow" />

      {/* Starry Night Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
