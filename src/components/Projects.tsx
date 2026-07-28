"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiGithub, FiX, FiArrowUpRight, FiLayers } from "react-icons/fi";
import { projects, type Project } from "@/lib/data";
import { Reveal, SectionHeading } from "./Reveal";

const themeStyles: Record<Project["theme"], { grad: string; ring: string; glow: string }> = {
  forest: {
    grad: "linear-gradient(135deg, var(--forest), var(--forest-bright) 55%, var(--sky))",
    ring: "var(--forest-bright)",
    glow: "rgba(45, 106, 79, 0.4)",
  },
  violet: {
    grad: "linear-gradient(135deg, var(--primary), var(--secondary))",
    ring: "var(--primary)",
    glow: "rgba(124, 58, 237, 0.4)",
  },
  cyan: {
    grad: "linear-gradient(135deg, var(--secondary), var(--accent))",
    ring: "var(--accent)",
    glow: "rgba(6, 182, 212, 0.4)",
  },
  amber: {
    grad: "linear-gradient(135deg, var(--amber), var(--amber-bright) 60%, var(--ochre))",
    ring: "var(--amber-bright)",
    glow: "rgba(217, 119, 6, 0.4)",
  },
  rose: {
    grad: "linear-gradient(135deg, var(--rose), var(--rose-bright) 60%, var(--primary))",
    ring: "var(--rose-bright)",
    glow: "rgba(225, 29, 72, 0.4)",
  },
  teal: {
    grad: "linear-gradient(135deg, var(--teal), var(--teal-bright) 60%, var(--accent))",
    ring: "var(--teal-bright)",
    glow: "rgba(15, 118, 110, 0.4)",
  },
};

const categories = ["All", "Full-Stack", "AI & ML", "Python / Data"];

export function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  const [filter, setFilter] = useState("All");

  const filteredProjects = projects.filter((p) => {
    if (filter === "All") return true;
    if (filter === "Full-Stack") return p.stack.some((s) => ["React.js", "Node.js", "MongoDB", "PostgreSQL"].includes(s));
    if (filter === "AI & ML") return p.stack.some((s) => ["Google Gemini AI", "Machine Learning", "NLP"].includes(s));
    if (filter === "Python / Data") return p.stack.some((s) => ["Python", "Scikit-learn", "Pandas"].includes(s));
    return true;
  });

  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="Projects" title="Things I&apos;ve built" />

      {/* Category filter tabs with Framer Motion layoutId */}
      <Reveal delay={0.1}>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => {
            const isActive = filter === cat;
            return (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                suppressHydrationWarning
                className="relative rounded-full px-5 py-2 text-xs font-medium transition-colors"
                style={{
                  color: isActive ? "#ffffff" : "var(--text-muted)",
                }}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeCategory"
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: "linear-gradient(120deg, var(--primary), var(--secondary))",
                      boxShadow: "0 0 16px -2px var(--primary)",
                    }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((p, i) => {
            const style = themeStyles[p.theme];
            return (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <motion.button
                  onClick={() => setActive(p)}
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  suppressHydrationWarning
                  className="glass group relative flex h-full w-full flex-col overflow-hidden rounded-2xl text-left transition-all duration-300 hover:border-[color-mix(in_srgb,var(--accent)_50%,transparent)]"
                  style={{
                    boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
                  }}
                >
                  {/* Glowing header banner */}
                  <div
                    className="relative flex h-36 items-end p-5 overflow-hidden"
                    style={{ background: style.grad }}
                  >
                    {/* Background shine effect */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background: `radial-gradient(circle at 50% 0%, ${style.glow}, transparent 70%)`,
                      }}
                    />

                    <p className="font-display text-xl text-white drop-shadow-md relative z-10 group-hover:translate-x-1 transition-transform">
                      {p.name}
                    </p>

                    <div className="absolute right-4 top-4 rounded-full bg-black/20 p-2 text-white/80 backdrop-blur-sm group-hover:scale-110 transition-transform">
                      <FiLayers size={14} />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-sm text-[var(--text-muted)] line-clamp-2">{p.tagline}</p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.stack.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-[var(--surface-border)] bg-[rgba(255,255,255,0.03)] px-2.5 py-1 font-mono text-[10px] text-[var(--text-muted)] group-hover:border-[var(--accent)] group-hover:text-[var(--text)] transition-colors"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <span
                      className="mt-5 flex items-center gap-1.5 text-sm font-medium transition-all group-hover:gap-2"
                      style={{ color: style.ring }}
                    >
                      Case study
                      <FiArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                  </div>
                </motion.button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.94 }}
              transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[var(--surface-border)] shadow-2xl"
            >
              <div
                className="relative flex h-36 items-end justify-between p-6 overflow-hidden"
                style={{ background: themeStyles[active.theme].grad }}
              >
                <div className="relative z-10">
                  <span className="rounded-full bg-white/20 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-sm">
                    Project Showcase
                  </span>
                  <p className="mt-2 font-display text-2xl text-white drop-shadow">{active.name}</p>
                </div>
                <button
                  onClick={() => setActive(null)}
                  aria-label="Close"
                  className="relative z-10 rounded-full bg-black/20 p-2.5 text-white backdrop-blur-md hover:bg-black/40 transition-colors"
                >
                  <FiX size={18} />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-base text-[var(--text)] leading-relaxed">{active.tagline}</p>

                <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                  Key Features
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {active.features.map((f) => (
                    <span
                      key={f}
                      className="rounded-full border border-[var(--surface-border)] bg-[color-mix(in_srgb,var(--primary)_10%,transparent)] px-3 py-1 text-xs text-[var(--text)]"
                    >
                      ✓ {f}
                    </span>
                  ))}
                </div>

                <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                  Highlights & Achievements
                </p>
                <ul className="mt-3 space-y-2.5">
                  {active.bullets.map((b, idx) => (
                    <li key={idx} className="flex gap-3 text-sm text-[var(--text-muted)] leading-relaxed">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      {b}
                    </li>
                  ))}
                </ul>

                <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                  Tech Stack
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {active.stack.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-[var(--surface-border)] bg-black/20 px-3 py-1 font-mono text-xs text-[var(--text-muted)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {active.github && (
                  <a
                    href={active.github}
                    target="_blank"
                    className="btn-magnetic mt-8 inline-flex items-center gap-2 rounded-full border border-[var(--surface-border)] px-6 py-3 text-sm font-medium text-white transition-transform hover:scale-[1.03]"
                    style={{
                      background: "linear-gradient(120deg, var(--primary), var(--secondary))",
                      boxShadow: "0 0 20px -4px var(--primary)",
                    }}
                  >
                    <FiGithub size={16} /> View Repository on GitHub
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
