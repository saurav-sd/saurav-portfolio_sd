"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Site-wide ambient effects:
 * - drifting aurora gradient blobs behind the page
 * - film grain overlay
 * - a soft glow that follows the cursor (desktop only)
 * - spotlight coordinates for any element with the `spotlight` class
 * - a scroll progress bar
 */
export function BackgroundFX() {
  const glowRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let frame = 0;
    let x = 0;
    let y = 0;
    let target: HTMLElement | null = null;

    const update = () => {
      frame = 0;
      if (glowRef.current) glowRef.current.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`;
      if (target) {
        const rect = target.getBoundingClientRect();
        target.style.setProperty("--x", `${x - rect.left}px`);
        target.style.setProperty("--y", `${y - rect.top}px`);
      }
    };

    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      target = (event.target as Element | null)?.closest<HTMLElement>(".spotlight") ?? null;
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <div className="aurora" aria-hidden="true">
        <span className="aurora-blob a1" />
        <span className="aurora-blob a2" />
        <span className="aurora-blob a3" />
      </div>
      <div className="cursor-glow" ref={glowRef} aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
    </>
  );
}
