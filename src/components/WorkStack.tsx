"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type PanInfo,
} from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, SquareArrowOutUpRight } from "lucide-react";
import SectionHeader from "./SectionHeader";

type Demo = {
  name: string;
  category: string;
  url: string;
  /** Live site — when set, clicking the front card opens it. */
  href?: string;
  /** Desktop screenshot under /public — falls back to the styled preview. */
  image?: string;
  /** Portrait screenshot for the mobile deck. Falls back to `image`. */
  imageMobile?: string;
  accent: string;
  Preview: React.ComponentType<{ vertical?: boolean }>;
};

const DEMOS: Demo[] = [
  {
    name: "Clarkson St. Barbers",
    category: "Barber Shop",
    url: "clarksonstbarbers.com",
    accent: "#d4915a",
    Preview: BarbersPreview,
  },
  {
    name: "Verde Coffee Co.",
    category: "Café",
    url: "verdecoffee.co",
    accent: "#7fb069",
    Preview: CoffeePreview,
  },
  {
    name: "Atlas Auto Detail",
    category: "Auto Services",
    url: "atlasautodetail.com",
    accent: "#4a90e2",
    Preview: AutoPreview,
  },
  {
    name: "Hudson & Co. Salon",
    category: "Salon",
    url: "hudsonandcosalon.com",
    accent: "#b388e0",
    Preview: BlankPreview,
  },
  {
    name: "Harvest Table Kitchen",
    category: "Restaurant",
    url: "harvesttablekitchen.com",
    accent: "#d96868",
    Preview: BlankPreview,
  },
];

// Fan geometry (ruixen card-stack defaults, tuned for 5 site cards)
const STEP_DEG = 10; // rotateZ per offset step
const SPACING_FACTOR = 0.42; // horizontal spread as a fraction of card width
const TILT_X_DEG = 11; // side cards lean back in 3D
const DEPTH_PX = 120; // side cards recede on the z-axis per step
const ACTIVE_LIFT_PX = 24;
const ACTIVE_SCALE = 1.06;
const INACTIVE_SCALE = 0.9;
const CYCLE_MS = 4500;
const SPRING = { type: "spring" as const, stiffness: 280, damping: 28 };

function wrapIndex(n: number, len: number) {
  return ((n % len) + len) % len;
}

// Shortest signed distance from active to i around the loop.
function signedOffset(i: number, active: number, len: number) {
  const raw = i - active;
  const alt = raw > 0 ? raw - len : raw + len;
  return Math.abs(alt) < Math.abs(raw) ? alt : raw;
}

