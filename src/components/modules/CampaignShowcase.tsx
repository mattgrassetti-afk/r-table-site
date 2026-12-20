import Link from "next/link";
import { ArrowRight, Compass, Film } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { getCoverImageStyle } from "@/lib/cover-framing";
import type {
  Campaign,
  CampaignBadgeVariant,
  CampaignStatus,
  CampaignStatusOption,
} from "@/types/content";

export interface CampaignShowcaseProps {
  campaigns: Campaign[];
  statusOptions?: CampaignStatusOption[];
}

export function getCampaignStatusVariant(
  status: CampaignStatus,
  statusOptions?: CampaignStatusOption[]
): CampaignBadgeVariant {
  const configured = statusOptions?.find(
    (opt) => opt.label.toLowerCase() === status.toLowerCase()
  );
  if (configured) return configured.variant;

  switch (status) {
    case "In corso":
      return "aether-live";
    case "Conclusa":
      return "gold-done";
    case "In arrivo":
      return "arcane-upcoming";
    default:
      return "aether";
  }
}

export function CampaignShowcase({
  campaigns,
  statusOptions,
}: CampaignShowcaseProps) {
  return (
    <div className="space-y-16 md:space-y-24">
      {campaigns.map((campaign, index) => {
        const isReversed = index % 2 === 1;
        const statusVariant = getCampaignStatusVariant(
          campaign.status,
          statusOptions
        );

        const aura = campaign.aura ?? "gold";
        const glowClass =
          aura === "gold"
            ? "hover:border-accent-gold/55 hover:shadow-[0_0_32px_rgba(226,179,84,0.16)]"
            : aura === "aether"
            ? "hover:border-accent-aether/55 hover:shadow-[0_0_32px_rgba(56,214,196,0.16)]"
            : "hover:border-accent-arcane/55 hover:shadow-[0_0_32px_rgba(139,92,246,0.18)]";

        return (
          <article
            key={campaign.slug}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            {/* Large Framed Cover Illustration */}
            <Link
              href={`/campagne/${campaign.slug}`}
              className={`group relative block lg:col-span-7 overflow-hidden rounded-2xl border border-border-celestial bg-bg-nebula/80 transition-all duration-300 ${glowClass} ${
                isReversed ? "lg:order-2" : "lg:order-1"
              }`}
            >
              <div className="aspect-video w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={campaign.coverImage}
                  alt={`Illustrazione della campagna ${campaign.title}`}
                  style={getCoverImageStyle({
                    position: campaign.coverPosition,
                    zoom: campaign.coverZoom,
                    fit: campaign.coverFit,
                  })}
                  className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg-void/70 via-transparent to-transparent"
              />
              <div className="absolute left-4 top-4 flex items-center gap-2">
                <Badge variant={statusVariant}>{campaign.status}</Badge>
              </div>
              <div className="absolute right-4 bottom-4">
                <span className="astral-label rounded-full border border-border-celestial bg-bg-void/75 px-3 py-1 text-text-starlight backdrop-blur-sm">
                  {campaign.chronicleNumber}
                </span>
              </div>
            </Link>

            {/* Narrative Story & Details */}
            <div
              className={`lg:col-span-5 space-y-5 ${
                isReversed ? "lg:order-1 lg:pr-2" : "lg:order-2 lg:pl-2"
              }`}
            >
              <div className="space-y-2.5">
                <p className="astral-label text-accent-aether">
                  {campaign.atmosphere}
                </p>

                <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.03em] text-text-starlight leading-snug">
                  <Link
                    href={`/campagne/${campaign.slug}`}
                    className="hover:text-accent-gold transition-colors"
                  >
                    {campaign.title}
                  </Link>
                </h3>
              </div>

              <p className="text-text-mist text-base leading-relaxed">
                {campaign.synopsis}
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-border-celestial/70 py-3.5 text-sm text-text-starlight/90">
                <span className="inline-flex items-center gap-2">
                  <Compass
                    className="h-4 w-4 text-accent-gold"
                    strokeWidth={1.5}
                  />
                  <span>{campaign.system}</span>
                </span>
                <span className="inline-flex items-center gap-2 text-text-mist">
                  <Film
                    className="h-4 w-4 text-accent-aether"
                    strokeWidth={1.5}
                  />
                  <span>
                    {campaign.episodesCount > 0
                      ? `${campaign.episodesCount} episodi`
                      : "Prossimamente"}
                  </span>
                </span>
              </div>

              <div className="pt-1">
                <Link
                  href={`/campagne/${campaign.slug}`}
                  className="group/link inline-flex items-center gap-2.5 font-display text-sm font-semibold tracking-[0.06em] text-accent-gold hover:text-text-starlight transition-colors"
                >
                  <span>Entra nella Campagna</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1"
                    strokeWidth={1.5}
                  />
                </Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
