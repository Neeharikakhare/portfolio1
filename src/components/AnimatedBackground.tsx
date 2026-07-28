"use client";

import { useEffect, useRef } from "react";

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let width = 0;
    let height = 0;
    let particles: Array<{
      x: number;
      y: number;
      size: number;
      vx: number;
      vy: number;
      alpha: number;
      maxAlpha: number;
      color: string;
    }> = [];

    const colors = ["#7c3aed", "#3b82f6", "#06b6d4", "#ec4899", "#22c55e"];

    function initParticles() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas!.width = width;
      canvas!.height = height;

      const count = Math.min(Math.floor((width * height) / 18000), 65);
      particles = Array.from({ length: count }, () => {
        const color = colors[Math.floor(Math.random() * colors.length)];
        const maxAlpha = Math.random() * 0.45 + 0.15;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 2.2 + 0.8,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          alpha: Math.random() * maxAlpha,
          maxAlpha,
          color,
        };
      });
    }

    initParticles();

    const handleResize = () => {
      initParticles();
    };

    window.addEventListener("resize", handleResize);

    let mouseX = width / 2;
    let mouseY = height / 2;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener("mousemove", handleMouseMove);

    let rafId: number;

    function render() {
      ctx!.clearRect(0, 0, width, height);

      // Draw faint connecting lines between close particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            const lineAlpha = (1 - dist / 110) * 0.12;
            ctx!.beginPath();
            ctx!.moveTo(particles[i].x, particles[i].y);
            ctx!.lineTo(particles[j].x, particles[j].y);
            ctx!.strokeStyle = `rgba(124, 58, 237, ${lineAlpha})`;
            ctx!.lineWidth = 0.6;
            ctx!.stroke();
          }
        }
      }

      // Update & render particles
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around bounds
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Subtle mouse pull
        const mdx = mouseX - p.x;
        const mdy = mouseY - p.y;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mdist < 140) {
          p.x += (mdx / mdist) * 0.2;
          p.y += (mdy / mdist) * 0.2;
        }

        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx!.fillStyle = p.color;
        ctx!.globalAlpha = p.maxAlpha;
        ctx!.shadowBlur = 8;
        ctx!.shadowColor = p.color;
        ctx!.fill();
        ctx!.shadowBlur = 0;
        ctx!.globalAlpha = 1;
      }

      rafId = requestAnimationFrame(render);
    }

    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Dynamic ambient color glowing orbs */}
      <div
        className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full opacity-20 blur-[130px] animate-pulse"
        style={{
          background: "radial-gradient(circle, var(--primary) 0%, var(--secondary) 100%)",
          animationDuration: "8s",
        }}
      />
      <div
        className="absolute top-1/3 -right-40 h-[550px] w-[550px] rounded-full opacity-15 blur-[140px] animate-pulse"
        style={{
          background: "radial-gradient(circle, var(--accent) 0%, var(--primary) 100%)",
          animationDuration: "12s",
        }}
      />
      <div
        className="absolute bottom-10 left-1/4 h-[480px] w-[480px] rounded-full opacity-15 blur-[120px] animate-pulse"
        style={{
          background: "radial-gradient(circle, var(--rose-bright) 0%, var(--primary) 100%)",
          animationDuration: "10s",
        }}
      />

      {/* Particle Canvas */}
      <canvas ref={canvasRef} className="h-full w-full opacity-60" />
    </div>
  );
}
