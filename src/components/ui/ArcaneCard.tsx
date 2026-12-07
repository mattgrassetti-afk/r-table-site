import type { HTMLAttributes, ReactNode } from "react";

export interface ArcaneCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  aura?: "aether" | "gold" | "arcane";
  interactive?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
}

const auraHoverClasses: Record<NonNullable<ArcaneCardProps["aura"]>, string> = {
  aether:
    "hover:-translate-y-1 hover:border-accent-aether/55 hover:shadow-[0_0_24px_rgba(56,214,196,0.12)]",
  gold: "hover:-translate-y-1 hover:border-accent-gold/60 hover:shadow-[0_0_26px_rgba(226,179,84,0.16)]",
  arcane:
    "hover:-translate-y-1 hover:border-accent-arcane/55 hover:shadow-[0_0_26px_rgba(139,92,246,0.16)]",
};

const paddingClasses: Record<NonNullable<ArcaneCardProps["padding"]>, string> = {
  none: "",
  sm: "p-5",
  md: "p-6 md:p-7",
  lg: "p-7 md:p-9",
};

export function ArcaneCard({
  children,
  aura = "aether",
  interactive = true,
  padding = "md",
  className = "",
  ...rest
}: ArcaneCardProps) {
  return (
    <div
      className={[
        "group relative rounded-xl bg-bg-nebula/80 backdrop-blur-md border border-border-celestial transition-all duration-300 ease-out",
        interactive ? auraHoverClasses[aura] : "",
        paddingClasses[padding],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      {/* Subtle Geometric Corner Flourishes in Alchemical Gold */}
      <svg
        aria-hidden="true"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        className="pointer-events-none absolute left-2 top-2 text-accent-gold/40 transition-colors duration-300 group-hover:text-accent-gold"
      >
        <path d="M1 12V1H12" stroke="currentColor" strokeWidth="1.25" />
        <circle cx="4.5" cy="4.5" r="1" fill="currentColor" />
      </svg>

      <svg
        aria-hidden="true"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        className="pointer-events-none absolute right-2 top-2 text-accent-gold/40 transition-colors duration-300 group-hover:text-accent-gold"
      >
        <path d="M4 1H15V12" stroke="currentColor" strokeWidth="1.25" />
        <circle cx="11.5" cy="4.5" r="1" fill="currentColor" />
      </svg>

      <svg
        aria-hidden="true"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        className="pointer-events-none absolute left-2 bottom-2 text-accent-gold/40 transition-colors duration-300 group-hover:text-accent-gold"
      >
        <path d="M1 4V15H12" stroke="currentColor" strokeWidth="1.25" />
        <circle cx="4.5" cy="11.5" r="1" fill="currentColor" />
      </svg>

      <svg
        aria-hidden="true"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        className="pointer-events-none absolute right-2 bottom-2 text-accent-gold/40 transition-colors duration-300 group-hover:text-accent-gold"
      >
        <path d="M4 15H15V4" stroke="currentColor" strokeWidth="1.25" />
        <circle cx="11.5" cy="11.5" r="1" fill="currentColor" />
      </svg>

      {children}
    </div>
  );
}
