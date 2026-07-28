"use client";

import { motion } from "framer-motion";
import { FiArrowUp, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { profile } from "@/lib/data";

export function Footer() {
  return (
    <footer className="relative mx-auto max-w-6xl px-6 pb-10 pt-6">
      <div className="flex flex-col items-center gap-6 border-t border-[var(--surface-border)] py-8 sm:flex-row sm:justify-between">
        <p className="text-sm text-[var(--text-muted)]">
          © {new Date().getFullYear()} {profile.name}. Built with Next.js &amp; Framer Motion.
        </p>

        <div className="flex items-center gap-4">
          <a href={profile.github} target="_blank" aria-label="GitHub" className="text-[var(--text-muted)] hover:text-[var(--text)]">
            <FiGithub size={16} />
          </a>
          <a href={profile.linkedin} target="_blank" aria-label="LinkedIn" className="text-[var(--text-muted)] hover:text-[var(--text)]">
            <FiLinkedin size={16} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="text-[var(--text-muted)] hover:text-[var(--text)]">
            <FiMail size={16} />
          </a>

          <motion.a
            href="#top"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.92 }}
            aria-label="Back to top"
            className="glass ml-2 flex h-9 w-9 items-center justify-center rounded-full"
          >
            <FiArrowUp size={14} />
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
