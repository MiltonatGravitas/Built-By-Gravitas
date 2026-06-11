"use client";

import {
  easeInOut,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import SectionHeader from "./SectionHeader";
import GlassCard from "./GlassCard";

const STEPS = [
  {
    number: "01",
    title: "Discovery & Proposal",
    body: "A free 15–30 minute call to understand your business and the goal. You get a written quote with scope, price, and timeline — no moving targets.",
  },
  {
    number: "02",
    title: "Build",
    body: "A 50% deposit kicks things off, and an onboarding questionnaire gathers everything I need. First draft lands in 1–2 weeks depending on tier.",
  },
  {
    number: "03",
    title: "Revisions & Launch",
    body: "We refine within your tier's revision rounds. On final approval the balance is due, and your site goes live.",
  },
  {
    number: "04",
    title: "Ongoing",
    body: "Your first month of the Hands-Off Plan is free. After that: continue, upgrade to Growth, or take full ownership with a training walkthrough and PDF cheat sheet.",
  },
];

// Wheel geometry: cards sit on the top arc of a circle whose center is
// below the stage. Step i starts at +i*SPACING° (to the right of top);
// scroll rotates the wheel counterclockwise so the focused card exits
// left while the next one rises in from the right.
const SPACING_DEG = 44;
// Rotation starts the moment the section pins (no intro hold — the gap
// before the spin bothered Milton). Each arriving card LOCKS at the top
// slot for a beat (~7% of the pin) before rotating on; travel segments
// ease in/out so cards settle into the lock instead of stopping dead.
// The last step holds from 88% until release. Full-range input arrays
// so values hold their clamp at both ends.
const ROTATION_KEYFRAMES = {
  progress: [0, 0.25, 0.32, 0.57, 0.64, 0.88, 1],
  rotation: [0, 1, 1, 2, 2, 3, 3].map((stop) => -stop * SPACING_DEG),
  ease: [easeInOut, easeInOut, easeInOut, easeInOut, easeInOut, easeInOut],
};

const rad = (deg: number) => (deg * Math.PI) / 180;

export default function Process() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const radius = useMotionValue(380);

  // "start 64px": progress begins when the section's top edge (the
  // black→gray line) meets the BOTTOM of the fixed 64px header — that's
  // the moment the line visibly "hits the header" — not when it reaches
  // viewport y=0 hidden behind the header bar.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 64px", "end end"],
  });
  const rotation = useTransform(
    scrollYProgress,
    ROTATION_KEYFRAMES.progress,
    ROTATION_KEYFRAMES.rotation,
    { ease: ROTATION_KEYFRAMES.ease },
  );

  useEffect(() => {
    const measure = () =>
      radius.set(Math.max(240, Math.min(420, window.innerWidth * 0.34)));
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [radius]);

  if (reduceMotion) {
    return (
      <section id="process" className="relative bg-surface py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader
            eyebrow="How It Works"
            title="The Process"
            subtitle="Four steps from kickoff to keys-in-hand."
          />
          <div className="grid gap-5 sm:grid-cols-2">
            {STEPS.map((step) => (
              <GlassCard key={step.number} innerClassName="p-6">
                <StepContent step={step} />
              </GlassCard>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={ref}
      id="process"
      className="relative bg-surface"
      style={{ height: "320vh" }}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden flex flex-col pt-20 pb-6">
        <div className="mx-auto max-w-6xl px-6 shrink-0 [&>div]:mb-4">
          <SectionHeader
            eyebrow="How It Works"
            title="The Process"
            subtitle="Four steps from kickoff to keys-in-hand."
          />
        </div>

        {/* The wheel */}
        <div className="relative flex-1 min-h-[400px]">
          {/* Wheel track — lit orange at the top slot, fading down the
              sides like the cards do */}
          <motion.svg
            aria-hidden
            className="absolute left-1/2"
            style={{
              top: 150,
              width: useTransform(radius, (r) => r * 2),
              height: useTransform(radius, (r) => r * 2),
              x: "-50%",
            }}
            viewBox="0 0 100 100"
          >
            <defs>
              <linearGradient id="wheel-track" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.9" />
                <stop
                  offset="40%"
                  stopColor="var(--accent)"
                  stopOpacity="0.18"
                />
                <stop offset="68%" stopColor="var(--accent)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <circle
              cx="50"
              cy="50"
              r="49.5"
              fill="none"
              stroke="url(#wheel-track)"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
              style={{ filter: "drop-shadow(0 0 6px var(--accent-glow))" }}
            />
          </motion.svg>

          {STEPS.map((step, i) => (
            <WheelCard
              key={step.number}
              step={step}
              baseAngle={i * SPACING_DEG}
              rotation={rotation}
              radius={radius}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function WheelCard({
  step,
  baseAngle,
  rotation,
  radius,
}: {
  step: (typeof STEPS)[number];
  baseAngle: number;
  rotation: MotionValue<number>;
  radius: MotionValue<number>;
}) {
  const angle = useTransform(rotation, (r) => baseAngle + r);

  // The card "lights up" (GlassCard's hover treatment) as it settles
  // into the top slot — the glow marks the focused step, no mouse needed.
  const [lit, setLit] = useState(baseAngle === 0);
  useMotionValueEvent(angle, "change", (a) => {
    const next = Math.abs(a) < 10;
    if (next !== lit) setLit(next);
  });

  const x = useTransform([angle, radius], ([a, r]: number[]) =>
    Math.sin(rad(a)) * r,
  );
  const y = useTransform(
    [angle, radius],
    ([a, r]: number[]) => r - Math.cos(rad(a)) * r,
  );
  // Cards tilt along the wheel as they travel, landing upright on top.
  const tilt = useTransform(angle, (a) => a * 0.5);

  // Angular proximity to the top slot drives focus: enlarge as a card
  // arrives at 12 o'clock, shrink as it departs. Scroll-linked, so it
  // scrubs identically in both directions.
  const proximity = useTransform(angle, (a) =>
    Math.max(0, 1 - Math.abs(a) / SPACING_DEG),
  );
  const scale = useTransform(proximity, [0, 1], [0.84, 1.18]);
  const opacity = useTransform(proximity, [0, 1], [0.35, 1]);
  const zIndex = useTransform(proximity, (t) => Math.round(t * 10));

  return (
    <motion.div
      className="absolute left-1/2 top-[150px]"
      style={{ x, y, zIndex }}
    >
      <motion.div
        style={{ rotate: tilt, scale, opacity }}
        className="-translate-x-1/2 -translate-y-1/2"
      >
        {/* Hover is just a playful wiggle — the real "hover" look is the
            lit state, which the scroll lock applies automatically */}
        <motion.div
          whileHover={{ rotate: [0, -1.5, 1.5, -0.8, 0.8, 0] }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="w-[min(76vw,310px)]"
        >
          <GlassCard lit={lit} innerClassName="p-6">
            {/* Solid backing fades in with focus so the track line never
                shows through the top card — it may show through the
                glassy cards in the background, but not this one. Inset
                1px to keep the accent border ring visible. */}
            <motion.div
              aria-hidden
              style={{ opacity: proximity }}
              className="absolute inset-px rounded-[15px] bg-surface-2"
            />
            <div className="relative">
              <StepContent step={step} />
            </div>
          </GlassCard>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function StepContent({ step }: { step: (typeof STEPS)[number] }) {
  return (
    <>
      <div className="flex items-center gap-3 mb-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-black font-display font-bold text-xs">
          {step.number}
        </span>
        <h3 className="text-lg font-semibold tracking-tight">{step.title}</h3>
      </div>
      <p className="text-muted text-sm leading-relaxed">{step.body}</p>
    </>
  );
}
