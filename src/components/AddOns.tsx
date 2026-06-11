"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { MapPin, CalendarCheck, Camera } from "lucide-react";
import { useRef } from "react";
import SectionHeader from "./SectionHeader";
import ZoomIn from "./ZoomIn";
import GlassCard from "./GlassCard";

const ADDONS = [
  {
    icon: MapPin,
    name: "Google Business Profile",
    price: "$200",
    featured: false,
    blurb:
      "Setup or optimization — so you show up in local search and on Maps.",
  },
  {
    icon: CalendarCheck,
    name: "Booking System Setup",
    price: "$500",
    featured: true,
    blurb:
      "Full setup and integration for businesses without an existing booking system. Price varies with complexity.",
  },
  {
    icon: Camera,
    name: "Professional Photography",
    price: "$300+",
    featured: false,
    blurb:
      "On-location shoot within a local range. Availability and pricing vary by project and travel.",
  },
];

export default function AddOns() {
  return (
    <section className="relative py-24 sm:py-32">
      <ZoomIn className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Extras"
          title="Add-On Services"
          subtitle="Stack any of these onto a build."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {ADDONS.map((addon, i) => (
            <AddonCard key={addon.name} addon={addon} index={i} />
          ))}
        </div>
      </ZoomIn>
    </section>
  );
}

function AddonCard({
  addon,
  index,
}: {
  addon: (typeof ADDONS)[number];
  index: number;
}) {
  const Icon = addon.icon;
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-50, 50], [6, -6]), {
    stiffness: 200,
    damping: 20,
  });
  const ry = useSpring(useTransform(mx, [-50, 50], [-6, 6]), {
    stiffness: 200,
    damping: 20,
  });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - rect.left - rect.width / 2);
    my.set(e.clientY - rect.top - rect.height / 2);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      className="h-full"
    >
      <GlassCard
        featured={addon.featured}
        badge={addon.featured ? "Popular" : undefined}
        innerClassName="p-6"
      >
        <div className="flex size-11 items-center justify-center rounded-xl bg-accent/10 text-accent border border-accent/20 mb-5">
          <Icon className="size-5" />
        </div>

        <div className="flex items-baseline justify-between gap-3 mb-2">
          <h3 className="text-base font-semibold leading-tight">
            {addon.name}
          </h3>
          <span className="font-display font-bold text-accent text-lg shrink-0">
            {addon.price}
          </span>
        </div>

        <p className="text-sm text-muted leading-relaxed">{addon.blurb}</p>
      </GlassCard>
    </motion.div>
  );
}
