import Link from "next/link";
import { CelestialDivider } from "@/components/ui/CelestialDivider";
import { RTableEmblem } from "@/components/layout/Navbar";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/campagne", label: "Campagne" },
  { href: "/tools", label: "La Fucina" },
  { href: "/progetti", label: "Progetti" },
  { href: "/collettivo", label: "La Tavola" },
];

export function Footer() {
  return (
    <footer className="relative mt-24 pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <CelestialDivider className="mb-12" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 items-start">
          {/* Brand & Identity */}
          <div className="md:col-span-7 space-y-4">
            <Link href="/" className="group inline-flex items-center gap-3">
              <RTableEmblem size={32} />
              <span className="font-display font-bold text-xl tracking-[0.08em] text-text-starlight">
                R-Table
              </span>
            </Link>
            <p className="text-sm md:text-base text-text-mist max-w-[46ch] leading-relaxed">
              Collettivo italiano dedicato ai Giochi di Ruolo: raccontiamo
              storie al tavolo, forgiamo strumenti gratuiti per chi gioca e
              costruiamo nuovi orizzonti narrativi.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-5 md:justify-self-end space-y-4">
            <h3 className="astral-label text-accent-gold">Esplora R-Table</h3>
            <ul className="grid grid-cols-2 sm:flex sm:flex-wrap gap-x-7 gap-y-2.5">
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
