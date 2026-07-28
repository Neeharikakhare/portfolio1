"use client";

import { motion } from "framer-motion";

const orbitSkills = [
  { label: "React",      angle: 0,    color: "#61dafb", delay: 0 },
  { label: "Node.js",    angle: 45,   color: "#68a063", delay: 0.1 },
  { label: "Python",     angle: 90,   color: "#ffd43b", delay: 0.2 },
  { label: "MongoDB",    angle: 135,  color: "#47a248", delay: 0.3 },
  { label: "Gemini AI",  angle: 180,  color: "#a78bfa", delay: 0.4 },
  { label: "Express",    angle: 225,  color: "#f8fafc", delay: 0.5 },
  { label: "PostgreSQL", angle: 270,  color: "#336791", delay: 0.6 },
  { label: "Figma",      angle: 315,  color: "#f24e1e", delay: 0.7 },
];

const ORBIT_R = 188; // px from center

function OrbitalBadge({
  label, angle, color, delay,
}: {
  label: string; angle: number; color: string; delay: number;
}) {
  const rad = (angle * Math.PI) / 180;
  const x = Math.cos(rad) * ORBIT_R;
  const y = Math.sin(rad) * ORBIT_R;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.8 + delay, duration: 0.5, type: "spring", stiffness: 200 }}
      style={{ position: "absolute", left: "50%", top: "50%", x: `calc(${x}px - 50%)`, y: `calc(${y}px - 50%)` }}
    >
      <motion.div
        animate={{ scale: [1, 1.12, 1], boxShadow: [`0 0 0px ${color}`, `0 0 14px ${color}88`, `0 0 0px ${color}`] }}
        transition={{ duration: 2.4 + delay * 0.3, repeat: Infinity, ease: "easeInOut", delay }}
        className="flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 backdrop-blur-md"
        style={{
          borderColor: `${color}55`,
          background: `color-mix(in srgb, ${color} 12%, rgba(13,19,48,0.85))`,
          whiteSpace: "nowrap",
        }}
      >
        <span
          className="h-1.5 w-1.5 rounded-full shrink-0"
          style={{ background: color, boxShadow: `0 0 6px ${color}` }}
        />
        <span className="font-mono text-[10px] font-semibold" style={{ color }}>
          {label}
        </span>
      </motion.div>
    </motion.div>
  );
}

export function HeroPhoto() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.4, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
      className="relative mx-auto hidden lg:flex items-center justify-center"
      style={{ width: 420, height: 420 }}
    >
      {/* ── Deep background glow ── */}
      <div
        className="absolute rounded-full blur-3xl opacity-40"
        style={{
          width: 360, height: 360,
          background: "radial-gradient(circle, var(--primary) 0%, var(--secondary) 45%, var(--accent) 80%, transparent 100%)",
        }}
      />

      {/* ── Outer slow-rotating dashed ring ── */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        className="absolute rounded-full border-dashed border-[var(--surface-border)]"
        style={{ width: 390, height: 390, borderWidth: 1 }}
      />

      {/* ── Middle counter-rotating solid ring ── */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="absolute rounded-full"
        style={{
          width: 330, height: 330,
          border: "1.5px solid transparent",
          backgroundImage:
            "linear-gradient(var(--bg), var(--bg)), conic-gradient(var(--primary), var(--accent), var(--secondary), var(--primary))",
          backgroundOrigin: "border-box",
          backgroundClip: "padding-box, border-box",
        }}
      />

      {/* ── Orbital skill badges ── */}
      {orbitSkills.map((s) => (
        <OrbitalBadge key={s.label} {...s} />
      ))}

      {/* ── Photo frame ── */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10"
      >
        {/* Gradient border */}
        <div
          className="rounded-[2rem] p-[3px]"
          style={{
            background: "linear-gradient(135deg, var(--primary) 0%, var(--accent) 50%, var(--secondary) 100%)",
            boxShadow: "0 0 48px -8px var(--primary), 0 0 80px -20px var(--accent)",
          }}
        >
          <div
            className="relative overflow-hidden bg-[var(--bg)]"
            style={{ width: 200, height: 240, borderRadius: "calc(2rem - 3px)" }}
          >
            {/* Photo */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/neeharika.jpg"
              alt="Neeharika Khare"
              className="h-full w-full object-cover object-top"
            />

            {/* Shimmer overlay */}
            <motion.div
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 3, repeat: Infinity, repeatDelay: 4, ease: "easeInOut" }}
              className="absolute inset-0 -skew-x-12 pointer-events-none"
              style={{
                background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.12) 50%, transparent 100%)",
                width: "60%",
              }}
            />

            {/* Bottom gradient fade */}
            <div
              className="absolute bottom-0 left-0 right-0 h-16"
              style={{ background: "linear-gradient(to top, var(--bg) 0%, transparent 100%)" }}
            />
          </div>
        </div>

        {/* ── Floating stat: B.Tech ── */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="glass absolute -bottom-5 -left-14 rounded-2xl px-4 py-2.5"
          style={{ boxShadow: "0 0 20px -4px var(--primary)" }}
        >
          <p className="text-lg font-bold gradient-text leading-none">B.Tech</p>
          <p className="text-[10px] text-[var(--text-muted)] mt-0.5">CSE · 2027</p>
        </motion.div>

        {/* ── Floating stat: Open to work ── */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="glass absolute -right-12 top-4 rounded-2xl px-3 py-2"
          style={{ boxShadow: "0 0 20px -4px var(--accent)" }}
        >
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
            </span>
            <p className="text-[11px] font-semibold text-green-400 whitespace-nowrap">Open to work</p>
          </div>
        </motion.div>

        {/* ── Floating stat: Projects ── */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut", delay: 1.4 }}
          className="glass absolute -right-14 bottom-10 rounded-2xl px-3 py-2.5 text-center"
          style={{ boxShadow: "0 0 20px -4px var(--secondary)" }}
        >
          <p className="text-lg font-bold gradient-text leading-none">8+</p>
          <p className="text-[10px] text-[var(--text-muted)]">Projects</p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
