"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Compass, FileText, Sparkles } from "lucide-react";
import { AstralBackdrop } from "@/components/ui/AstralBackdrop";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { LiteYouTubeEmbed } from "@/components/modules/LiteYouTubeEmbed";
import tavolaRaw from "@/data/tavola.json";
import type { TavolaContent } from "@/types/content";

export interface LatestEpisodeInfo {
  number: number;
  title: string;
  videoId: string;
  duration: string;
  publishedAt: string;
  summary: string;
  campaignSlug: string;
  campaignTitle: string;
  chronicleNumber: string;
  system: string;
  atmosphere: string;
}

const homeConfig = (tavolaRaw as TavolaContent).home;

export function HeroAnimated({
  latestEpisode,
}: {
  latestEpisode?: LatestEpisodeInfo;
}) {
  return (
    <section
      aria-label="Presentazione R-Table"
      className="relative overflow-hidden pt-14 pb-16 md:pt-20 md:pb-24"
    >
      {/* Slow-fade Tarot Arcana Orbit & Cosmic Glow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="pointer-events-none absolute inset-0"
      >
        <AstralBackdrop variant="hero" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        {/* Title & Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.14, ease: "easeOut" }}
          className="space-y-5 max-w-4xl"
        >
          <p className="astral-label text-accent-aether">
            {homeConfig.heroEyebrow}
          </p>

          <h1 className="text-gold-gradient drop-shadow-[0_4px_24px_rgba(226,179,84,0.16)]">
            {homeConfig.heroTitle}
          </h1>

          <p className="mx-auto max-w-[60ch] text-base sm:text-lg md:text-xl text-text-mist font-light leading-relaxed">
            {homeConfig.heroSubtitlePrefix}
            <strong className="font-medium text-text-starlight">
              {homeConfig.heroBrandHighlight}
            </strong>
            {homeConfig.heroSubtitleSuffix}
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.32, ease: "easeOut" }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <Button href="/campagne" variant="primary" size="lg">
            <Compass className="h-4 w-4" strokeWidth={1.5} />
            Scopri le Campagne
          </Button>
          <Button href="/tools" variant="secondary" size="lg">
            <Sparkles className="h-4 w-4" strokeWidth={1.5} />
            Esplora la Fucina
          </Button>
        </motion.div>

        {/* Widescreen Cinematic Latest Episode Portal */}
        {latestEpisode && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.48, ease: "easeOut" }}
            className="mt-14 w-full max-w-4xl"
          >
            <div className="relative rounded-2xl p-[1px] bg-gradient-to-b from-accent-aether/45 via-border-celestial to-accent-gold/35 shadow-[0_0_50px_rgba(56,214,196,0.12)]">
              <div className="rounded-2xl bg-bg-nebula/90 backdrop-blur-md p-4 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 text-left">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Badge variant="aether-live">Ultimo Episodio</Badge>
                    <span className="text-xs sm:text-sm text-text-mist">
                      {latestEpisode.campaignTitle}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-4">
                    <Link
                      href={`/campagne/${latestEpisode.campaignSlug}/episodi/${latestEpisode.number}`}
                      className="inline-flex items-center gap-1.5 astral-label text-accent-aether hover:text-text-starlight transition-colors"
                    >
                      <FileText className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>Scheda Episodio</span>
                    </Link>
                    <Link
                      href={`/campagne/${latestEpisode.campaignSlug}`}
                      className="inline-flex items-center gap-1.5 astral-label text-accent-gold hover:text-text-starlight transition-colors"
                    >
                      <span>Apri la Cronaca</span>
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </Link>
                  </div>
                </div>

                <LiteYouTubeEmbed
                  videoId={latestEpisode.videoId}
                  title={latestEpisode.title}
                  chronicleLabel={`${latestEpisode.chronicleNumber} · ${latestEpisode.campaignTitle}`}
                  duration={latestEpisode.duration}
                />

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-left pt-1">
                  <div>
                    <h2 className="font-display text-lg sm:text-xl font-semibold text-text-starlight tracking-[0.02em]">
                      <Link
                        href={`/campagne/${latestEpisode.campaignSlug}/episodi/${latestEpisode.number}`}
                        className="hover:text-accent-gold transition-colors"
                      >
                        {latestEpisode.title}
                      </Link>
                    </h2>
                    <p className="text-sm text-text-mist mt-1 max-w-[62ch]">
                      {latestEpisode.summary}
                    </p>
                  </div>
                  <span className="astral-label text-text-mist/80 shrink-0 self-start sm:self-center">
                    {latestEpisode.system}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
