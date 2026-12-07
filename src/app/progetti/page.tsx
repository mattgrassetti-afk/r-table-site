import type { Metadata } from "next";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  Compass,
  GraduationCap,
  Sparkles,
  Users,
} from "lucide-react";
import { AstralBackdrop } from "@/components/ui/AstralBackdrop";
import { ArcaneCard } from "@/components/ui/ArcaneCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CelestialDivider } from "@/components/ui/CelestialDivider";
import { projectsData } from "@/lib/data";
import type { PublicationPhase } from "@/types/content";

export const metadata: Metadata = {
  title: "Mondi Futuri — Editoria & Educazione",
  description:
    "La crescita di R-Table tra casa editrice indipendente di giochi di ruolo, scuole, biblioteche e collaborazioni commerciali.",
};

function getPhaseVariant(phase: PublicationPhase) {
  switch (phase) {
    case "Edizione":
      return "gold" as const;
    case "Playtest al Tavolo":
      return "aether" as const;
    case "Ideazione":
      return "arcane" as const;
  }
}

export default function ProgettiPage() {
  return (
    <div className="space-y-16">
      {/* Atmospheric Page Header */}
      <section className="relative overflow-hidden pt-12 pb-8 md:pt-16 md:pb-10">
        <AstralBackdrop variant="section" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="gold">Mondi Futuri</Badge>
            <Badge variant="aether">Editoria &amp; Percorsi Educativi</Badge>
          </div>
          <h1 className="text-gold-gradient max-w-3xl">
            Dalla Tavola ai Volumi e alle Aule
          </h1>
          <p className="text-text-mist max-w-[64ch] text-base md:text-lg leading-relaxed">
            R-Table sta crescendo in due direzioni complementari: una linea
            editoriale originale per portare i nostri mondi su carta e una
            proposta educativa e culturale dedicata a scuole, biblioteche e
            partner.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* CHAPTER 1: CASA EDITRICE & PUBBLICAZIONI */}
        <section id="editoria" className="scroll-mt-24 space-y-10">
          <CelestialDivider label="Capitolo I · Editoria" />

          <div className="space-y-2.5 max-w-2xl">
            <p className="astral-label text-accent-gold">
              Casa Editrice &amp; Pubblicazioni
            </p>
            <h2>Manuali, Atlanti &amp; Ambientazioni Originali</h2>
            <p className="text-text-mist text-base leading-relaxed">
              Ogni volume nasce da mesi di sessioni vere al tavolo e viene
              progettato per unire il fascino del libro illustrato alla
              praticità della consultazione in gioco.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projectsData.publications.map((pub) => (
              <ArcaneCard
                key={pub.id}
                aura="gold"
                padding="lg"
                className="flex flex-col justify-between gap-6"
              >
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-celestial/70 pb-4">
                    <span className="inline-flex items-center gap-2 astral-label text-accent-gold">
                      <BookOpen className="h-4 w-4" strokeWidth={1.5} />
                      <span>{pub.emblem}</span>
                    </span>
                    <Badge variant={getPhaseVariant(pub.phase)}>
                      {pub.phase}
                    </Badge>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-semibold text-text-starlight">
                      {pub.title}
                    </h3>
                    <p className="text-xs text-text-mist">{pub.format}</p>
                  </div>

                  {/* Phase Progress Bar */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-text-mist">
                      <span className="astral-label text-[10px]">
                        Avanzamento Lavori
                      </span>
                      <span className="text-accent-gold font-medium">
                        {pub.progress}%
                      </span>
                    </div>
                    <div
                      className="h-2 w-full rounded-full bg-bg-void/80 border border-border-celestial overflow-hidden"
                      role="progressbar"
                      aria-valuenow={pub.progress}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`Avanzamento ${pub.title}`}
                    >
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-accent-aether to-accent-gold"
                        style={{ width: `${pub.progress}%` }}
                      />
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-text-mist leading-relaxed">
                    {pub.summary}
                  </p>

                  <ul className="space-y-2.5 pt-2 border-t border-border-celestial/60">
                    {pub.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-text-starlight/90"
                      >
                        <Sparkles
                          className="h-4 w-4 text-accent-gold mt-0.5 shrink-0"
                          strokeWidth={1.5}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-celestial/70 pt-4 text-xs text-text-mist">
                  <span className="inline-flex items-center gap-1.5">
                    <Compass className="h-3.5 w-3.5 text-accent-aether" strokeWidth={1.5} />
                    <span>{pub.system}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-text-starlight">
                    <Calendar className="h-3.5 w-3.5 text-accent-gold" strokeWidth={1.5} />
                    <span>Previsto: {pub.targetRelease}</span>
                  </span>
                </div>
              </ArcaneCard>
            ))}
          </div>
        </section>

        {/* CHAPTER 2: EDUCAZIONE, SCUOLE & COLLABORAZIONI COMMERCIALI */}
        <section id="educazione" className="scroll-mt-24 space-y-10">
          <CelestialDivider label="Capitolo II · Educazione & Partner" />

          <div className="space-y-2.5 max-w-2xl">
            <p className="astral-label text-accent-aether">
              Educazione, Scuole &amp; Collaborazioni Commerciali
            </p>
            <h2>Laboratori Narrativi &amp; Progetti su Misura</h2>
            <p className="text-text-mist text-base leading-relaxed">
              Portiamo il metodo di R-Table fuori dalla nicchia: percorsi
              accreditabili per scuole e biblioteche, oltre a esperienze
              interattive progettate per festival, musei e team aziendali.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projectsData.educational.map((path) => (
              <ArcaneCard
                key={path.id}
                aura="aether"
                padding="lg"
                className="flex flex-col justify-between gap-6"
              >
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-celestial/70 pb-4">
                    <span className="inline-flex items-center gap-2 astral-label text-accent-aether">
                      <GraduationCap className="h-4 w-4" strokeWidth={1.5} />
                      <span>{path.emblem}</span>
                    </span>
                    <Badge variant="subtle">{path.category}</Badge>
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="font-display text-2xl font-semibold text-text-starlight">
                      {path.title}
                    </h3>
                    <p className="text-sm sm:text-base text-text-mist leading-relaxed">
                      {path.summary}
                    </p>
                  </div>

                  <dl className="grid grid-cols-1 gap-3">
                    <div className="rounded-xl border border-border-celestial/80 bg-bg-void/60 p-3.5">
                      <dt className="astral-label text-[10px] text-accent-aether flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span>Destinatari</span>
                      </dt>
                      <dd className="text-sm text-text-starlight mt-1">
                        {path.audience}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-border-celestial/80 bg-bg-void/60 p-3.5">
                      <dt className="astral-label text-[10px] text-accent-gold flex items-center gap-1.5">
                        <Compass className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span>Approccio</span>
                      </dt>
                      <dd className="text-sm text-text-starlight mt-1">
                        {path.approach}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-border-celestial/80 bg-bg-void/60 p-3.5">
                      <dt className="astral-label text-[10px] text-text-mist flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span>Durata</span>
                      </dt>
                      <dd className="text-sm text-text-starlight mt-1">
                        {path.duration}
                      </dd>
                    </div>
                  </dl>

                  <ul className="space-y-2 pt-1">
                    {path.outcomes.map((outcome, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-text-starlight/90"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 rotate-45 bg-accent-aether shrink-0"
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-border-celestial/70">
                  <Button href="/collettivo#contatti" variant="primary" size="md">
                    <span>Proponi un Progetto o Laboratorio</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </Button>
                </div>
              </ArcaneCard>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
