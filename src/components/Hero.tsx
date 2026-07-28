"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiDownload, FiArrowRight } from "react-icons/fi";
import { profile } from "@/lib/data";
import { SchedulingGrid } from "./SchedulingGrid";
import { HeroPhoto } from "./HeroPhoto";

function useRotatingWord(words: string[], interval = 2400) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words, interval]);
  return words[index];
}

export function Hero() {
  const role = useRotatingWord(profile.roles);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24"
    >
      <SchedulingGrid />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, color-mix(in srgb, var(--primary) 22%, transparent), transparent 70%), linear-gradient(to bottom, transparent 60%, var(--bg) 100%)",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="mb-4 font-mono text-sm tracking-wide text-[var(--accent)]"
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
            className="font-display text-5xl leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            {profile.name}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="mt-5 h-10 overflow-hidden text-xl text-[var(--text-muted)] sm:text-2xl"
          >
            <motion.span
              key={role}
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -24, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="block font-medium"
            >
              {role}
            </motion.span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-6 max-w-xl text-[var(--text-muted)]"
          >
            Building end-to-end web applications with the MERN stack, and
            preparing to bring that builder&apos;s mindset to enterprise cloud
            development on SAP BTP.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.6 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="btn-magnetic group flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white shadow-[0_0_30px_-8px_var(--primary)] hover:scale-[1.03]"
              style={{
                background:
                  "linear-gradient(120deg, var(--primary), var(--secondary))",
              }}
            >
              View Projects
              <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              className="btn-magnetic flex items-center gap-2 rounded-full border border-[var(--surface-border)] px-6 py-3 text-sm font-medium hover:scale-[1.03]"
            >
              <FiDownload />
              Download Resume
            </a>
            <a
              href="#contact"
              className="btn-magnetic px-2 py-3 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text)]"
            >
              Contact Me
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="mt-10 flex items-center gap-4 text-[var(--text-muted)]"
          >
            <a href={profile.github} target="_blank" aria-label="GitHub" className="hover:text-[var(--text)]">
              <FiGithub size={20} />
            </a>
            <a href={profile.linkedin} target="_blank" aria-label="LinkedIn" className="hover:text-[var(--text)]">
              <FiLinkedin size={20} />
            </a>
          </motion.div>
        </div>

        <HeroPhoto />

      </div>
    </section>
  );
}