export default function WorkStack() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [cardWidth, setCardWidth] = useState(480);
  const [vertical, setVertical] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const dragged = useRef(false);

  // Zoom-in entrance: the mirror of the hero's zoom-out exit. Progress
  // runs from "section top enters at viewport bottom" to "section top
  // reaches 20% from viewport top". Input ranges span the full [0, 1] —
  // values past a range's end don't reliably hold their clamp.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 0.2"],
  });
  const sectionScale = useTransform(scrollYProgress, [0, 1], [0.82, 1]);
  const sectionOpacity = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.4, 0.85, 1],
  );

  // Portrait cards on mobile so visitors see the mobile site.
  const cardHeight = Math.round(cardWidth * (vertical ? 1.7 : 0.625));
  const len = DEMOS.length;

  const prev = useCallback(() => setActive((a) => wrapIndex(a - 1, len)), [len]);
  const next = useCallback(() => setActive((a) => wrapIndex(a + 1, len)), [len]);

  // Card size + orientation track the container width.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const measure = () => {
      const cw = el.clientWidth;
      const isVertical = cw < 640;
      setVertical(isVertical);
      setCardWidth(
        isVertical
          ? Math.max(190, Math.min(240, cw * 0.6))
          : Math.max(270, Math.min(480, cw * 0.5)),
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (reduceMotion || hovering) return;
    const id = setInterval(next, CYCLE_MS);
    return () => clearInterval(id);
  }, [reduceMotion, hovering, next]);

  const handleDragEnd = useCallback(
    (_e: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      const threshold = Math.min(160, cardWidth * 0.22);
      if (info.offset.x > threshold || info.velocity.x > 650) prev();
      else if (info.offset.x < -threshold || info.velocity.x < -650) next();
    },
    [cardWidth, prev, next],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  };

  const front = DEMOS[active];

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      <motion.div
        style={{
          scale: reduceMotion ? 1 : sectionScale,
          opacity: reduceMotion ? 1 : sectionOpacity,
        }}
      >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Recent Work"
          title="See Our Work in Action"
          subtitle="Real sites for real businesses. Swipe, click, or let the deck deal."
        />
      </div>

      <div
        ref={containerRef}
        className="relative mx-auto max-w-5xl px-6"
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
      >
        <div
          className="relative outline-none"
          style={{ height: cardHeight + 110 }}
          tabIndex={0}
          onKeyDown={onKeyDown}
          role="region"
          aria-label="Work showcase deck"
        >
          {/* Ambient backlight in the front card's accent. Radial mask
              fade instead of filter blur — blur paints a hard edge when
              it crosses a clip boundary (visible in Safari). */}
          <motion.div
            aria-hidden
            animate={{ backgroundColor: front.accent }}
            transition={{ duration: 0.8 }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[85%] w-[58%] opacity-30 pointer-events-none"
            style={{
              WebkitMaskImage:
                "radial-gradient(closest-side, rgba(0,0,0,0.9), rgba(0,0,0,0.4) 55%, transparent 100%)",
              maskImage:
                "radial-gradient(closest-side, rgba(0,0,0,0.9), rgba(0,0,0,0.4) 55%, transparent 100%)",
            }}
          />

          <div
            className="absolute inset-0 flex items-end justify-center"
            style={{ perspective: 1100 }}
          >
            {DEMOS.map((demo, i) => {
              const off = signedOffset(i, active, len);
              const abs = Math.abs(off);
              const isActive = off === 0;

              return (
                <motion.div
                  key={demo.name}
                  className={`absolute bottom-6 rounded-2xl overflow-hidden will-change-transform select-none ${
                    isActive
                      ? "cursor-grab active:cursor-grabbing"
                      : "cursor-pointer"
                  }`}
                  style={{
                    width: cardWidth,
                    height: cardHeight,
                    zIndex: 100 - abs,
                    transformStyle: "preserve-3d",
                  }}
                  animate={{
                    x: off * cardWidth * SPACING_FACTOR,
                    y: abs * 10 + (isActive ? -ACTIVE_LIFT_PX : 0),
                    z: -abs * DEPTH_PX,
                    rotateZ: off * STEP_DEG,
                    rotateX: isActive ? 0 : TILT_X_DEG,
                    scale: isActive ? ACTIVE_SCALE : INACTIVE_SCALE,
                    boxShadow: isActive
                      ? `0 0 0 1.5px ${demo.accent}, 0 0 90px -12px ${demo.accent}, 0 30px 60px -30px rgba(0,0,0,0.85)`
                      : "0 0 0 1px rgba(255,255,255,0.1), 0 0 0px 0px transparent, 0 25px 50px -25px rgba(0,0,0,0.7)",
                  }}
                  transition={SPRING}
                  drag={isActive && !reduceMotion ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  onDragStart={() => (dragged.current = true)}
                  onDragEnd={handleDragEnd}
                  onClick={() => {
                    if (dragged.current) {
                      dragged.current = false;
                      return;
                    }
                    if (!isActive) setActive(i);
                    else if (demo.href)
                      window.open(demo.href, "_blank", "noopener,noreferrer");
                  }}
                >
                  <CardFace demo={demo} vertical={vertical} />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Controls */}
        <div className="mt-2 flex items-center justify-center gap-5">
          <button
            onClick={prev}
            aria-label="Previous site"
            className="size-10 rounded-full border border-border-strong flex items-center justify-center text-foreground hover:bg-white/[0.06] active:scale-95 transition"
          >
            <ChevronLeft className="size-4" />
          </button>

          <div className="flex items-center gap-2">
            {DEMOS.map((demo, i) => (
              <button
                key={demo.name}
                onClick={() => setActive(i)}
                aria-label={`Show ${demo.name}`}
                className="h-2 rounded-full transition-all"
                style={{
                  width: active === i ? 24 : 8,
                  backgroundColor:
                    active === i ? demo.accent : "rgba(255,255,255,0.25)",
                }}
              />
            ))}
          </div>

          <button
            onClick={next}
            aria-label="Next site"
            className="size-10 rounded-full bg-accent text-black flex items-center justify-center shadow-[0_8px_30px_-5px_var(--accent-glow)] hover:bg-accent-2 active:scale-95 transition"
          >
            <ChevronRight className="size-4" />
          </button>

          {front.href && (
            <a
              href={front.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${front.name} live site`}
              className="text-muted hover:text-foreground transition"
            >
              <SquareArrowOutUpRight className="size-4" />
            </a>
          )}
        </div>
      </div>
      </motion.div>
    </section>
  );
}

function CardFace({ demo, vertical }: { demo: Demo; vertical: boolean }) {
  const src = vertical ? (demo.imageMobile ?? demo.image) : demo.image;
  return (
    <div className="relative h-full w-full bg-surface-2">
      {/* Browser chrome */}
      <div className="absolute inset-x-0 top-0 z-20 flex items-center gap-2 px-4 py-2.5 border-b border-border bg-surface-3/90 backdrop-blur-sm">
        <div className="flex gap-1.5">
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
        </div>
        <div className="ml-2 flex-1 max-w-sm">
          <div className="h-5 rounded bg-black/30 border border-border flex items-center px-2.5 text-[10px] text-muted truncate">
            {demo.url}
          </div>
        </div>
      </div>

      {/* Screenshot or styled preview */}
      <div className="absolute inset-0 pt-10">
        <div className="relative h-full w-full">
          {src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={src}
              alt={`${demo.name} website`}
              className="absolute inset-0 size-full object-cover object-top"
              draggable={false}
            />
          ) : (
            <demo.Preview vertical={vertical} />
          )}
        </div>
      </div>

      {/* Bottom gradient + caption over real screenshots only — the
          styled previews already carry their own branding */}
      {src && (
        <>
          <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div className="absolute bottom-0 inset-x-0 z-10 p-5">
            <div className="text-lg font-semibold text-white truncate">
              {demo.name}
            </div>
            <div className="text-sm text-white/70">{demo.category}</div>
          </div>
        </>
      )}
    </div>
  );
}

function BlankPreview() {
  return (
    <div className="absolute inset-0 bg-surface-3 flex flex-col items-center justify-center gap-3">
      <div className="size-14 rounded-full border border-border-strong bg-white/[0.03]" />
      <div className="h-2.5 w-28 rounded-full bg-white/[0.07]" />
      <div className="h-2 w-40 rounded-full bg-white/[0.04]" />
      <div className="mt-2 text-[10px] uppercase tracking-[0.25em] text-muted/60">
        Coming Soon
      </div>
    </div>
  );
}

function BarbersPreview({ vertical }: { vertical?: boolean }) {
  return (
    <div
      className={`absolute inset-0 bg-[#1a120c] flex ${vertical ? "flex-col" : ""}`}
    >
      <div className="flex-1 p-6 sm:p-8 flex flex-col justify-center">
        <div className="text-[10px] uppercase tracking-[0.3em] text-[#d4915a] mb-3">
          Est. 1998
        </div>
        <div className="font-serif italic text-2xl sm:text-4xl text-white leading-none">
          Clarkson St.
        </div>
        <div className="font-serif italic text-2xl sm:text-4xl text-white leading-none">
          Barbers
        </div>
        <div className="mt-4 w-fit rounded-full bg-white text-black text-xs font-semibold px-4 py-1.5">
          Book Now
        </div>
      </div>
      <div className="flex-1 relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at right, rgba(212,145,90,0.4), transparent 60%), linear-gradient(135deg, #2a1a0e 0%, #1a120c 100%)",
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="size-28 sm:size-36 rounded-full border-2 border-[#d4915a]/40 flex items-center justify-center">
            <div className="size-16 sm:size-24 rounded-full bg-[#d4915a]/20" />
          </div>
        </div>
      </div>
    </div>
  );
}

function CoffeePreview({ vertical }: { vertical?: boolean }) {
  return (
    <div
      className={`absolute inset-0 bg-[#f4f1ea] flex ${vertical ? "flex-col" : ""}`}
    >
      <div className="flex-1 p-6 sm:p-8 flex flex-col justify-center text-[#2d3a23]">
        <div className="text-[10px] uppercase tracking-[0.3em] text-[#7fb069] mb-3">
          Single Origin
        </div>
        <div className="font-display font-black text-2xl sm:text-4xl leading-none">
          Verde
        </div>
        <div className="font-display font-black text-2xl sm:text-4xl leading-none">
          Coffee Co.
        </div>
        <div className="mt-4 w-fit rounded-full bg-[#2d3a23] text-white text-xs font-semibold px-4 py-1.5">
          Order Online
        </div>
      </div>
      <div className="flex-1 relative">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at top right, rgba(127,176,105,0.5), transparent 60%), #e9e2d0",
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="size-28 sm:size-36 rounded-full bg-[#7fb069]/30 border-2 border-[#7fb069]" />
        </div>
      </div>
    </div>
  );
}

function AutoPreview({ vertical }: { vertical?: boolean }) {
  return (
    <div
      className={`absolute inset-0 bg-[#0a1626] flex ${vertical ? "flex-col" : ""}`}
    >
      <div className="flex-1 p-6 sm:p-8 flex flex-col justify-center">
        <div className="text-[10px] uppercase tracking-[0.3em] text-[#4a90e2] mb-3">
          Premium Detail
        </div>
        <div className="font-display font-black text-2xl sm:text-4xl text-white leading-none">
          ATLAS
        </div>
        <div className="font-display font-light text-xl sm:text-2xl text-white/80 leading-none mt-1">
          Auto Detail
        </div>
        <div className="mt-4 w-fit rounded-full bg-[#4a90e2] text-white text-xs font-semibold px-4 py-1.5">
          Get a Quote
        </div>
      </div>
      <div className="flex-1 relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at left, rgba(74,144,226,0.4), transparent 60%), linear-gradient(135deg, #122944 0%, #0a1626 100%)",
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="size-28 sm:size-36 rounded-full border-2 border-[#4a90e2]/40"
            style={{
              background:
                "conic-gradient(from 0deg, transparent, rgba(74,144,226,0.4), transparent)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
