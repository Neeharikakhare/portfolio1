"use client";

import { motion } from "framer-motion";
import { FiAward } from "react-icons/fi";
import { certifications } from "@/lib/data";
import { Reveal, SectionHeading } from "./Reveal";

export function Certifications() {
  return (
    <section id="certifications" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="Certifications" title="Learning, verified" />

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c, i) => (
          <Reveal key={c.name} delay={i * 0.08}>
            <motion.div
              whileHover={{ y: -7, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 350, damping: 22 }}
              className="glass group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 transition-all hover:border-[color-mix(in_srgb,var(--accent)_50%,transparent)]"
            >
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40"
                style={{ background: "linear-gradient(135deg, var(--primary), var(--accent))" }}
              />

              <div>
                <motion.div
                  whileHover={{ rotate: 12, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="flex h-11 w-11 items-center justify-center rounded-xl shadow-lg"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--primary), var(--secondary))",
                    boxShadow: "0 0 16px -4px var(--primary)",
                  }}
                >
                  <FiAward className="text-white" size={20} />
                </motion.div>
                <p className="mt-5 font-display text-base font-bold leading-snug text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                  {c.name}
                </p>
                <p className="mt-1.5 font-mono text-xs font-semibold text-[var(--accent)]">{c.issuer}</p>
                {c.detail && (
                  <p className="mt-2.5 text-sm text-[var(--text-muted)] leading-relaxed">{c.detail}</p>
                )}
              </div>

              <div
                className="mt-6 h-0.5 w-full rounded-full opacity-30 group-hover:opacity-100 transition-opacity"
                style={{ background: "linear-gradient(90deg, var(--primary), var(--accent))" }}
              />
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
