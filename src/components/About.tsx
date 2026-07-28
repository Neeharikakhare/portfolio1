"use client";

import { motion } from "framer-motion";
import { profile, education, languages } from "@/lib/data";
import { Reveal, SectionHeading } from "./Reveal";

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="About" title="Who I am" />

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.1fr] items-start">
        <Reveal delay={0.1}>
          <div className="glass rounded-3xl p-8 relative overflow-hidden">
            <div
              className="absolute -left-10 -top-10 h-40 w-40 rounded-full opacity-15 blur-3xl"
              style={{ background: "var(--primary)" }}
            />

            <p className="text-lg leading-relaxed text-[var(--text)] font-normal">
              {profile.summary}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {languages.map((l, i) => (
                <motion.span
                  key={l.name}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 rounded-full border border-[var(--surface-border)] bg-black/20 px-4 py-2 text-xs text-[var(--text-muted)]"
                >
                  <span className="h-2 w-2 rounded-full bg-[var(--accent)] animate-pulse" />
                  {l.name} <span className="text-[var(--text)] font-semibold">· {l.level}</span>
                </motion.span>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="relative pl-8">
          {/* Animated line background */}
          <div className="absolute left-[7px] top-2 h-[calc(100%-12px)] w-[2px] bg-gradient-to-b from-[var(--primary)] via-[var(--accent)] to-transparent" />

          {education.map((e, i) => (
            <Reveal key={e.degree} delay={0.15 + i * 0.12} className="relative mb-10 last:mb-0">
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.12, type: "spring", stiffness: 260, damping: 18 }}
                className="absolute -left-[35px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full"
                style={{
                  background: "linear-gradient(135deg, var(--primary), var(--accent))",
                  boxShadow: "0 0 12px var(--primary)",
                }}
              >
                <span className="h-2 w-2 rounded-full bg-white animate-ping opacity-75" />
              </motion.span>

              <motion.div
                whileHover={{ x: 6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="glass rounded-2xl p-6 transition-all"
              >
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                  {e.period}
                </p>
                <p className="mt-1 font-display text-lg font-bold text-[var(--text)]">{e.degree}</p>
                <p className="text-sm font-medium text-[var(--text-muted)]">{e.school}</p>
                {e.detail && (
                  <p className="mt-2 text-sm text-[var(--text-muted)] leading-relaxed">{e.detail}</p>
                )}
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
