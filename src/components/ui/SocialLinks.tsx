import type { ReactNode } from "react";

export interface SocialChannel {
  id: "instagram" | "youtube" | "tipeee";
  label: string;
  href: string;
  description: string;
  headerClasses: string;
  cardClasses: string;
  icon: ReactNode;
}

export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/",
    description: "Retroscena, reel dal tavolo e novità",
    headerClasses:
      "border-[#E1306C]/60 bg-gradient-to-r from-[#833AB4]/15 via-[#E1306C]/15 to-[#F77737]/15 text-[#F472B6] hover:border-[#E1306C] hover:from-[#833AB4]/25 hover:via-[#E1306C]/25 hover:to-[#F77737]/25 hover:text-white hover:shadow-[0_0_18px_rgba(225,48,108,0.3)]",
    cardClasses:
      "border-[#E1306C]/55 bg-gradient-to-r from-[#833AB4]/15 via-[#E1306C]/15 to-[#F77737]/15 text-[#F9A8D4] hover:border-[#E1306C] hover:from-[#833AB4]/28 hover:via-[#E1306C]/28 hover:to-[#F77737]/25 hover:text-white hover:shadow-[0_0_22px_rgba(225,48,108,0.28)]",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 shrink-0"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    id: "youtube",
    label: "YouTube",
    href: "https://www.youtube.com/",
    description: "Campagne, episodi e speciali video",
    headerClasses:
      "border-[#EF4444]/60 bg-[#FF0000]/12 text-[#FCA5A5] hover:border-[#FF0000] hover:bg-[#FF0000]/22 hover:text-white hover:shadow-[0_0_18px_rgba(255,0,0,0.3)]",
    cardClasses:
      "border-[#EF4444]/55 bg-[#FF0000]/12 text-[#FCA5A5] hover:border-[#FF0000] hover:bg-[#FF0000]/24 hover:text-white hover:shadow-[0_0_22px_rgba(255,0,0,0.28)]",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 shrink-0"
        aria-hidden="true"
      >
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3v6Z" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: "tipeee",
    label: "Tipeee",
    href: "https://it.tipeee.com/",
    description: "Sostieni il collettivo e i nuovi progetti",
    headerClasses:
      "border-[#D64758]/65 bg-[#D64758]/14 text-[#FDA4AF] hover:border-[#E85D75] hover:bg-[#D64758]/28 hover:text-white hover:shadow-[0_0_18px_rgba(214,71,88,0.32)]",
    cardClasses:
      "border-[#D64758]/60 bg-[#D64758]/14 text-[#FDA4AF] hover:border-[#E85D75] hover:bg-[#D64758]/28 hover:text-white hover:shadow-[0_0_22px_rgba(214,71,88,0.3)]",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 shrink-0"
        aria-hidden="true"
      >
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    ),
  },
];

export function SocialButtons({
  variant = "header",
  onNavigate,
}: {
  variant?: "header" | "drawer" | "portal";
  onNavigate?: () => void;
}) {
  if (variant === "header") {
    return (
      <div className="hidden sm:flex items-center gap-2">
        {SOCIAL_CHANNELS.map((social) => (
          <a
            key={social.id}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            title={social.label}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-2.5 lg:px-3 py-2 text-[11px] font-medium uppercase tracking-[0.1em] transition-all duration-200 ${social.headerClasses}`}
          >
            {social.icon}
            <span className="hidden lg:inline">{social.label}</span>
          </a>
        ))}
      </div>
    );
  }

  if (variant === "drawer") {
    return (
      <div className="pt-6 w-full max-w-xs flex flex-col gap-3">
        {SOCIAL_CHANNELS.map((social) => (
          <a
            key={social.id}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onNavigate}
            className={`flex items-center justify-center gap-2.5 rounded-lg border px-5 py-3 text-sm font-medium uppercase tracking-[0.1em] transition-all ${social.headerClasses}`}
          >
            {social.icon}
            <span>{social.label}</span>
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
      {SOCIAL_CHANNELS.map((social) => (
        <a
          key={social.id}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center justify-center gap-2.5 rounded-xl border px-6 py-3.5 text-sm font-display font-semibold tracking-[0.06em] transition-all duration-200 hover:-translate-y-0.5 ${social.cardClasses}`}
        >
          {social.icon}
          <span>{social.label}</span>
        </a>
      ))}
    </div>
  );
}
