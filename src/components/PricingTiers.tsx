"use client";

import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import { Check } from "lucide-react";
import SectionHeader from "./SectionHeader";
import ZoomIn from "./ZoomIn";
import GlassCard from "./GlassCard";

type Tier = {
  name: string;
  price: string;
  pricePeriod?: string;
  blurb: string;
  features: string[];
  footnote: string;
  featured?: boolean;
  cta: string;
};

const TIERS: Tier[] = [
  {
    name: "Base Tier",
    price: "$1,099",
    blurb:
      "A polished single-page site that funnels visitors to book, call, or visit.",
    features: [
      "Single-page design with smooth scroll navigation",
      "Mobile-optimized — fast and sharp on every screen",
      "Site copy written for you",
      "Connection to your existing booking system",
      "Basic on-page SEO setup",
      "Domain setup and connection",
      "1 round of revisions after first draft",
    ],
    footnote: "Includes a free first month of the Hands-Off Plan.",
    cta: "Start with Base",
  },
  {
    name: "Signature Tier",
    price: "$2,799",
    blurb:
      "A multi-page site that signals “we’re the premium choice” on arrival.",
    features: [
      "Everything in the Base Tier",
      "Five pages: Home, Schedule, Services, About, Connect",
      "Multi-page navigation with persistent CTA",
      "Embedded booking flow",
      "Embedded Google Maps + click-to-call",
      "More thorough on-page SEO setup",
      "2 rounds of revisions after first draft",
    ],
    footnote: "Includes a free first month of the Hands-Off Plan.",
    featured: true,
    cta: "Go Signature",
  },
];

export default function PricingTiers() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32 bg-surface">
      <ZoomIn className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Pricing"
          title="Choose Your Tier"
          subtitle="One-time builds priced like a fair handshake."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {TIERS.map((tier, i) => (
            <TierCard key={tier.name} tier={tier} index={i} />
          ))}
        </div>
      </ZoomIn>
    </section>
  );
}

function TierCard({ tier, index }: { tier: Tier; index: number }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  };

  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${mx}px ${my}px, rgba(255,106,26,0.18), transparent 60%)`;

  return (
    <motion.div
      onMouseMove={onMove}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -6 }}
      className="h-full"
    >
      <GlassCard
        featured={tier.featured}
        badge={tier.featured ? "Popular" : undefined}
        innerClassName="p-8 flex flex-col"
      >
        {/* Spotlight */}
        <motion.div
          aria-hidden
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
          style={{ background: spotlight }}
        />

        <div className="relative flex flex-col flex-1">
          <div className="flex items-center gap-2.5">
            <span
              className={`size-2 rounded-full ${
                tier.featured
                  ? "bg-accent shadow-[0_0_10px_var(--accent-glow)]"
                  : "bg-white/50"
              }`}
            />
            <span className="text-lg font-bold tracking-tight">
              {tier.name}
            </span>
          </div>

          <div className="mt-4 flex items-baseline gap-1">
            <span className="font-display font-black text-5xl tracking-tight">
              {tier.price}
            </span>
            {tier.pricePeriod && (
              <span className="text-muted text-sm">{tier.pricePeriod}</span>
            )}
          </div>

          <p className="mt-3 text-sm text-muted">{tier.blurb}</p>

          <ul className="mt-6 space-y-3">
            {tier.features.map((f) => (
              <li
                key={f}
                className="flex items-start gap-3 text-sm text-foreground/90"
              >
                <span
                  className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full ${
                    tier.featured
                      ? "bg-accent text-black"
                      : "bg-white/10 text-foreground"
                  }`}
                >
                  <Check className="size-3" strokeWidth={3} />
                </span>
                <span>{f}</span>
              </li>
            ))}
          </ul>

          {/* Anchored to the card bottom, not the text above */}
          <div className="mt-auto pt-6">
            <p className="text-xs text-accent/90 border-t border-border pt-4">
              {tier.footnote}
            </p>
            <a
              href="#book"
              className={`mt-5 inline-flex w-full h-12 items-center justify-center rounded-full text-sm font-semibold transition-all ${
                tier.featured
                  ? "bg-accent text-black hover:bg-accent-2 shadow-[0_8px_30px_-5px_var(--accent-glow)]"
                  : "border border-border-strong text-foreground hover:bg-white/[0.04]"
              }`}
            >
              {tier.cta}
            </a>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}
