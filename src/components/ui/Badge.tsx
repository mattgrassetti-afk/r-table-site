import type { ReactNode } from "react";

type BadgeVariant =
  | "aether-live"
  | "gold-done"
  | "arcane-upcoming"
  | "gold"
  | "aether"
  | "arcane"
  | "subtle";

export interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  "aether-live":
    "bg-accent-aether/12 text-accent-aether border-accent-aether/45",
  "gold-done":
    "bg-accent-gold/10 text-accent-gold/80 border-accent-gold/30",
  "arcane-upcoming":
    "bg-accent-arcane/16 text-[#D8B4FE] border-accent-arcane/50",
  gold: "bg-accent-gold/14 text-accent-gold border-accent-gold/45",
  aether: "bg-accent-aether/12 text-accent-aether border-accent-aether/40",
  arcane: "bg-accent-arcane/15 text-[#C4B5FD] border-accent-arcane/40",
  subtle: "bg-bg-panel/80 text-text-mist border-border-celestial",
};

export function Badge({
  children,
  variant = "subtle",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`astral-label inline-flex items-center gap-2 rounded-full border px-3 py-1 ${variantClasses[variant]} ${className}`}
    >
      {variant === "aether-live" && (
        <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-aether opacity-65" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-aether shadow-[0_0_8px_#38D6C4]" />
        </span>
      )}
      {variant === "gold-done" && (
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rotate-45 bg-accent-gold/75 shrink-0"
        />
      )}
      {variant === "arcane-upcoming" && (
        <span
          aria-hidden="true"
          className="h-2 w-2 rounded-full border border-[#D8B4FE] bg-[#8B5CF6]/40 shrink-0"
        />
      )}
      {children}
    </span>
  );
}
