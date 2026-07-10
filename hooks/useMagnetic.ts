import { useRef, useEffect } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

export function useMagnetic(strength = 4.5) {
  const ref = useRef<HTMLButtonElement & HTMLAnchorElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion) return;

    // Disable magnetic pull on touch screen devices
    const isTouch = window.matchMedia("(hover: none)").matches;
    if (isTouch) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      // Calculate pull vector (displacement limited to strength pixels)
      const pullX = (x / (rect.width / 2)) * strength;
      const pullY = (y / (rect.height / 2)) * strength;

      // Translate using GPU layer coordinates
      el.style.transform = `translate3d(${pullX}px, ${pullY}px, 0) scale(1.04)`;
    };

    const handleMouseLeave = () => {
      el.style.transform = "translate3d(0, 0, 0) scale(1)";
    };

    el.addEventListener("mousemove", handleMouseMove, { passive: true });
    el.addEventListener("mouseleave", handleMouseLeave, { passive: true });

    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [prefersReducedMotion, strength]);

  return ref;
}
