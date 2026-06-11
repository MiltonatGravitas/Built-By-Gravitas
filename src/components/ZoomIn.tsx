"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";

/**
 * Scroll-linked zoom-in entrance, matching the work deck: content rides
 * from 82% scale up to full size as it travels into the viewport, landing
 * at 100% when its top reaches 20% from the viewport top.
 */
export default function ZoomIn({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.2"],
  });
  // Input ranges span the full [0, 1] — values past a range's end don't
  // reliably hold their clamp on scroll-linked styles.
  const scale = useTransform(scrollYProgress, [0, 1], [0.82, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.4, 0.85, 1]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={{
          scale: reduceMotion ? 1 : scale,
          opacity: reduceMotion ? 1 : opacity,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
