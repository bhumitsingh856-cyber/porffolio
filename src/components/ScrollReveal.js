"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { forwardRef, useRef } from "react";

/**
 * A wrapper component that ties animations precisely to the user's scrollbar.
 * This creates a scrubbing effect where the animation naturally progresses
 * up or down depending on the exact scroll direction, giving a "premium" interactive feel.
 */
export const ScrollReveal = forwardRef(({ 
  children, 
  className = "", 
  animation = "fade-up", 
  offset = ["start 95%", "start 55%"],
  delayOffset = 0 
}, externalRef) => {
  const internalRef = useRef(null);
  const ref = externalRef || internalRef;
  
  const reduceMotion = useReducedMotion();
  
  // Tie the progress of the animation to the target element's position on the screen
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: offset,
  });

  // Calculate base opacity
  const opacity = useTransform(scrollYProgress, [0 + delayOffset, 1], [0, 1]);
  
  let dynamicStyles = { opacity };

  if (!reduceMotion) {
    if (animation === "fade-up") {
      const y = useTransform(scrollYProgress, [0 + delayOffset, 1], [80, 0]);
      dynamicStyles.y = y;
    } else if (animation === "scale-up") {
      const y = useTransform(scrollYProgress, [0 + delayOffset, 1], [50, 0]);
      const scale = useTransform(scrollYProgress, [0 + delayOffset, 1], [0.85, 1]);
      dynamicStyles.y = y;
      dynamicStyles.scale = scale;
    } else if (animation === "blur-in") {
      const y = useTransform(scrollYProgress, [0 + delayOffset, 1], [30, 0]);
      const filter = useTransform(scrollYProgress, [0 + delayOffset, 1], ["blur(12px)", "blur(0px)"]);
      dynamicStyles.y = y;
      dynamicStyles.filter = filter;
    } else if (animation === "perspective") {
      const y = useTransform(scrollYProgress, [0 + delayOffset, 1], [100, 0]);
      const rotateX = useTransform(scrollYProgress, [0 + delayOffset, 1], [45, 0]);
      const filter = useTransform(scrollYProgress, [0 + delayOffset, 1], ["blur(10px)", "blur(0px)"]);
      dynamicStyles.y = y;
      dynamicStyles.rotateX = rotateX;
      dynamicStyles.filter = filter;
      dynamicStyles.transformPerspective = 1000;
    }
  }

  return (
    <motion.div 
      ref={ref} 
      style={{ ...dynamicStyles, willChange: "opacity, transform, filter" }} 
      className={className}
    >
      {children}
    </motion.div>
  );
});
ScrollReveal.displayName = "ScrollReveal";
