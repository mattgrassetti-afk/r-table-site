import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CelestialDivider } from "@/components/ui/CelestialDivider";
import { RTableEmblem } from "@/components/layout/Navbar";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/campagne", label: "Campagne" },
  { href: "/tools", label: "La Fucina" },
  { href: "/progetti", label: "Mondi Futuri" },
  { href: "/collettivo", label: "La Tavola" },
];

const socials = [
  { href: "https://www.youtube.com", label: "YouTube", note: "Cronache & Actual Play" },
  { href: "https://www.instagram.com", label: "Instagram", note: "Atlanti & Retroscena" },
  { href: "https://discord.com", label: "Discord", note: "Community & Playtest" },
  { href: "https://itch.io", label: "Itch.io", note: "Schede & Oracoli" },
];

export function Footer() {
  return (
    <footer className="relative mt-24 pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <CelestialDivider className="mb-12" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10">
          {/* Brand & Identity */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <RTableEmblem size={30} />
              <span className="font-display font-bold text-xl tracking-[0.08em] text-text-starlight">
                R-Table
              </span>
            </Link>
            <p className="text-sm md:text-base text-text-mist max-w-[44ch] leading-relaxed">
              Collettivo italiano dedicato ai Giochi di Ruolo tra fantasy e
              fantascienza. Raccontiamo cronache su YouTube, forgiamo strumenti
              gratuiti per il tavolo e disegniamo mondi per l&apos;editoria e le
              scuole.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="astral-label text-accent-gold">Rotte dell&apos;Atlante</h3>
            <ul className="space-y-2.5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-text-mist hover:text-text-starlight transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="astral-label text-accent-aether">Canali Astrali</h3>
            <ul className="space-y-2">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-lg border border-border-celestial/70 bg-bg-nebula/50 px-3.5 py-2.5 transition-all hover:border-accent-aether/55 hover:bg-bg-panel/70"
                  >
                    <div>
                      <span className="text-sm font-medium text-text-starlight group-hover:text-accent-aether transition-colors">
                        {social.label}
                      </span>
                      <span className="ml-2.5 text-xs text-text-mist">
                        {social.note}
                      </span>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 text-text-mist group-hover:text-accent-aether shrink-0"
                      strokeWidth={1.5}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border-celestial/60 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-text-mist">
          <p>© 2026 R-Table — Mondi di Ruolo, Campagne e Strumenti.</p>
          <p className="astral-label text-[10px] text-text-mist/80">
            Fucina aperta in licenza CC BY-SA 4.0
          </p>
        </div>
      </div>
    </footer>
  );
}
