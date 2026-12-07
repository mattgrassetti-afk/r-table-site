export interface AstralBackdropProps {
  variant?: "hero" | "section";
  className?: string;
}

export function AstralBackdrop({
  variant = "hero",
  className = "",
}: AstralBackdropProps) {
  const isHero = variant === "hero";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      {/* Radial Cosmic Glows */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          width: isHero ? "min(860px, 110vw)" : "min(620px, 95vw)",
          height: isHero ? "520px" : "360px",
          background:
            "radial-gradient(circle at 42% 45%, rgba(139, 92, 246, 0.14), rgba(56, 214, 196, 0.08) 48%, transparent 74%)",
        }}
      />

      {isHero && (
        <div
          className="absolute right-[8%] top-[14%] h-72 w-72 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(226, 179, 84, 0.10), transparent 70%)",
          }}
        />
      )}

      {/* Rotating Orbital Astrolabe SVG */}
      <div
        className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-15 ${
          isHero ? "w-[680px] h-[680px] md:w-[860px] md:h-[860px]" : "w-[500px] h-[500px]"
        }`}
      >
        <svg
          viewBox="0 0 600 600"
          fill="none"
          className="h-full w-full astral-orbit-spin animate-[spin_90s_linear_infinite]"
        >
          <circle
            cx="300"
            cy="300"
            r="280"
            stroke="#E2B354"
            strokeWidth="0.9"
            strokeDasharray="3 10"
          />
          <circle
            cx="300"
            cy="300"
            r="236"
            stroke="#38D6C4"
            strokeWidth="0.8"
            strokeOpacity="0.8"
          />
          <circle
            cx="300"
            cy="300"
            r="176"
            stroke="#E2B354"
            strokeWidth="0.9"
            strokeDasharray="8 12"
          />
          <ellipse
            cx="300"
            cy="300"
            rx="272"
            ry="112"
            transform="rotate(-24 300 300)"
            stroke="#38D6C4"
            strokeWidth="0.7"
            strokeOpacity="0.6"
          />
          <ellipse
            cx="300"
            cy="300"
            rx="272"
            ry="112"
            transform="rotate(36 300 300)"
            stroke="#E2B354"
            strokeWidth="0.7"
            strokeOpacity="0.55"
          />
          {/* Cardinal Markers */}
          <line x1="300" y1="12" x2="300" y2="52" stroke="#E2B354" strokeWidth="1" />
          <line x1="300" y1="548" x2="300" y2="588" stroke="#E2B354" strokeWidth="1" />
          <line x1="12" y1="300" x2="52" y2="300" stroke="#E2B354" strokeWidth="1" />
          <line x1="548" y1="300" x2="588" y2="300" stroke="#E2B354" strokeWidth="1" />
          {/* Orbiting Nodes */}
          <circle cx="300" cy="64" r="3.5" fill="#E2B354" />
          <circle cx="536" cy="300" r="3" fill="#38D6C4" />
          <circle cx="175" cy="175" r="2.5" fill="#F3EFE6" />
          <circle cx="425" cy="425" r="2.5" fill="#E2B354" />
        </svg>
      </div>
    </div>
  );
}
