"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiSun, FiMoon, FiCommand, FiCode } from "react-icons/fi";
import { useTheme } from "./ThemeProvider";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#certifications", label: "Certifications" },
  { href: "#achievements", label: "Achievements" },
  { href: "#contact", label: "Contact" },
];

export function Nav({ onOpenPalette }: { onOpenPalette: () => void }) {
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);

      const sectionElements = links.map((l) => document.querySelector(l.href));
      const scrollPos = window.scrollY + 200;

      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const el = sectionElements[i] as HTMLElement | null;
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(links[i].href);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      className={`fixed left-0 right-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[rgba(5,8,22,0.75)] backdrop-blur-xl border-b border-[var(--surface-border)] shadow-lg py-3.5"
          : "py-5"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6">
        <a href="#top" className="group flex items-center gap-2 font-display text-xl font-bold tracking-tight">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg text-white shadow-md transition-transform group-hover:scale-110"
            style={{ background: "linear-gradient(135deg, var(--primary), var(--accent))" }}
          >
            <FiCode size={16} />
          </span>
          <span>
            N<span className="gradient-text">K</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1 rounded-full border border-[var(--surface-border)] bg-[rgba(13,19,48,0.4)] p-1.5 backdrop-blur-md">
          {links.map((l) => {
            const isActive = activeSection === l.href;
            return (
              <a
                key={l.href}
                href={l.href}
                className="relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors hover:text-white"
                style={{ color: isActive ? "#ffffff" : "var(--text-muted)" }}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavTab"
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: "linear-gradient(120deg, var(--primary), var(--secondary))",
                      boxShadow: "0 0 12px -2px var(--primary)",
                    }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{l.label}</span>
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={onOpenPalette}
            suppressHydrationWarning
            className="hidden items-center gap-2 rounded-full border border-[var(--surface-border)] bg-black/20 px-3.5 py-1.5 text-xs text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text)] md:flex"
            aria-label="Open command palette"
          >
            <FiCommand size={13} />
            <span className="font-mono text-[10px]">Ctrl+K</span>
          </button>

          <button
            onClick={toggle}
            suppressHydrationWarning
            className="btn-magnetic rounded-full border border-[var(--surface-border)] bg-black/20 p-2.5 text-[var(--text-muted)] transition-all hover:scale-110 hover:border-[var(--accent)] hover:text-[var(--text)]"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <FiSun size={16} className="text-amber-400" /> : <FiMoon size={16} className="text-indigo-400" />}
          </button>
        </div>
      </nav>
    </motion.header>
  );
}
