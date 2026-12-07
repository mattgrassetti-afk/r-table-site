"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { SocialButtons } from "@/components/ui/SocialLinks";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/campagne", label: "Campagne" },
  { href: "/tools", label: "Fucina" },
  { href: "/progetti", label: "Progetti" },
  { href: "/collettivo", label: "La Tavola" },
];

export function RTableEmblem({ size = 32 }: { size?: number }) {
  const width = Math.round(size * 0.875);
  return (
    <svg
      width={width}
      height={size}
      viewBox="0 0 140 160"
      fill="none"
      aria-hidden="true"
      className="shrink-0 transition-transform duration-300 group-hover:scale-105"
    >
      <defs>
        <linearGradient
          id="rtable-symbol-grad"
          x1="0"
          y1="0"
          x2="140"
          y2="160"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#F3EFE6" />
          <stop offset="100%" stopColor="#E2B354" />
        </linearGradient>
      </defs>
      <polygon
        points="0,40 43,15.4 43,144.6 0,120"
        fill="url(#rtable-symbol-grad)"
      />
      <polygon
        points="54,9.1 70,0 140,40 140,120 110.5,136.9 65,91 100,56"
        fill="url(#rtable-symbol-grad)"
      />
      <polygon points="59,39 77,56 59,73" fill="url(#rtable-symbol-grad)" />
      <polygon
        points="59,108 95.5,145.4 70,160 59,153.7"
        fill="url(#rtable-symbol-grad)"
      />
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
          {/* Left: Isolated R-Table Symbol + Cinzel Logotype */}
          <Link
            href="/"
            aria-label="R-Table Home"
            onClick={() => setMobileOpen(false)}
            className="group inline-flex items-center gap-3 shrink-0"
          >
            <RTableEmblem size={34} />
            <span className="font-display font-bold text-xl tracking-[0.08em] text-text-starlight group-hover:text-accent-gold transition-colors leading-none">
              R-Table
            </span>
          </Link>

          {/* Center: 5 Navigation Links with Golden Diamond Active Marker */}
          <nav
            aria-label="Navigazione principale"
            className="hidden md:flex items-center gap-5 lg:gap-7"
          >
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-2 text-sm tracking-[0.04em] whitespace-nowrap transition-colors ${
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

          {/* Right: Instagram, YouTube, Tipeee + Mobile Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <SocialButtons variant="header" />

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
            className="fixed inset-0 z-50 md:hidden bg-bg-void flex flex-col"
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
                <RTableEmblem size={32} />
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

              <SocialButtons
                variant="drawer"
                onNavigate={() => setMobileOpen(false)}
              />
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
