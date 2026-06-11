"use client";

import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "motion/react";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#pricing", label: "Pricing" },
  { href: "#process", label: "Process" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const blur = useTransform(scrollY, [0, 100], [0, 12]);
  const bg = useTransform(
    scrollY,
    [0, 100],
    ["rgba(5,5,5,0)", "rgba(5,5,5,0.7)"],
  );
  const borderOpacity = useTransform(scrollY, [0, 100], [0, 1]);

  return (
    <motion.header
      style={{
        backdropFilter: useTransform(blur, (b) => `blur(${b}px)`),
        WebkitBackdropFilter: useTransform(blur, (b) => `blur(${b}px)`),
        backgroundColor: bg,
      }}
      className="fixed top-0 inset-x-0 z-50"
    >
      <motion.div
        style={{ opacity: borderOpacity }}
        className="absolute bottom-0 inset-x-0 h-px bg-border"
      />
      <nav className="relative mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        <a
          href="#top"
          className="text-[15px] font-semibold tracking-tight text-foreground/90 hover:text-foreground transition-colors"
        >
          <span className="text-muted font-normal">Built By</span> Gravitas
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm text-muted absolute left-1/2 -translate-x-1/2">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#book"
            className="inline-flex h-9 items-center rounded-full bg-accent px-4 text-sm font-medium text-black hover:bg-accent-2 transition-colors"
          >
            Get Started
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="md:hidden flex size-9 items-center justify-center rounded-full border border-border text-foreground hover:bg-white/[0.04] transition-colors"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-background/95 backdrop-blur-xl border-b border-border"
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.05 }}
                  className="py-3 text-base text-foreground/90 hover:text-foreground border-b border-border/50 last:border-0 transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
