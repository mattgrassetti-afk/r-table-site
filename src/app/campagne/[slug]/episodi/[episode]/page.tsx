import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  Compass,
  MapPin,
  Sparkles,
  Users,
} from "lucide-react";
import { AstralBackdrop } from "@/components/ui/AstralBackdrop";
import { ArcaneCard } from "@/components/ui/ArcaneCard";
import { Badge } from "@/components/ui/Badge";
import { CelestialDivider } from "@/components/ui/CelestialDivider";
import { LiteYouTubeEmbed } from "@/components/modules/LiteYouTubeEmbed";
import { ToolGrid } from "@/components/modules/ToolGrid";
import {
  campaigns,
  getEpisodeFromCampaign,
  getToolsForCampaign,
} from "@/lib/data";

interface PageProps {
  params: Promise<{ slug: string; episode: string }>;
}

export async function generateStaticParams() {
  const params = campaigns.flatMap((campaign) =>
    campaign.episodes.map((ep) => ({
      slug: campaign.slug,
      episode: String(ep.number),
    }))
  );
  if (params.length === 0) return [{ slug: "__empty__", episode: "0" }];
  return params;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug, episode } = await params;
  const data = getEpisodeFromCampaign(slug, Number(episode));

  if (!data) {
    return { title: "Episodio non trovato" };
  }

  return {
    title: `${data.episode.title} — ${data.campaign.title}`,
    description: data.episode.summary,
  };
}

