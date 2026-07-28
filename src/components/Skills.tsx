"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { skillGroups, softSkills } from "@/lib/data";
import { Reveal, SectionHeading } from "./Reveal";

function CounterNumber({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1200; // ms
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = value / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return <span ref={ref}>{count}%</span>;
}

export function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="Skills" title="What I work with" />

      {/* Technical Skills */}
      <div className="mt-12 grid gap-8 sm:grid-cols-2">
        {skillGroups.map((group, gi) => (
          <Reveal key={group.label} delay={gi * 0.08} className="glass rounded-2xl p-6 hover:border-[color-mix(in_srgb,var(--primary)_40%,transparent)] transition-all duration-300">
            <p className="font-display text-lg gradient-text font-bold">{group.label}</p>
            <div className="mt-5 space-y-4">
              {group.skills.map((s, i) => (
                <div key={s.name} className="group">
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="group-hover:text-[var(--text)] transition-colors">{s.name}</span>
                    <span className="font-mono text-xs text-[var(--accent)] font-semibold">
                      <CounterNumber value={s.level} />
                    </span>
                  </div>
                  <div className="relative h-2 w-full overflow-hidden rounded-full bg-[var(--surface-border)]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: 0.1 + i * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
                      className="relative h-full rounded-full"
                      style={{
                        background:
                          "linear-gradient(90deg, var(--primary), var(--accent), var(--secondary))",
                      }}
                    >
                      {/* Glowing tip indicator */}
                      <span className="absolute right-0 top-0 bottom-0 w-2 rounded-full bg-white shadow-[0_0_8px_#fff]" />
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        ))}
      </div>

      {/* Soft Skills */}
      <Reveal delay={0.15} className="mt-10">
        <div className="glass rounded-2xl p-6 sm:p-8 relative overflow-hidden">
          <div
            className="absolute -right-16 -bottom-16 h-48 w-48 rounded-full opacity-10 blur-3xl"
            style={{ background: "var(--accent)" }}
          />

          <p className="font-display text-lg gradient-text font-bold">Soft Skills & Professional Mindset</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {softSkills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05, ease: [0.2, 0.8, 0.2, 1] }}
                whileHover={{ scale: 1.08, y: -4, boxShadow: "0 0 16px color-mix(in srgb, var(--primary) 35%, transparent)" }}
                className="flex items-center gap-2.5 rounded-full border border-[var(--surface-border)] px-4 py-2.5 text-sm cursor-default transition-all"
                style={{
                  background: "color-mix(in srgb, var(--primary) 10%, rgba(13,19,48,0.6))",
                }}
              >
                <motion.span
                  animate={{ rotate: [0, 8, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
                  className="text-base leading-none"
                >
                  {skill.icon}
                </motion.span>
                <span className="font-medium text-[var(--text)]">{skill.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
