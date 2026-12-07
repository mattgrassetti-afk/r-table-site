import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
  ExternalLink,
  Film,
  Sparkles,
} from "lucide-react";
import { AstralBackdrop } from "@/components/ui/AstralBackdrop";
import { ArcaneCard } from "@/components/ui/ArcaneCard";
import { Badge } from "@/components/ui/Badge";
import { CelestialDivider } from "@/components/ui/CelestialDivider";
import { getCampaignStatusVariant } from "@/components/modules/CampaignShowcase";
import { NpcGenerator } from "@/components/modules/NpcGenerator";
import { ToolDownloadPanel } from "@/components/modules/ToolDownloadPanel";
import {
  campaignTaxonomy,
  getCampaignBySlug,
  getToolBySlug,
  tools,
} from "@/lib/data";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    return { title: "Strumento non trovato" };
  }

  return {
    title: tool.title,
    description: tool.shortDescription,
  };
}

export default async function ToolDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  const relatedCampaign = getCampaignBySlug(tool.relatedCampaignSlug);

  return (
    <div className="space-y-12">
      {/* Atmospheric Header */}
      <section className="relative overflow-hidden pt-10 pb-8 md:pt-14 md:pb-10">
        <AstralBackdrop variant="section" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            href="/tools"
            className="inline-flex items-center gap-2 astral-label text-text-mist hover:text-accent-aether transition-colors"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            <span>Torna alla Fucina</span>
          </Link>

          <div className="space-y-4 max-w-4xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge
                variant={tool.type === "interactive" ? "aether" : "gold"}
              >
                {tool.format}
              </Badge>
              <Badge variant="subtle">{tool.version}</Badge>
              {tool.tags.map((tag) => (
                <Badge key={tag} variant="subtle">
                  {tag}
                </Badge>
              ))}
            </div>

            <h1 className="text-gold-gradient">{tool.title}</h1>

            <p className="text-base md:text-lg text-text-mist max-w-[65ch] leading-relaxed">
              {tool.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-y border-border-celestial/70 py-4 text-sm">
            <div className="flex items-center gap-2 text-text-starlight">
              <Compass className="h-4 w-4 text-accent-gold" strokeWidth={1.5} />
              <span className="text-text-mist">Sistema:</span>
              <span className="font-medium">{tool.system}</span>
            </div>
            <div className="flex items-center gap-2 text-text-starlight">
              <Sparkles className="h-4 w-4 text-accent-aether" strokeWidth={1.5} />
              <span className="text-text-mist">Crediti:</span>
              <span className="font-medium">{tool.credits}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Interactive Tool or Download Material */}
        <section aria-label="Area operativa dello strumento">
          {tool.type === "interactive" &&
          tool.slug === "generatore-png-rapidi" ? (
            <NpcGenerator />
          ) : tool.type === "interactive" ? (
            <ArcaneCard
              interactive={false}
              aura="aether"
              padding="lg"
              className="space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-celestial/70 pb-4">
                <div className="flex items-center gap-2.5 astral-label text-accent-aether">
                  <Sparkles className="h-4 w-4" strokeWidth={1.5} />
                  <span>Web Tool Interattivo · {tool.version}</span>
                </div>
                {tool.interactiveUrl && (
                  <a
                    href={tool.interactiveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-accent-gold text-bg-void font-display font-semibold tracking-[0.05em] px-4 py-2 text-xs sm:text-sm hover:bg-[#ecc065] transition-colors"
                  >
                    <span>Apri Strumento</span>
                    <ExternalLink className="h-4 w-4" strokeWidth={1.5} />
                  </a>
                )}
              </div>
              <p className="text-sm sm:text-base text-text-mist leading-relaxed">
                {tool.shortDescription}
              </p>
              {tool.includedContents && tool.includedContents.length > 0 && (
                <ul className="space-y-2 pt-2">
                  {tool.includedContents.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-text-starlight/90"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 rotate-45 bg-accent-aether shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </ArcaneCard>
          ) : (
            <ToolDownloadPanel
              title={tool.title}
              fileName={tool.downloadFileName ?? `${tool.slug}.pdf`}
              fileSize={tool.fileSize ?? "1.2 MB (PDF A4)"}
              version={tool.version}
              downloadUrl={tool.downloadUrl}
              includedContents={tool.includedContents ?? []}
            />
          )}
        </section>

        <CelestialDivider />

        {/* Session Guide + Linked Chronicle */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <ArcaneCard
            interactive={false}
            aura="aether"
            padding="lg"
            className="lg:col-span-7 space-y-5"
          >
            <div className="flex items-center gap-2.5 border-b border-border-celestial/70 pb-4">
              <BookOpen
                className="h-5 w-5 text-accent-aether"
                strokeWidth={1.5}
              />
              <h2 className="font-display text-2xl font-semibold text-text-starlight">
                Come Usarlo Durante la Sessione
              </h2>
            </div>

            <ol className="space-y-4">
              {tool.sessionGuide.map((step, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-accent-gold/55 bg-accent-gold/12 font-display text-xs font-semibold text-accent-gold mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-sm sm:text-base text-text-starlight/90 leading-relaxed">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </ArcaneCard>

          {relatedCampaign && (
            <ArcaneCard
              aura={relatedCampaign.aura}
              padding="lg"
              className="lg:col-span-5 space-y-5"
            >
              <div className="flex items-center justify-between gap-2 border-b border-border-celestial/70 pb-4">
                <div className="flex items-center gap-2 astral-label text-accent-gold">
                  <Film className="h-4 w-4" strokeWidth={1.5} />
                  <span>Usato in Questa Cronaca</span>
                </div>
                <Badge
                  variant={getCampaignStatusVariant(
                    relatedCampaign.status,
                    campaignTaxonomy.statuses
                  )}
                >
                  {relatedCampaign.status}
                </Badge>
              </div>

              <div className="aspect-video w-full overflow-hidden rounded-xl border border-border-celestial">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={relatedCampaign.coverImage}
                  alt={`Copertina ${relatedCampaign.title}`}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="space-y-2">
                <p className="astral-label text-accent-aether">
                  {relatedCampaign.atmosphere}
                </p>
                <h3 className="font-display text-xl font-semibold text-text-starlight">
                  {relatedCampaign.title}
                </h3>
                <p className="text-sm text-text-mist leading-relaxed">
                  {relatedCampaign.subtitle}
                </p>
              </div>

              <Link
                href={`/campagne/${relatedCampaign.slug}`}
                className="group/link inline-flex items-center gap-2 font-display text-sm font-semibold tracking-[0.06em] text-accent-gold hover:text-text-starlight transition-colors"
              >
                <span>Entra nella Campagna</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1"
                  strokeWidth={1.5}
                />
              </Link>
            </ArcaneCard>
          )}
        </div>
      </div>
    </div>
  );
}
