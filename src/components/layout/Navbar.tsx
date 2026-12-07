"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/campagne", label: "Campagne" },
  { href: "/tools", label: "Fucina" },
  { href: "/progetti", label: "Mondi Futuri" },
  { href: "/collettivo", label: "La Tavola" },
];

export function RTableEmblem({ size = 30 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle
        cx="18"
        cy="18"
        r="16"
        stroke="#38D6C4"
        strokeOpacity="0.6"
        strokeWidth="1.2"
        strokeDasharray="3 4"
      />
      <circle
        cx="18"
        cy="18"
        r="12"
        stroke="#E2B354"
        strokeOpacity="0.85"
        strokeWidth="1.2"
      />
      <polygon
        points="18,6 28,12 28,24 18,30 8,24 8,12"
        fill="#14182B"
        stroke="#E2B354"
        strokeWidth="1.4"
      />
      <path
        d="M18 6V18M28 12L18 18M8 12L18 18M18 18V30"
        stroke="#38D6C4"
        strokeOpacity="0.7"
        strokeWidth="1"
      />
      <circle cx="18" cy="18" r="2.2" fill="#E2B354" />
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-bg-void/80 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Left: Astral Polyhedron Emblem + Cinzel Logotype */}
          <Link
            href="/"
            aria-label="R-Table Home"
            onClick={() => setMobileOpen(false)}
            className="group inline-flex items-center gap-3"
          >
            <RTableEmblem size={32} />
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl tracking-[0.08em] text-text-starlight group-hover:text-accent-gold transition-colors leading-none">
                R-Table
              </span>
              <span className="astral-label text-[10px] text-text-mist/75 mt-1 hidden sm:block">
                Atlante Astrale
              </span>
            </div>
          </Link>

          {/* Center: 5 Navigation Links with Golden Diamond Active Marker */}
          <nav
            aria-label="Navigazione principale"
            className="hidden md:flex items-center gap-7"
          >
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-2 text-sm tracking-[0.04em] transition-colors ${
                    active
                      ? "text-text-starlight font-medium"
                      : "text-text-mist hover:text-text-starlight"
                  }`}
                >
                  <span>{link.label}</span>
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rotate-45 bg-accent-gold shadow-[0_0_8px_#E2B354]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: YouTube Cyan Outline CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="https://www.youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-accent-aether/60 bg-accent-aether/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-accent-aether transition-all duration-200 hover:border-accent-aether hover:bg-accent-aether/15 hover:shadow-[0_0_18px_rgba(56,214,196,0.24)]"
            >
              <span>YouTube</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-cosmic-menu"
              aria-label={mobileOpen ? "Chiudi menu" : "Apri menu"}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-celestial bg-bg-nebula/90 text-text-starlight hover:border-accent-gold/60 cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={1.5} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>

        {/* Soft Faded Celestial Bottom Line */}
        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-r from-transparent via-border-celestial/90 to-transparent"
        />
      </header>

      {/* Fullscreen Cosmic Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-cosmic-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 md:hidden bg-bg-void/95 backdrop-blur-xl flex flex-col"
            style={{
              backgroundImage:
                "radial-gradient(circle at 50% 25%, rgba(139, 92, 246, 0.18), rgba(56, 214, 196, 0.08) 45%, #0B0D17 80%)",
            }}
          >
            <div className="h-20 px-4 sm:px-6 flex items-center justify-between border-b border-border-celestial/60">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-3"
              >
                <RTableEmblem size={30} />
                <span className="font-display font-bold text-xl tracking-[0.08em] text-text-starlight">
                  R-Table
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Chiudi menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-celestial bg-bg-nebula text-text-starlight cursor-pointer"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <nav
              aria-label="Navigazione mobile"
              className="flex-1 flex flex-col items-center justify-center gap-6 px-6 py-10"
            >
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`group flex items-center gap-3 font-display text-2xl tracking-[0.06em] transition-colors ${
                      active
                        ? "text-accent-gold"
                        : "text-text-starlight hover:text-accent-gold"
                    }`}
                  >
                    {active && (
                      <span className="h-2 w-2 rotate-45 bg-accent-gold shadow-[0_0_10px_#E2B354]" />
                    )}
                    <span>{link.label}</span>
                  </Link>
                );
              })}

              <div className="pt-6 w-full max-w-xs">
                <a
                  href="https://www.youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-lg border border-accent-aether/70 bg-accent-aether/10 px-5 py-3 text-sm font-medium uppercase tracking-[0.12em] text-accent-aether"
                >
                  <span>Canale YouTube R-Table</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
