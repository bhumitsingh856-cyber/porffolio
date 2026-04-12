"use client";

import { useScroll, useTransform, useReducedMotion } from "framer-motion";

/**
 * Scroll-linked Y offsets for background layers (parallax).
 * @param {React.RefObject<HTMLElement | null>} ref - Section root
 * @param {{ amplitude?: number }} [opts]
 */
export function useSectionParallax(ref, opts = {}) {
  const reduce = useReducedMotion();
  const amplitude = opts.amplitude ?? 42;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: opts.offset ?? ["start end", "end start"],
  });

  const ySlow = useTransform(scrollYProgress, [0, 1], [amplitude, -amplitude]);
  const yFast = useTransform(
    scrollYProgress,
    [0, 1],
    [amplitude * 1.35, -amplitude * 1.35]
  );
  const yMicro = useTransform(
    scrollYProgress,
    [0, 1],
    [amplitude * 0.35, -amplitude * 0.35]
  );

  if (reduce) {
    return { scrollYProgress, ySlow: 0, yFast: 0, yMicro: 0 };
  }
  return { scrollYProgress, ySlow, yFast, yMicro };
}

