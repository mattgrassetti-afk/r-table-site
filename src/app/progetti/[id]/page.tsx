import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  Layers,
  Sparkles,
} from "lucide-react";
import { AstralBackdrop } from "@/components/ui/AstralBackdrop";
import { ArcaneCard } from "@/components/ui/ArcaneCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { getProjectById, projects } from "@/lib/data";
import type { ProjectPhase } from "@/types/content";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) {
    return { title: "Progetto non trovato" };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

function getPhaseVariant(phase: ProjectPhase) {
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

export default async function ProjectDetailPage({ params }: PageProps) {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) {
    notFound();
  }

  return (
    <div className="space-y-14">
      {/* Header */}
      <section className="relative overflow-hidden pt-10 pb-8 md:pt-14 md:pb-12 border-b border-border-celestial/60">
        <AstralBackdrop variant="section" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            href="/progetti"
            className="inline-flex items-center gap-2 astral-label text-text-mist hover:text-accent-aether transition-colors"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            <span>Torna ai Progetti</span>
          </Link>

          <div className="space-y-4 max-w-4xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="gold">{project.emblem}</Badge>
              <Badge variant="subtle">{project.category}</Badge>
              <Badge variant={getPhaseVariant(project.phase)}>
                {project.phase}
              </Badge>
            </div>

            <h1 className="text-gold-gradient">{project.title}</h1>
            <p className="text-sm sm:text-base text-accent-aether/90">
              {project.format}
            </p>
            <p className="text-base md:text-lg text-text-mist max-w-[65ch] leading-relaxed">
              {project.longDescription}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-border-celestial/70 pt-5 text-sm">
            <span className="inline-flex items-center gap-2 text-text-starlight">
              <Compass className="h-4 w-4 text-accent-gold" strokeWidth={1.5} />
              <span className="text-text-mist">Sistema:</span>
              <span className="font-medium">{project.system}</span>
            </span>
            <span className="inline-flex items-center gap-2 text-text-starlight">
              <Calendar className="h-4 w-4 text-accent-aether" strokeWidth={1.5} />
              <span className="text-text-mist">Orizzonte:</span>
              <span className="font-medium">{project.targetRelease}</span>
            </span>
          </div>
        </div>
      </section>

      {/* Content Grid */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-14 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 cols: Highlights & Roadmap */}
          <div className="lg:col-span-7 space-y-8">
            <ArcaneCard
              interactive={false}
              aura={project.aura}
              padding="lg"
              className="space-y-5"
            >
              <div className="flex items-center gap-2 astral-label text-accent-gold">
                <Sparkles className="h-4 w-4" strokeWidth={1.5} />
                <span>Cosa Troverai nel Progetto</span>
              </div>
              <ul className="space-y-3">
                {project.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-base text-text-starlight/90"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-2 w-2 rotate-45 bg-accent-gold shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </ArcaneCard>

            <ArcaneCard
              interactive={false}
              aura="aether"
              padding="lg"
              className="space-y-6"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 astral-label text-accent-aether">
                  <Layers className="h-4 w-4" strokeWidth={1.5} />
                  <span>Roadmap di Sviluppo</span>
                </div>
                <span className="text-sm font-semibold text-accent-gold">
                  {project.progress}%
                </span>
              </div>

              <div
                className="h-2.5 w-full rounded-full bg-bg-void/80 border border-border-celestial overflow-hidden"
                role="progressbar"
                aria-valuenow={project.progress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`Avanzamento ${project.title}`}
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-accent-aether to-accent-gold"
                  style={{ width: `${project.progress}%` }}
                />
              </div>

              <ol className="space-y-3.5">
                {project.roadmap.map((step) => {
                  const isDone = step.status === "completata";
                  const isCurrent = step.status === "in_corso";

                  return (
                    <li
                      key={step.phase}
                      className="flex items-start gap-3.5 rounded-xl border border-border-celestial/70 bg-bg-void/55 p-4"
                    >
                      {isDone ? (
                        <CheckCircle2
                          className="h-5 w-5 text-accent-aether shrink-0 mt-0.5"
                          strokeWidth={1.5}
                        />
                      ) : (
                        <Clock
                          className={`h-5 w-5 shrink-0 mt-0.5 ${
                            isCurrent ? "text-accent-gold" : "text-text-mist/60"
                          }`}
                          strokeWidth={1.5}
                        />
                      )}

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="astral-label text-[10px] text-text-mist">
                            {step.phase}
                          </span>
                          <span
                            className={`astral-label text-[10px] ${
                              isDone
                                ? "text-accent-aether"
                                : isCurrent
                                ? "text-accent-gold"
                                : "text-text-mist/70"
                            }`}
                          >
                            {isDone
                              ? "Completata"
                              : isCurrent
                              ? "In corso"
                              : "Prossimamente"}
                          </span>
                        </div>
                        <p className="text-sm sm:text-base font-medium text-text-starlight mt-0.5">
                          {step.title}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </ArcaneCard>
          </div>

          {/* Right 5 cols: Specs & CTA */}
          <div className="lg:col-span-5 space-y-7">
            <ArcaneCard
              interactive={false}
              aura="gold"
              padding="md"
              className="space-y-4"
            >
              <div className="astral-label text-accent-gold border-b border-border-celestial/70 pb-3">
                Scheda Tecnica
              </div>
              <dl className="grid grid-cols-1 gap-3">
                {project.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-xl border border-border-celestial/75 bg-bg-void/60 p-3.5"
                  >
                    <dt className="astral-label text-[10px] text-text-mist/85">
                      {spec.label}
                    </dt>
                    <dd className="text-sm font-medium text-text-starlight mt-1">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </ArcaneCard>

            <ArcaneCard
              interactive={false}
              aura="aether"
              padding="md"
              className="space-y-4"
            >
              <p className="astral-label text-accent-aether">
                Partecipa o Proponi un&apos;Idea
              </p>
              <h2 className="font-display text-xl font-semibold text-text-starlight">
                Vuoi saperne di più o collaborare su questo progetto?
              </h2>
              <p className="text-sm text-text-mist leading-relaxed">
                Scrivici dalla sezione La Tavola per proporre playtest, ospitate
                o collaborazioni creative legate a questo cantiere.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Button href="/collettivo#contatti" variant="primary" size="md">
                  <span>Contatta la Tavola</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Button>
                <Button href="/tools" variant="secondary" size="md">
                  <span>Vai alla Fucina</span>
                </Button>
              </div>
            </ArcaneCard>
          </div>
        </div>
      </div>
    </div>
  );
}
