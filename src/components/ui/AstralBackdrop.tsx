import type { ReactNode } from "react";

export interface AstralBackdropProps {
  variant?: "hero" | "section";
  className?: string;
}

interface TarotCardDef {
  id: string;
  numeral: string;
  title: string;
  top: string;
  left: string;
  delay: string;
  accent: string;
  artwork: ReactNode;
}

const TAROT_CARDS: TarotCardDef[] = [
  {
    id: "il-matto",
    numeral: "0",
    title: "IL MATTO",
    top: "12%",
    left: "50%",
    delay: "0s",
    accent: "#E2B354",
    artwork: (
      <g stroke="#E2B354" strokeWidth="1.2" fill="none">
        {/* Sun in corner */}
        <circle cx="96" cy="52" r="9" />
        <path d="M96 37v4M96 63v4M81 52h4M107 52h4M85 41l3 3M104 60l3 3M107 41l-3 3M88 60l-3 3" />
        {/* Cliff edge */}
        <path d="M26 146 L68 134 L80 156" strokeOpacity="0.7" />
        {/* Wanderer silhouette & staff */}
        <circle cx="56" cy="74" r="7" />
        <path d="M56 81 L54 114 M55 90 L74 82 M54 114 L44 134 M54 114 L64 130" />
        <path d="M36 74 L78 118" stroke="#38D6C4" strokeOpacity="0.85" />
        <circle cx="34" cy="72" r="4" stroke="#38D6C4" />
      </g>
    ),
  },
  {
    id: "l-appeso",
    numeral: "XII",
    title: "L'APPESO",
    top: "50%",
    left: "88%",
    delay: "-8s",
    accent: "#38D6C4",
    artwork: (
      <g stroke="#38D6C4" strokeWidth="1.2" fill="none">
        {/* Crossbeam */}
        <path d="M26 48 H104 M65 48 V60" />
        <path d="M34 48 V152 M96 48 V152" strokeOpacity="0.45" strokeDasharray="3 5" />
        {/* Suspended figure */}
        <path d="M65 60 L65 92 M65 92 L52 72 M65 92 L65 124 M65 104 L51 118 M65 104 L79 118" />
        {/* Inverted halo */}
        <circle cx="65" cy="133" r="7" stroke="#E2B354" />
        <circle cx="65" cy="133" r="14" stroke="#E2B354" strokeOpacity="0.65" strokeDasharray="2 4" />
      </g>
    ),
  },
  {
    id: "il-carro",
    numeral: "VII",
    title: "IL CARRO",
    top: "88%",
    left: "50%",
    delay: "-16s",
    accent: "#E2B354",
    artwork: (
      <g stroke="#E2B354" strokeWidth="1.2" fill="none">
        {/* Canopy & stars */}
        <path d="M34 56 L65 42 L96 56" />
        <path d="M38 56 V108 H92 V56" />
        <circle cx="65" cy="70" r="6" stroke="#38D6C4" />
        <path d="M52 84 H78 M65 78 V102" strokeOpacity="0.7" />
        {/* Chariot wheels */}
        <circle cx="34" cy="126" r="13" />
        <circle cx="96" cy="126" r="13" />
        <circle cx="34" cy="126" r="3" fill="#E2B354" />
        <circle cx="96" cy="126" r="3" fill="#E2B354" />
        {/* Twin crescents */}
        <path d="M48 144 Q65 154 82 144" stroke="#38D6C4" strokeOpacity="0.75" />
      </g>
    ),
  },
  {
    id: "l-eremita",
    numeral: "IX",
    title: "L'EREMITA",
    top: "50%",
    left: "12%",
    delay: "-24s",
    accent: "#38D6C4",
    artwork: (
      <g stroke="#38D6C4" strokeWidth="1.2" fill="none">
        {/* Mountain ridge */}
        <path d="M22 150 L58 134 L86 146 L108 138" strokeOpacity="0.6" />
        {/* Cloaked figure */}
        <path d="M50 64 Q60 50 70 64 L78 136 H44 Z" />
        {/* Staff */}
        <path d="M40 70 V142" stroke="#E2B354" strokeOpacity="0.8" />
        {/* Lantern with six-pointed star */}
        <path d="M74 86 H90" />
        <polygon points="88,88 98,88 100,104 86,104" stroke="#E2B354" />
        <circle cx="93" cy="96" r="12" stroke="#E2B354" strokeOpacity="0.45" strokeDasharray="2 4" />
        <path d="M93 91 L96 98 H90 Z M93 101 L90 94 H96 Z" stroke="#E2B354" />
      </g>
    ),
  },
];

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
        <>
          <div
            className="absolute right-[8%] top-[14%] h-72 w-72 rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(226, 179, 84, 0.10), transparent 70%)",
            }}
          />

          {/* Orbiting Tarot Arcana Epicenter */}
          <div className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] sm:w-[700px] sm:h-[700px] lg:w-[860px] lg:h-[860px]">
            {/* Faint epicentre guide ring */}
            <svg
              viewBox="0 0 600 600"
              fill="none"
              className="absolute inset-0 h-full w-full opacity-[0.09]"
            >
              <circle
                cx="300"
                cy="300"
                r="228"
                stroke="#E2B354"
                strokeWidth="0.9"
                strokeDasharray="4 12"
              />
              <circle
                cx="300"
                cy="300"
                r="138"
                stroke="#38D6C4"
                strokeWidth="0.7"
                strokeOpacity="0.65"
              />
            </svg>

            {/* Rotating Orbit Container */}
            <div className="tarot-orbit-ring relative h-full w-full">
              {TAROT_CARDS.map((card) => (
                <div
                  key={card.id}
                  style={{ top: card.top, left: card.left }}
                  className="tarot-orbit-counter absolute w-[108px] sm:w-[132px] lg:w-[152px]"
                >
                  <div
                    style={{ animationDelay: card.delay }}
                    className="tarot-card-pulse"
                  >
                    <svg
                      viewBox="0 0 130 206"
                      fill="none"
                      className="w-full h-auto drop-shadow-[0_0_18px_rgba(226,179,84,0.18)]"
                    >
                      <rect
                        x="3"
                        y="3"
                        width="124"
                        height="200"
                        rx="9"
                        fill="#0B0D17"
                        fillOpacity="0.55"
                        stroke={card.accent}
                        strokeWidth="1.2"
                      />
                      <rect
                        x="9"
                        y="9"
                        width="112"
                        height="188"
                        rx="5"
                        stroke={card.accent}
                        strokeOpacity="0.45"
                        strokeWidth="0.8"
                        strokeDasharray="3 4"
                      />
                      <text
                        x="65"
                        y="27"
                        textAnchor="middle"
                        fill={card.accent}
                        fontSize="11"
                        letterSpacing="2.5"
                        fontFamily="serif"
                      >
                        {card.numeral}
                      </text>
                      {card.artwork}
                      <line
                        x1="22"
                        y1="172"
                        x2="108"
                        y2="172"
                        stroke={card.accent}
                        strokeOpacity="0.4"
                        strokeWidth="0.8"
                      />
                      <text
                        x="65"
                        y="187"
                        textAnchor="middle"
                        fill={card.accent}
                        fontSize="9"
                        letterSpacing="1.8"
                        fontFamily="serif"
                      >
                        {card.title}
                      </text>
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
