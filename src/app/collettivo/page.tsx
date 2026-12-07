import type { Metadata } from "next";
import { Compass, Feather, ScrollText, Shield, Sparkles, Users } from "lucide-react";
import { AstralBackdrop } from "@/components/ui/AstralBackdrop";
import { ArcaneCard } from "@/components/ui/ArcaneCard";
import { Badge } from "@/components/ui/Badge";
import { CelestialDivider } from "@/components/ui/CelestialDivider";
import { CollectiveContactForm } from "@/components/modules/CollectiveContactForm";
import { collectiveMembers, tavola } from "@/lib/data";
import type { ManifestoIconName } from "@/types/content";

export const metadata: Metadata = {
  title: "La Tavola — Chi Siamo & Contatti",
  description:
    "Il manifesto di R-Table, il collettivo intorno al tavolo e il modulo per collaborazioni creative, ospitate ed eventi.",
};

function getManifestoIcon(icon: ManifestoIconName) {
  switch (icon) {
    case "compass":
      return Compass;
    case "feather":
      return Feather;
    case "users":
      return Users;
    case "scroll":
      return ScrollText;
    case "shield":
      return Shield;
    case "sparkles":
    default:
      return Sparkles;
  }
}

function MemberAstralMedallion({
  initials,
  index,
}: {
  initials: string;
  index: number;
}) {
  const accent = index % 2 === 0 ? "#E2B354" : "#38D6C4";
  return (
    <div className="relative flex h-16 w-16 items-center justify-center shrink-0">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      >
        <circle
          cx="32"
          cy="32"
          r="30"
          stroke={accent}
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <polygon
          points="32,6 54,19 54,45 32,58 10,45 10,19"
          fill="#0B0D17"
          stroke={accent}
          strokeOpacity="0.85"
          strokeWidth="1.2"
        />
      </svg>
      <span className="relative z-10 font-display text-base font-semibold tracking-[0.08em] text-text-starlight">
        {initials}
      </span>
    </div>
  );
}

export default function CollettivoPage() {
  return (
    <div className="space-y-16">
      {/* Manifesto Hero */}
      <section className="relative overflow-hidden pt-12 pb-8 md:pt-16 md:pb-12">
        <AstralBackdrop variant="section" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            {tavola.hero.badges.map((badge, idx) => (
              <Badge key={idx} variant={idx % 2 === 0 ? "gold" : "aether"}>
                {badge}
              </Badge>
            ))}
          </div>
          <h1 className="text-gold-gradient max-w-4xl">
            {tavola.hero.title}
          </h1>
          <p className="text-text-mist max-w-[65ch] text-base md:text-lg leading-relaxed">
            <strong className="text-text-starlight font-medium">
              {tavola.hero.introPrefix}
            </strong>{" "}
            {tavola.hero.introSuffix}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Manifesto Pillars */}
        <section
          aria-label="Visione di R-Table"
          className="grid grid-cols-1 md:grid-cols-3 gap-7"
        >
          {tavola.manifestoValues.map((item, idx) => {
            const Icon = getManifestoIcon(item.icon);
            return (
              <ArcaneCard
                key={`${item.title}-${idx}`}
                aura="gold"
                padding="md"
                className="space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="astral-label text-accent-aether">
                    {item.eyebrow}
                  </span>
                  <Icon className="h-5 w-5 text-accent-gold" strokeWidth={1.5} />
                </div>
                <h2 className="font-display text-xl font-semibold text-text-starlight">
                  {item.title}
                </h2>
                <p className="text-sm text-text-mist leading-relaxed">
                  {item.description}
                </p>
              </ArcaneCard>
            );
          })}
        </section>

        {/* Collective Members */}
        <section aria-labelledby="membri-heading" className="space-y-10">
          <CelestialDivider label={tavola.membersSection.dividerLabel} />

          <div className="space-y-2.5 max-w-2xl">
            <p className="astral-label text-accent-gold">
              {tavola.membersSection.eyebrow}
            </p>
            <h2 id="membri-heading">{tavola.membersSection.title}</h2>
            <p className="text-text-mist text-base leading-relaxed">
              {tavola.membersSection.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {collectiveMembers.map((member, index) => {
              const initials = member.name
                .split(" ")
                .filter(Boolean)
                .map((part) => part[0])
                .join("")
                .slice(0, 3);

              return (
                <ArcaneCard
                  key={member.id}
                  aura={index % 2 === 0 ? "gold" : "aether"}
                  padding="lg"
                  className="space-y-5"
                >
                  <div className="flex items-center gap-4">
                    <MemberAstralMedallion initials={initials} index={index} />
                    <div className="space-y-1 min-w-0">
                      <p className="astral-label text-[10px] text-accent-aether">
                        {member.constellation}
                      </p>
                      <h3 className="font-display text-2xl font-semibold text-text-starlight">
                        {member.name}
                      </h3>
                      <p className="text-sm text-accent-gold font-medium">
                        {member.tableRole}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-text-mist leading-relaxed">
                    {member.bio}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2 border-t border-border-celestial/60">
                    {member.specialties.map((spec) => (
                      <Badge key={spec} variant="subtle">
                        {spec}
                      </Badge>
                    ))}
                  </div>
                </ArcaneCard>
              );
            })}
          </div>
        </section>

        {/* Full-Width Contact Form & Enlarged Request Type Section */}
        <section id="contatti" className="scroll-mt-24 space-y-10">
          <CelestialDivider label={tavola.contactSection.dividerLabel} />

          <div className="space-y-2.5 max-w-2xl">
            <p className="astral-label text-accent-aether">
              {tavola.contactSection.eyebrow}
            </p>
            <h2>{tavola.contactSection.title}</h2>
            <p className="text-text-mist text-base leading-relaxed">
              {tavola.contactSection.description}
            </p>
          </div>

          <CollectiveContactForm />
        </section>
      </div>
    </div>
  );
}
