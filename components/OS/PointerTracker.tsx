"use client";

import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export default function PointerTracker() {
  const [active, setActive] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (typeof window === "undefined" || prefersReducedMotion) return;

    // Disable global spotlight tracker on mobile touch devices (they don't have pointers)
    const isTouch = window.matchMedia("(hover: none)").matches;
    if (isTouch) return;

    setActive(true);

    const handlePointerMove = (e: PointerEvent) => {
      // Direct, low-overhead writes to document element styles
      document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [prefersReducedMotion]);

  if (!active) return null;

  return (
    /* Subtle radial glow background layer that follows coordinates */
    <div
      className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300 hidden lg:block"
      style={{
        background: `radial-gradient(400px circle at var(--mouse-x, -1000px) var(--mouse-y, -1000px), rgba(0, 245, 255, 0.015), transparent 80%)`,
      }}
    />
  );
}
