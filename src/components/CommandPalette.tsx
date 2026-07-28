"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "@/lib/data";

const commands = [
  { label: "Go to About", action: () => scrollTo("about") },
  { label: "Go to Skills", action: () => scrollTo("skills") },
  { label: "Go to Projects", action: () => scrollTo("projects") },
  { label: "Go to Certifications", action: () => scrollTo("certifications") },
  { label: "Go to Contact", action: () => scrollTo("contact") },
  {
    label: "Open GitHub",
    action: () => window.open(profile.github, "_blank"),
  },
  {
    label: "Open LinkedIn",
    action: () => window.open(profile.linkedin, "_blank"),
  },
  {
    label: "Download Resume",
    action: () => window.open("/resume.pdf", "_blank"),
  },
];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const filtered = commands.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 pt-[15vh]"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="glass w-full max-w-lg overflow-hidden rounded-2xl"
          >
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type a command…"
              className="w-full bg-transparent px-5 py-4 text-sm outline-none placeholder:text-[var(--text-muted)]"
            />
            <div className="max-h-72 overflow-y-auto border-t border-[var(--surface-border)]">
              {filtered.length === 0 && (
                <p className="px-5 py-4 text-sm text-[var(--text-muted)]">
                  No matching commands.
                </p>
              )}
              {filtered.map((c) => (
                <button
                  key={c.label}
                  onClick={() => {
                    c.action();
                    onClose();
                  }}
                  className="block w-full px-5 py-3 text-left text-sm transition-colors hover:bg-[var(--surface-border)]"
                >
                  {c.label}
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
