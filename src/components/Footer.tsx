"use client";

import { motion } from "motion/react";

export default function Footer() {
  return (
    <footer className="relative border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-12 grid grid-cols-1 sm:grid-cols-3 gap-8 items-end">
        <div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-wordmark text-3xl tracking-wide uppercase"
          >
            Built By Gravitas
          </motion.div>
          <div className="text-xs text-muted mt-1">
            Websites for local businesses.
          </div>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted sm:justify-center">
          <a href="#work" className="hover:text-foreground transition-colors">
            Work
          </a>
          <a
            href="#pricing"
            className="hover:text-foreground transition-colors"
          >
            Pricing
          </a>
          <a
            href="#process"
            className="hover:text-foreground transition-colors"
          >
            Process
          </a>
          <a href="#book" className="hover:text-foreground transition-colors">
            Contact
          </a>
        </div>

        <div className="text-xs text-muted sm:text-right">
          © {new Date().getFullYear()} Built By Gravitas. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
