"use client";

import { motion } from "motion/react";
import { Check, Wrench, TrendingUp } from "lucide-react";
import SectionHeader from "./SectionHeader";
import ZoomIn from "./ZoomIn";
import GlassCard from "./GlassCard";

const PLANS = [
  {
    name: "Hands-Off Plan",
    price: "$99",
    period: "/mo",
    featured: false,
    icon: Wrench,
    blurb: "Your site exists and stays current — without you touching it.",
    features: [
      "Site platform hosting",
      "Domain hosting and renewal",
      "Up to 30 minutes of edits per month",
      "Quick response on edit requests",
      "Edits beyond 30 min/mo billed hourly",
    ],
  },
  {
    name: "Growth Plan",
    price: "$229",
    period: "/mo",
    featured: true,
    icon: TrendingUp,
    blurb: "Your site actively works harder for you every month.",
    features: [
      "Everything in Hands-Off",
      "Auto-updated Google reviews on your site",
      "1 Google Business Profile post per month",
      "Monthly site health snapshot",
      "60 minutes of edits per month",
      "Priority handling on edit requests",
    ],
  },
];

export default function OngoingSupport() {
  return (
    <section className="relative py-24 sm:py-32">
      <ZoomIn className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Care Plans"
          title="Ongoing Support"
          subtitle="Every project includes a free first month of the Hands-Off Plan. After that, continue with either plan — no contract, month-to-month, cancel anytime."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {PLANS.map((plan, i) => {
            const Icon = plan.icon;
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="h-full"
              >
                <GlassCard
                  featured={plan.featured}
                  badge={plan.featured ? "Popular" : undefined}
                  innerClassName="p-8 flex flex-col"
                >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-accent/10 text-accent border border-accent/20">
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <div className="font-semibold">{plan.name}</div>
                      <div className="text-xs text-muted">{plan.blurb}</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="font-display font-black text-4xl tracking-tight">
                    {plan.price}
                  </span>
                  <span className="text-muted text-sm">{plan.period}</span>
                </div>

                <ul className="mt-6 space-y-2.5">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-3 text-sm text-foreground/85"
                    >
                      <Check
                        className="size-4 text-accent shrink-0 mt-0.5"
                        strokeWidth={2.5}
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                {/* Anchored to the card bottom, not the text above */}
                <div className="mt-auto pt-8">
                  <a
                    href="#book"
                    className={`inline-flex w-full h-11 items-center justify-center rounded-full text-sm font-medium transition-all ${
                      plan.featured
                        ? "bg-accent text-black font-semibold hover:bg-accent-2 shadow-[0_8px_30px_-5px_var(--accent-glow)]"
                        : "border border-border-strong hover:bg-white/[0.04]"
                    }`}
                  >
                    Add this plan
                  </a>
                </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 text-center text-sm text-muted max-w-2xl mx-auto"
        >
          Rather run it yourself? After the first month, take full ownership of
          your site instead — training walkthrough and custom PDF cheat sheet
          included.
        </motion.p>
      </ZoomIn>
    </section>
  );
}