export default async function EpisodeDetailPage({ params }: PageProps) {
  const { slug, episode: episodeParam } = await params;
  const episodeNumber = Number(episodeParam);
  const data = getEpisodeFromCampaign(slug, episodeNumber);

  if (!data) {
    notFound();
  }

  const { campaign, episode } = data;
  const sortedEpisodes = [...campaign.episodes].sort(
    (a, b) => a.number - b.number
  );
  const currentIdx = sortedEpisodes.findIndex(
    (ep) => ep.number === episode.number
  );
  const prevEpisode = currentIdx > 0 ? sortedEpisodes[currentIdx - 1] : null;
  const nextEpisode =
    currentIdx >= 0 && currentIdx < sortedEpisodes.length - 1
      ? sortedEpisodes[currentIdx + 1]
      : null;

  const relatedTools = getToolsForCampaign(campaign.slug);

  return (
    <div className="space-y-16">
      {/* Header & Video Player */}
      <section className="relative overflow-hidden pt-10 pb-8 md:pt-14 md:pb-12 border-b border-border-celestial/60">
        <AstralBackdrop variant="section" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href={`/campagne/${campaign.slug}`}
              className="inline-flex items-center gap-2 astral-label text-text-mist hover:text-accent-aether transition-colors"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
              <span>Torna a {campaign.title}</span>
            </Link>
            <Link
              href="/campagne"
              className="astral-label text-text-mist/80 hover:text-accent-gold transition-colors"
            >
              Tutte le Campagne
            </Link>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="gold">Episodio {episode.number}</Badge>
              <Badge variant="aether">{campaign.chronicleNumber}</Badge>
              <Badge variant="subtle">{campaign.atmosphere}</Badge>
            </div>

            <h1 className="text-gold-gradient text-3xl sm:text-4xl md:text-5xl">
              {episode.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-text-mist">
              <span className="inline-flex items-center gap-2">
                <Calendar className="h-4 w-4 text-accent-gold" strokeWidth={1.5} />
                <span>{episode.publishedAt}</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-accent-aether" strokeWidth={1.5} />
                <span>{episode.duration}</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Compass className="h-4 w-4 text-accent-gold" strokeWidth={1.5} />
                <span>{campaign.system}</span>
              </span>
            </div>
          </div>

          <LiteYouTubeEmbed
            videoId={episode.videoId}
            title={episode.title}
            chronicleLabel={`${campaign.chronicleNumber} · ${campaign.title}`}
            duration={episode.duration}
          />
        </div>
      </section>

      {/* Episode Sheet Details */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 cols: Extended Synopsis & Key Moments */}
          <div className="lg:col-span-7 space-y-8">
            <ArcaneCard
              interactive={false}
              aura={campaign.aura ?? "gold"}
              padding="lg"
              className="space-y-4"
            >
              <div className="flex items-center gap-2 astral-label text-accent-gold">
                <BookOpen className="h-4 w-4" strokeWidth={1.5} />
                <span>Sinossi dell&apos;Episodio</span>
              </div>
              <p className="text-base text-text-starlight/90 leading-relaxed">
                {episode.synopsisLong}
              </p>
            </ArcaneCard>

            <ArcaneCard
              interactive={false}
              aura="aether"
              padding="lg"
              className="space-y-5"
            >
              <div className="flex items-center gap-2 astral-label text-accent-aether">
                <Sparkles className="h-4 w-4" strokeWidth={1.5} />
                <span>Momenti Chiave della Sessione</span>
              </div>

              <ol className="space-y-4">
                {episode.keyMoments.map((moment, idx) => (
                  <li
                    key={idx}
                    className="rounded-xl border border-border-celestial/70 bg-bg-void/55 p-4 space-y-1.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="font-display text-lg font-semibold text-text-starlight">
                        {moment.title}
                      </h2>
                      {moment.time && (
                        <span className="astral-label rounded-full border border-accent-aether/35 bg-accent-aether/10 px-2.5 py-0.5 text-[10px] text-accent-aether">
                          {moment.time}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-text-mist leading-relaxed">
                      {moment.description}
                    </p>
                  </li>
                ))}
              </ol>
            </ArcaneCard>
          </div>

          {/* Right 5 cols: Locations, Characters in Scene, Table Notes */}
          <div className="lg:col-span-5 space-y-7">
            <ArcaneCard
              interactive={false}
              aura="gold"
              padding="md"
              className="space-y-4"
            >
              <div className="flex items-center gap-2 astral-label text-accent-gold border-b border-border-celestial/70 pb-3">
                <Users className="h-4 w-4" strokeWidth={1.5} />
                <span>Protagonisti &amp; PNG in Scena</span>
              </div>
              <ul className="space-y-2.5">
                {episode.charactersInScene.map((ch) => (
                  <li
                    key={ch.name}
                    className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 text-sm border-b border-border-celestial/45 pb-2 last:border-0 last:pb-0"
                  >
                    <span className="font-medium text-text-starlight">
                      {ch.name}
                    </span>
                    <span className="text-xs text-text-mist">{ch.role}</span>
                  </li>
                ))}
              </ul>
            </ArcaneCard>

            <ArcaneCard
              interactive={false}
              aura="aether"
              padding="md"
              className="space-y-4"
            >
              <div className="flex items-center gap-2 astral-label text-accent-aether border-b border-border-celestial/70 pb-3">
                <MapPin className="h-4 w-4" strokeWidth={1.5} />
                <span>Luoghi Esplorati</span>
              </div>
              <ul className="space-y-2">
                {episode.locations.map((loc) => (
                  <li
                    key={loc}
                    className="flex items-center gap-2.5 text-sm text-text-starlight/90"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rotate-45 bg-accent-aether shrink-0"
                    />
                    <span>{loc}</span>
                  </li>
                ))}
              </ul>
            </ArcaneCard>

            <ArcaneCard
              interactive={false}
              aura="arcane"
              padding="md"
              className="space-y-3"
            >
              <div className="flex items-center gap-2 astral-label text-[#C4B5FD]">
                <Compass className="h-4 w-4" strokeWidth={1.5} />
                <span>Note dal Tavolo</span>
              </div>
              <p className="text-sm text-text-mist leading-relaxed">
                {episode.tableNotes}
              </p>
            </ArcaneCard>
          </div>
        </div>

        {/* Prev / Next Episode Navigation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-border-celestial/70">
          {prevEpisode ? (
            <Link
              href={`/campagne/${campaign.slug}/episodi/${prevEpisode.number}`}
              className="group rounded-xl border border-border-celestial bg-bg-nebula/70 p-4 flex items-center gap-3 hover:border-accent-aether/60 transition-colors"
            >
              <ArrowLeft
                className="h-4 w-4 text-accent-aether shrink-0 transition-transform group-hover:-translate-x-1"
                strokeWidth={1.5}
              />
              <div className="min-w-0">
                <p className="astral-label text-[10px] text-text-mist">
                  Episodio Precedente
                </p>
                <p className="font-display text-sm font-semibold text-text-starlight truncate">
                  {prevEpisode.title}
                </p>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextEpisode && (
            <Link
              href={`/campagne/${campaign.slug}/episodi/${nextEpisode.number}`}
              className="group rounded-xl border border-border-celestial bg-bg-nebula/70 p-4 flex items-center justify-between gap-3 hover:border-accent-gold/60 transition-colors sm:text-right"
            >
              <div className="min-w-0 flex-1">
                <p className="astral-label text-[10px] text-text-mist">
                  Episodio Successivo
                </p>
                <p className="font-display text-sm font-semibold text-text-starlight truncate">
                  {nextEpisode.title}
                </p>
              </div>
              <ArrowRight
                className="h-4 w-4 text-accent-gold shrink-0 transition-transform group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </Link>
          )}
        </div>

        {/* Related Fucina Tools */}
        {relatedTools.length > 0 && (
          <section aria-labelledby="tools-episode-heading" className="space-y-8">
            <CelestialDivider label="Dalla Fucina" />
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div className="space-y-1.5">
                <p className="astral-label text-accent-gold">
                  Strumenti Collegati
                </p>
                <h2 id="tools-episode-heading">
                  Strumenti Usati in Questa Campagna
                </h2>
              </div>
              <Link
                href="/tools"
                className="group inline-flex items-center gap-2 font-display text-sm font-semibold tracking-[0.06em] text-accent-aether hover:text-text-starlight transition-colors"
              >
                <span>Apri tutta la Fucina</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </Link>
            </div>
            <ToolGrid tools={relatedTools} />
          </section>
        )}
      </div>
    </div>
  );
}
