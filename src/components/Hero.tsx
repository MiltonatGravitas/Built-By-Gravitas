"use client";

import {
  motion,
  useMotionTemplate,
  useScroll,
  useTime,
  useTransform,
} from "motion/react";
import { useRef } from "react";

const WORD = "GRAVITAS";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  // No pinning: the hero is exactly one screen tall, so the next section
  // arrives at 1:1 scroll speed. The wordmark shrinks, rises, and fades
  // out during that single screen of scrolling — fully gone by ~60% so
  // the drifting light can never re-illuminate a "faded" word.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Every input range spans the full [0, 1] progress: values past a
  // range's end don't reliably hold their clamp on these scroll-linked
  // styles (the wordmark visibly "relights" after fading out).
  const wordScale = useTransform(scrollYProgress, [0, 0.9, 1], [1, 0.45, 0.45]);
  const wordY = useTransform(
    scrollYProgress,
    [0, 0.9, 1],
    ["0vh", "-12vh", "-12vh"],
  );
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6, 1], [1, 0, 0]);
  // Chained off wordScale so the sub-content fades exactly as the
  // wordmark starts shrinking.
  const subOpacity = useTransform(wordScale, [1, 0.85], [1, 0]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.55, 1], [1, 0, 0]);

  // Floating light sources — slow Lissajous drift around the hero.
  const time = useTime();
  const gx = useTransform(time, (t) => 50 + 36 * Math.sin(t / 9000));
  const gy = useTransform(time, (t) => 42 + 24 * Math.sin(t / 13000 + 1.3));
  const g2x = useTransform(time, (t) => 50 + 40 * Math.cos(t / 16000 + 0.6));
  const g2y = useTransform(time, (t) => 56 + 26 * Math.cos(t / 11000 + 2.1));

  const glow1Left = useMotionTemplate`${gx}%`;
  const glow1Top = useMotionTemplate`${gy}%`;
  const glow2Left = useMotionTemplate`${g2x}%`;
  const glow2Top = useMotionTemplate`${g2y}%`;

  // Map the primary glow's hero-space position into wordmark-space so the
  // letters nearest the light pick up the heat. The h1 spans roughly the
  // middle 76% of the hero horizontally and sits near its vertical center.
  const lx = useTransform(gx, (v) => (v - 12) * (100 / 76));
  const ly = useTransform(gy, (v) => (v - 30) * (100 / 30));
  const textGradient = useMotionTemplate`radial-gradient(90% 160% at ${lx}% ${ly}%, #fff8f0 0%, #ffc59e 28%, #ff8c42 52%, rgba(255,106,26,0.45) 74%, rgba(255,255,255,0.16) 100%)`;

  return (
    <section
      ref={ref}
      id="top"
      className="relative isolate h-[100svh] flex flex-col items-center justify-center overflow-hidden grain"
    >
      {/* Floating glows */}
      <motion.div
        style={{ opacity: glowOpacity }}
        aria-hidden
        className="pointer-events-none absolute inset-0"
      >
        <motion.div
          className="absolute h-[75vmin] w-[75vmin] rounded-full -translate-x-1/2 -translate-y-1/2"
          style={{
            left: glow1Left,
            top: glow1Top,
            background:
              "radial-gradient(circle, rgba(255,106,26,0.45) 0%, rgba(255,106,26,0.16) 35%, rgba(255,106,26,0.04) 60%, transparent 72%)",
            filter: "blur(24px)",
          }}
        />
        <motion.div
          className="absolute h-[45vmin] w-[45vmin] rounded-full -translate-x-1/2 -translate-y-1/2"
          style={{
            left: glow2Left,
            top: glow2Top,
            background:
              "radial-gradient(circle, rgba(255,140,66,0.4) 0%, rgba(255,140,66,0.1) 50%, transparent 70%)",
            filter: "blur(44px)",
          }}
        />
      </motion.div>

      <div className="absolute inset-0 dot-grid opacity-40 [mask-image:radial-gradient(circle_at_center,black,transparent_70%)]" />

      <motion.div
        style={{ scale: wordScale, y: wordY, opacity: contentOpacity }}
        className="relative z-10 flex flex-col items-center text-center px-6"
      >
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="mb-5 text-xs uppercase tracking-[0.45em] text-muted"
        >
          Built By
        </motion.span>

        <motion.h1
          aria-label={WORD}
          className="font-wordmark font-normal tracking-[0.015em] text-[clamp(72px,21vw,250px)] leading-none whitespace-nowrap select-none"
          style={{
            backgroundImage: textGradient,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          {WORD.split("").map((char, i) => (
            <motion.span
              key={i}
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                delay: 0.2 + i * 0.05,
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block"
            >
              {char}
            </motion.span>
          ))}
        </motion.h1>

        <motion.div
          style={{ opacity: subOpacity }}
          className="flex flex-col items-center"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
            className="mt-8 max-w-xl text-base sm:text-lg text-muted"
          >
            Modern, mobile-optimized websites for local businesses — built to
            look premium and actually drive bookings, calls, and visits.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.7 }}
            className="mt-10 flex flex-col sm:flex-row gap-3"
          >
            <a
              href="#book"
              className="group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-full bg-accent px-7 text-sm font-semibold text-black transition-transform hover:scale-[1.02] active:scale-95"
            >
              <span
                aria-hidden
                className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />
              Get Started
            </a>
            <a
              href="#work"
              className="inline-flex h-12 items-center justify-center rounded-full border border-border-strong bg-white/[0.02] px-7 text-sm font-medium text-foreground hover:bg-white/[0.06] transition-colors"
            >
              See the work
            </a>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        style={{ opacity: subOpacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-muted"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 6, 0] }}
          transition={{
            opacity: { delay: 1.5, duration: 0.8 },
            y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
          }}
        >
          Scroll
        </motion.div>
      </motion.div>
    </section>
  );
}
