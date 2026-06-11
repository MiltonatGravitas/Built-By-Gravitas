import { Zap } from "lucide-react";

// Shows only the 1px ring of the gradient layer: two stacked masks,
// content-box vs full box, composited away from each other.
const RING_MASK: React.CSSProperties = {
  mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
  maskComposite: "exclude",
  WebkitMask:
    "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
  WebkitMaskComposite: "xor",
};

/**
 * The one card to rule them all: frosted glass panel, lifted off the
 * background with layered shadows and a lit top edge. Hover brings up
 * an accent border + backlit glow. `featured` cards (Signature Tier,
 * Growth Plan, Booking Setup) keep the gradient border, badge, and a
 * persistent glow.
 *
 * The border is a masked ring overlay, NOT a backing layer — a gradient
 * behind the translucent panel would bleed through the whole glass face.
 *
 * Used everywhere except the work deck.
 */
export default function GlassCard({
  featured = false,
  badge,
  lit = false,
  className = "",
  innerClassName = "",
  children,
}: {
  featured?: boolean;
  badge?: string;
  /** Force the hover treatment (accent ring + glow) on — e.g. the
      process wheel lights the focused card without a mouse. */
  lit?: boolean;
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
}) {
  const shell = featured
    ? "shadow-[0_0_45px_-14px_var(--accent-glow),0_24px_50px_-20px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.09)] hover:shadow-[0_0_70px_-10px_var(--accent-glow),0_24px_50px_-20px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.09)]"
    : lit
      ? "shadow-[0_0_50px_-12px_var(--accent-glow),0_24px_50px_-20px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.09)]"
      : "shadow-[0_24px_50px_-20px_rgba(0,0,0,0.85),0_4px_12px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.09)] hover:shadow-[0_0_50px_-12px_var(--accent-glow),0_24px_50px_-20px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.09)]";

  return (
    <div
      className={`group relative h-full rounded-2xl bg-surface-2/60 backdrop-blur-xl overflow-hidden transition-shadow duration-300 ${shell} ${className}`}
    >
      {/* Glass sheen across the top */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/[0.06] to-transparent"
      />

      {/* Border ring */}
      <div
        aria-hidden
        style={RING_MASK}
        className={`pointer-events-none absolute inset-0 rounded-2xl p-px transition-colors duration-300 ${
          featured
            ? "bg-gradient-to-b from-accent/80 via-accent/30 to-white/15"
            : lit
              ? "bg-accent/60"
              : "bg-white/10 group-hover:bg-accent/60"
        }`}
      />

      {badge && (
        <span className="absolute top-5 right-5 z-10 inline-flex items-center gap-1 rounded-full bg-accent text-black text-[10px] font-bold uppercase tracking-wider px-2.5 py-1">
          <Zap className="size-3" /> {badge}
        </span>
      )}

      <div className={`relative h-full ${innerClassName}`}>{children}</div>
    </div>
  );
}
