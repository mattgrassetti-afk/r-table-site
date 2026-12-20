import Link from "next/link";
import { ArrowRight, Layers, Sparkles } from "lucide-react";
import { AstralBackdrop } from "@/components/ui/AstralBackdrop";
import { ArcaneCard } from "@/components/ui/ArcaneCard";
import { Badge } from "@/components/ui/Badge";
import { CelestialDivider } from "@/components/ui/CelestialDivider";
import { HeroAnimated } from "@/components/modules/HeroAnimated";
import { CampaignShowcase } from "@/components/modules/CampaignShowcase";
import { ToolGrid } from "@/components/modules/ToolGrid";
import { NewsletterPortal } from "@/components/modules/NewsletterPortal";
import {
  campaigns,
  campaignTaxonomy,
  getFeaturedProjects,
  getFeaturedTools,
  getLatestEpisode,
} from "@/lib/data";
import type { ProjectPhase } from "@/types/content";

function getProjectBadgeVariant(phase: ProjectPhase) {
  switch (phase) {
    case "In Produzione":
      return "gold" as const;
    case "Playtest al Tavolo":
      return "aether" as const;
    case "Attivo":
      return "aether-live" as const;
    case "Ideazione":
      return "arcane" as const;
  }
}

export default function HomePage() {
  const featuredTools = getFeaturedTools();
  const featuredProjects = getFeaturedProjects();
  const latestEpisode = getLatestEpisode();

  return (
    <div className="space-y-20 md:space-y-28">
      {/* 1. IMMERSIVE ANIMATED HERO (TAROT ORBIT) + LATEST EPISODE PORTAL */}
      <HeroAnimated latestEpisode={latestEpisode} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20 md:space-y-28">
        {/* 2. LE CRONACHE */}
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

          <CampaignShowcase
            campaigns={campaigns.slice(0, 3)}
            statusOptions={campaignTaxonomy.statuses}
          />
        </section>

        {/* 3. LA FUCINA */}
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

        {/* 4. PROGETTI (Senza scuole/editoria, card cliccabili dirette verso /progetti/[id]) */}
        <section aria-labelledby="progetti-heading" className="space-y-12">
          <CelestialDivider label="Capitolo III" />

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div className="space-y-2.5 max-w-2xl">
              <p className="astral-label text-accent-aether">Progetti</p>
              <h2 id="progetti-heading">Nuovi Orizzonti al Tavolo</h2>
              <p className="text-text-mist text-base leading-relaxed">
                Manuali agili, raccolte di scenari, tavoli dal vivo e nuovi
                speciali creati attorno alle storie di R-Table.
              </p>
            </div>

            <Link
              href="/progetti"
              className="group inline-flex items-center gap-2 font-display text-sm font-semibold tracking-[0.06em] text-accent-gold hover:text-text-starlight transition-colors shrink-0"
            >
              <span>Esplora tutti i Progetti</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {featuredProjects.map((project) => (
              <Link
                key={project.id}
                href={`/progetti/${project.id}`}
                className="group block h-full"
              >
                <ArcaneCard
                  aura={project.aura ?? "gold"}
                  padding="lg"
                  className="h-full flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2 border-b border-border-celestial/70 pb-3.5">
                      <span className="inline-flex items-center gap-2 astral-label text-accent-gold">
                        <Layers className="h-4 w-4" strokeWidth={1.5} />
                        <span>{project.category}</span>
                      </span>
                      <Badge variant={getProjectBadgeVariant(project.phase)}>
                        {project.phase}
                      </Badge>
                    </div>

                    <h3 className="font-display text-xl font-semibold text-text-starlight group-hover:text-accent-gold transition-colors leading-snug">
                      {project.title}
                    </h3>

                    <p className="text-sm text-text-mist leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="space-y-3 pt-2 border-t border-border-celestial/60">
                    <div className="flex items-center justify-between text-xs text-text-mist">
                      <span className="inline-flex items-center gap-1.5">
                        <Sparkles
                          className="h-3.5 w-3.5 text-accent-aether"
                          strokeWidth={1.5}
                        />
                        <span>{project.targetRelease}</span>
                      </span>
                      <span className="text-accent-gold font-medium">
                        {project.progress}%
                      </span>
                    </div>

                    <div className="inline-flex items-center gap-2 font-display text-sm font-semibold tracking-[0.05em] text-accent-aether group-hover:text-text-starlight transition-colors">
                      <span>Apri Scheda Progetto</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        strokeWidth={1.5}
                      />
                    </div>
                  </div>
                </ArcaneCard>
              </Link>
            ))}
          </div>
        </section>

        {/* 5. SEGUICI & CONTRIBUISCI */}
        <div className="space-y-12">
          <CelestialDivider />
          <NewsletterPortal />
        </div>
      </div>
    </div>
  );
}
