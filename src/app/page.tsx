import Link from "next/link";
import { ArrowRight, BookOpen, GraduationCap } from "lucide-react";
import { AstralBackdrop } from "@/components/ui/AstralBackdrop";
import { ArcaneCard } from "@/components/ui/ArcaneCard";
import { CelestialDivider } from "@/components/ui/CelestialDivider";
import { Button } from "@/components/ui/Button";
import { HeroAnimated } from "@/components/modules/HeroAnimated";
import { CampaignShowcase } from "@/components/modules/CampaignShowcase";
import { ToolGrid } from "@/components/modules/ToolGrid";
import { NewsletterPortal } from "@/components/modules/NewsletterPortal";
import {
  campaigns,
  getFeaturedTools,
  getLatestEpisode,
  projectsData,
} from "@/lib/data";

export default function HomePage() {
  const featuredTools = getFeaturedTools();
  const latestEpisode = getLatestEpisode();

  return (
    <div className="space-y-20 md:space-y-28">
      {/* 1. IMMERSIVE ANIMATED HERO + LATEST EPISODE PORTAL */}
      <HeroAnimated latestEpisode={latestEpisode} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20 md:space-y-28">
        {/* 2. LE CRONACHE (Alternating Editorial Bands) */}
        <section aria-labelledby="cronache-heading" className="space-y-12">
          <CelestialDivider label="Capitolo I" />

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div className="space-y-2.5 max-w-2xl">
              <p className="astral-label text-accent-aether">Le Cronache</p>
              <h2 id="cronache-heading">Campagne Giocate su YouTube</h2>
              <p className="text-text-mist text-base leading-relaxed">
                Stagioni curate dall&apos;inizio alla fine, tra oscure cattedrali
                arcane, rotte stellari dimenticate e arcipelaghi sospesi
                nell&apos;etere.
              </p>
            </div>

            <Link
              href="/campagne"
              className="group inline-flex items-center gap-2 font-display text-sm font-semibold tracking-[0.06em] text-accent-gold hover:text-text-starlight transition-colors shrink-0"
            >
              <span>Esplora tutte le Cronache</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </Link>
          </div>

          <CampaignShowcase campaigns={campaigns} />
        </section>

        {/* 3. LA FUCINA (Featured Tools) */}
        <section
          aria-labelledby="fucina-heading"
          className="relative space-y-12"
        >
          <CelestialDivider label="Capitolo II" />

          <div className="relative">
            <AstralBackdrop variant="section" className="-inset-x-8 -inset-y-10" />

            <div className="relative z-10 space-y-10">
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                <div className="space-y-2.5 max-w-2xl">
                  <p className="astral-label text-accent-gold">La Fucina</p>
                  <h2 id="fucina-heading">Strumenti Forgiati per il Tavolo</h2>
                  <p className="text-text-mist text-base leading-relaxed">
                    Generatori interattivi, schede illustrate e oracoli d66
                    gratuiti per accendere l&apos;improvvisazione durante le tue
                    sessioni.
                  </p>
                </div>

                <Link
                  href="/tools"
                  className="group inline-flex items-center gap-2 font-display text-sm font-semibold tracking-[0.06em] text-accent-aether hover:text-text-starlight transition-colors shrink-0"
                >
                  <span>Apri tutta la Fucina</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.5}
                  />
                </Link>
              </div>

              <ToolGrid tools={featuredTools} />
            </div>
          </div>
        </section>

        {/* 4. MONDI FUTURI (Editoria & Percorsi Educativi) */}
        <section aria-labelledby="mondi-futuri-heading" className="space-y-12">
          <CelestialDivider label="Capitolo III" />

          <div className="text-center max-w-2xl mx-auto space-y-3">
            <p className="astral-label text-accent-aether">Mondi Futuri</p>
            <h2 id="mondi-futuri-heading">Oltre lo Schermo, Verso Nuovi Orizzonti</h2>
            <p className="text-text-mist text-base leading-relaxed">
              Le storie e gli strumenti nati al tavolo di R-Table stanno
              prendendo corpo in pubblicazioni originali e percorsi educativi
              aperti a scuole, biblioteche ed eventi.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Panel 1: Tomi & Pubblicazioni (Gold Aura) */}
            <ArcaneCard
              aura="gold"
              padding="lg"
              className="flex flex-col justify-between gap-7 overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(226, 179, 84, 0.22), transparent 70%)",
                }}
              />

              <div className="relative z-10 space-y-5">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-accent-gold/50 bg-accent-gold/12 text-accent-gold">
                  <BookOpen className="h-5 w-5" strokeWidth={1.5} />
                </div>

                <div className="space-y-2">
                  <p className="astral-label text-accent-gold">
                    Linea Editoriale Indipendente
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-text-starlight">
                    Tomi &amp; Pubblicazioni R-Table
                  </h3>
                </div>

                <p className="text-text-mist text-base leading-relaxed">
                  Manuali illustrati, atlanti di ambientazione e antologie di
                  scenari pronti al tavolo: volumi curati come manufatti da
                  collezione ma progettati per essere giocati subito.
                </p>

                <ul className="space-y-2.5 pt-2 border-t border-border-celestial/70">
                  {projectsData.publications.map((pub) => (
                    <li
                      key={pub.id}
                      className="flex items-center justify-between gap-3 text-sm"
                    >
                      <span className="text-text-starlight/90 truncate">
                        {pub.title}
                      </span>
                      <span className="astral-label text-[10px] text-accent-gold shrink-0">
                        {pub.phase}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10">
                <Button href="/progetti#editoria" variant="primary" size="md">
                  <span>Esplora le Pubblicazioni</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Button>
              </div>
            </ArcaneCard>

            {/* Panel 2: Accademia & Progetti Educativi (Aether Aura) */}
            <ArcaneCard
              aura="aether"
              padding="lg"
              className="flex flex-col justify-between gap-7 overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(56, 214, 196, 0.22), transparent 70%)",
                }}
              />

              <div className="relative z-10 space-y-5">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-accent-aether/50 bg-accent-aether/12 text-accent-aether">
                  <GraduationCap className="h-5 w-5" strokeWidth={1.5} />
                </div>

                <div className="space-y-2">
                  <p className="astral-label text-accent-aether">
                    Scuole, Biblioteche &amp; Festival
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-text-starlight">
                    Accademia &amp; Progetti Educativi
                  </h3>
                </div>

                <p className="text-text-mist text-base leading-relaxed">
                  Portiamo il gioco di ruolo nelle scuole superiori, nelle
                  biblioteche e negli eventi culturali come laboratorio di
                  ascolto attivo, collaborazione e narrazione condivisa.
                </p>

                <ul className="space-y-2.5 pt-2 border-t border-border-celestial/70">
                  {projectsData.educational.map((path) => (
                    <li
                      key={path.id}
                      className="flex items-center justify-between gap-3 text-sm"
                    >
                      <span className="text-text-starlight/90 truncate">
                        {path.title}
                      </span>
                      <span className="astral-label text-[10px] text-accent-aether shrink-0">
                        {path.emblem}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10">
                <Button href="/progetti#educazione" variant="secondary" size="md">
                  <span>Scopri i Percorsi Formativi</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Button>
              </div>
            </ArcaneCard>
          </div>
        </section>

        {/* 5. CHIAMATA ALLA TAVOLA (Newsletter Portal) */}
        <div className="space-y-12">
          <CelestialDivider />
          <NewsletterPortal />
        </div>
      </div>
    </div>
  );
}
