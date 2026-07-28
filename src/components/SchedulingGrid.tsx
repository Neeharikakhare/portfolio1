"use client";

import { useEffect, useRef } from "react";

// A quiet, deliberate signature: a grid of "timetable slots" that fill in
// sequence the way a greedy constraint-scheduling algorithm assigns slots —
// a direct nod to the Timetable Management System's auto-scheduler.
export function SchedulingGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const cols = 14;
    const rows = 8;
    let width = 0;
    let height = 0;
    let cell = 0;

    function resize() {
      const parent = canvas!.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      canvas!.width = width * devicePixelRatio;
      canvas!.height = height * devicePixelRatio;
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      ctx!.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
      cell = width / cols;
    }
    resize();
    window.addEventListener("resize", resize);

    // Each cell gets a random "assignment time" so slots fill in a scattered,
    // greedy-looking order rather than a boring left-to-right sweep.
    const order = Array.from({ length: cols * rows }, (_, i) => i).sort(
      () => Math.random() - 0.5
    );
    const assignedAt = new Map<number, number>();
    order.forEach((idx, i) => assignedAt.set(idx, i * 60));

    const cycleLength = cols * rows * 60 + 2600;
    const start = performance.now();
    let raf = 0;

    function draw(now: number) {
      const t = (now - start) % cycleLength;
      ctx!.clearRect(0, 0, width, height);

      const rootStyles = getComputedStyle(document.documentElement);
      const primary = rootStyles.getPropertyValue("--primary").trim();
      const accent = rootStyles.getPropertyValue("--accent").trim();
      const border = rootStyles.getPropertyValue("--surface-border").trim();

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const x = c * cell;
          const y = r * cell;
          const pad = cell * 0.12;

          ctx!.strokeStyle = border;
          ctx!.lineWidth = 1;
          ctx!.strokeRect(x + pad, y + pad, cell - pad * 2, cell - pad * 2);

          const at = assignedAt.get(idx)!;
          const age = t - at;
          if (age > 0 && age < 1400) {
            const p = age / 1400;
            const alpha = p < 0.15 ? p / 0.15 : Math.max(0, 1 - (p - 0.15) / 0.85);
            ctx!.fillStyle = c % 2 === 0 ? primary : accent;
            ctx!.globalAlpha = alpha * 0.35;
            ctx!.fillRect(x + pad, y + pad, cell - pad * 2, cell - pad * 2);
            ctx!.globalAlpha = 1;
          }
        }
      }

      raf = requestAnimationFrame(draw);
    }

    if (prefersReduced) {
      // Static single frame respecting reduced motion.
      draw(start);
    } else {
      raf = requestAnimationFrame(draw);
    }

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full opacity-70"
    />
  );
}
