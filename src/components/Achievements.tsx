"use client";

import { motion } from "framer-motion";
import { FiAward, FiCode, FiUsers, FiZap } from "react-icons/fi";
import { achievements, hackathons } from "@/lib/data";
import { Reveal, SectionHeading } from "./Reveal";

const icons = [FiAward, FiCode, FiUsers, FiZap];

export function Achievements() {
  return (
    <section id="achievements" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="Achievements" title="Milestones along the way" />

      {/* Timeline */}
      <div className="relative mt-14">
        <div className="absolute left-5 top-2 h-[calc(100%-16px)] w-px bg-[var(--surface-border)] sm:left-1/2 sm:-translate-x-1/2" />

        <div className="space-y-10">
          {achievements.map((a, i) => {
            const Icon = icons[i % icons.length];
            const alignRight = i % 2 === 1;
            return (
              <Reveal
                key={a.title}
                delay={i * 0.1}
                className={`relative flex flex-col gap-3 sm:flex-row sm:items-center ${
                  alignRight ? "sm:flex-row-reverse" : ""
                }`}
              >
                <div className="flex w-full sm:w-1/2" />
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 + i * 0.1 }}
                  className="absolute left-5 top-0 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full sm:left-1/2"
                  style={{
                    background: "linear-gradient(135deg, var(--primary), var(--accent))",
                    boxShadow: "0 0 0 6px color-mix(in srgb, var(--primary) 18%, transparent)",
                  }}
                >
                  <Icon className="text-white" size={16} />
                </motion.span>

                <div
                  className={`glass ml-14 w-full rounded-2xl p-6 sm:ml-0 sm:w-[calc(50%-2.5rem)] ${
                    alignRight ? "sm:mr-10" : "sm:ml-10"
                  }`}
                >
                  <p className="font-display text-lg">{a.title}</p>
                  <p className="mt-1.5 text-sm text-[var(--text-muted)]">{a.detail}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Hackathons */}
      <div className="mt-20">
        <Reveal>
          <div className="mb-8 flex items-center gap-3">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-full text-lg"
              style={{ background: "linear-gradient(135deg, var(--amber), var(--amber-bright))" }}
            >
              ⚔️
            </span>
            <p className="font-display text-2xl">Hackathons</p>
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-3">
          {hackathons.map((h, i) => (
            <Reveal key={h.name} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="glass flex h-full flex-col rounded-2xl p-6"
              >
                {/* Icon + badge */}
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-3xl">{h.icon}</span>
                  <span
                    className="rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white"
                    style={{ background: "linear-gradient(90deg, var(--primary), var(--secondary))" }}
                  >
                    {h.result}
                  </span>
                </div>

                <p className="font-display text-lg leading-snug">{h.name}</p>
                <p className="mt-2 flex-1 text-sm text-[var(--text-muted)]">{h.description}</p>

                {/* Decorative bottom accent */}
                <div
                  className="mt-5 h-0.5 w-12 rounded-full"
                  style={{ background: "linear-gradient(90deg, var(--primary), var(--accent))" }}
                />
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
