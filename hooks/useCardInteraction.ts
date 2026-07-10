import { useRef, useEffect } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

export function useCardInteraction() {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion) return;

    // Skip advanced interaction handlers on touch devices
    const isTouch = window.matchMedia("(hover: none)").matches;
    if (isTouch) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Update CSS local coordinates variables
      el.style.setProperty("--local-x", `${x}px`);
      el.style.setProperty("--local-y", `${y}px`);

      // 3D Tilt calculation (max 3 degrees)
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = -((e.clientY - rect.top - centerY) / centerY) * 3;
      const rotateY = ((e.clientX - rect.left - centerX) / centerX) * 3;

      // Elevate and rotate using GPU composited layers
      el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    };

    const handleMouseLeave = () => {
      // Revert styles cleanly
      el.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
      el.style.setProperty("--local-x", "-1000px");
      el.style.setProperty("--local-y", "-1000px");
    };

    el.addEventListener("mousemove", handleMouseMove, { passive: true });
    el.addEventListener("mouseleave", handleMouseLeave, { passive: true });

    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [prefersReducedMotion]);

  return ref;
}
