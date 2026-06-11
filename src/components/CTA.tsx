"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Calendar } from "lucide-react";
import SectionHeader from "./SectionHeader";
import ZoomIn from "./ZoomIn";
import GlassCard from "./GlassCard";

const TIMES = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
];

export default function CTA() {
  // The booking panel isn't a click target itself — light it up as it
  // scrolls into view instead of waiting for a pointless hover.
  const panelRef = useRef<HTMLDivElement>(null);
  const panelInView = useInView(panelRef, { once: true, margin: "-100px" });

  return (
    <section id="book" className="relative py-24 sm:py-32 overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(255,106,26,0.12), transparent 70%)",
        }}
      />

      <ZoomIn className="relative mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Let's Talk"
          title="Ready to Get Started?"
          subtitle="Book a free 15–30 minute discovery call. No pitch, no pressure — we'll just figure out if this is a fit."
        />

        <motion.div
          ref={panelRef}
          initial={{ opacity: 0, y: 40, rotateX: 10 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-3xl"
          style={{ transformStyle: "preserve-3d", perspective: 1200 }}
        >
          <GlassCard lit={panelInView}>
            {/* Header bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <div className="flex items-center gap-2">
                <Calendar className="size-4 text-accent" />
                <span className="text-sm font-medium">
                  Discovery Call
                </span>
              </div>
              <span className="text-xs text-muted">15–30 min · Free</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Calendar */}
              <div className="p-6 border-b md:border-b-0 md:border-r border-border">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-sm font-medium">June 2026</div>
                  <div className="flex gap-1">
                    <button className="size-7 rounded-md hover:bg-white/[0.04] text-muted text-xs">
                      ‹
                    </button>
                    <button className="size-7 rounded-md hover:bg-white/[0.04] text-muted text-xs">
                      ›
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-7 gap-1 text-center text-[10px] text-muted mb-2">
                  {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                    <div key={i}>{d}</div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1">
                  {Array.from({ length: 30 }).map((_, i) => {
                    const day = i + 1;
                    const isPast = day < 9;
                    const isSelected = day === 12;
                    const isAvail = !isPast && day !== 14 && day !== 21;
                    return (
                      <button
                        key={day}
                        disabled={isPast}
                        className={`aspect-square rounded-md text-xs font-medium transition-colors ${
                          isSelected
                            ? "bg-accent text-black"
                            : isPast
                              ? "text-muted/30"
                              : isAvail
                                ? "text-foreground hover:bg-white/[0.06]"
                                : "text-muted/40 line-through"
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Times */}
              <div className="p-6">
                <div className="text-sm font-medium mb-1">Friday, June 12</div>
                <div className="text-xs text-muted mb-4">Pacific Time</div>

                <div className="space-y-2">
                  {TIMES.map((time, i) => (
                    <motion.button
                      key={time}
                      initial={{ opacity: 0, x: 10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + i * 0.05 }}
                      className="w-full h-10 rounded-lg border border-border bg-white/[0.02] text-sm text-foreground hover:border-accent hover:bg-accent/10 hover:text-accent transition-colors"
                    >
                      {time}
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-border flex items-center justify-between">
              <span className="text-xs text-muted">Built By Gravitas</span>
              <a
                href="mailto:hello@gravitas.studio"
                className="inline-flex h-9 items-center rounded-full bg-accent px-5 text-sm font-semibold text-black hover:bg-accent-2 transition-colors"
              >
                Confirm Booking
              </a>
            </div>
          </GlassCard>
        </motion.div>
      </ZoomIn>
    </section>
  );
}
