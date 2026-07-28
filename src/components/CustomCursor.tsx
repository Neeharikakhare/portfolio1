"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (target) {
        const isInteractive =
          target.tagName === "BUTTON" ||
          target.tagName === "A" ||
          target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.closest("button") ||
          target.closest("a") ||
          target.classList.contains("glass") ||
          target.getAttribute("role") === "button";
        setIsHovered(!!isInteractive);
      }
    };

    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Outer trailing magnetic aura ring */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[60] rounded-full mix-blend-screen"
        animate={{
          x: mousePosition.x - (isHovered ? 36 : 24),
          y: mousePosition.y - (isHovered ? 36 : 24),
          width: isHovered ? 72 : 48,
          height: isHovered ? 72 : 48,
          border: isHovered
            ? "1.5px solid var(--accent)"
            : "1px solid color-mix(in srgb, var(--primary) 40%, transparent)",
          backgroundColor: isHovered
            ? "color-mix(in srgb, var(--accent) 15%, transparent)"
            : "transparent",
        }}
        transition={{ type: "spring", stiffness: 250, damping: 22, mass: 0.5 }}
      />

      {/* Center sharp dot */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[60] rounded-full"
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
          scale: isHovered ? 1.5 : 1,
        }}
        transition={{ type: "spring", stiffness: 600, damping: 30 }}
        style={{
          width: 8,
          height: 8,
          background: isHovered ? "var(--accent)" : "var(--primary)",
          boxShadow: isHovered ? "0 0 12px var(--accent)" : "0 0 8px var(--primary)",
        }}
      />
    </>
  );
}
