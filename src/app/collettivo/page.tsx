import type { Metadata } from "next";
import { Compass, Feather, Sparkles } from "lucide-react";
import { AstralBackdrop } from "@/components/ui/AstralBackdrop";
import { ArcaneCard } from "@/components/ui/ArcaneCard";
import { Badge } from "@/components/ui/Badge";
import { CelestialDivider } from "@/components/ui/CelestialDivider";
import {
  CollectiveContactForm,
  PressKitPanel,
} from "@/components/modules/CollectiveContactForm";
import { collectiveMembers } from "@/lib/data";

export const metadata: Metadata = {
  title: "La Tavola — Chi Siamo & Contatti",
  description:
    "Il manifesto di R-Table, il collettivo intorno al tavolo, il Press Kit ufficiale e il modulo per collaborazioni creative, scuole ed editoria.",
};

const MANIFESTO_VALUES = [
  {
    icon: Sparkles,
    eyebrow: "Primo Principio",
    title: "Storie che Restano",
    description:
      "Amiamo il fantasy e la fantascienza quando diventano uno specchio di scelte umane, meraviglia e collaborazione tra chi siede allo stesso tavolo.",
  },
  {
    icon: Compass,
    eyebrow: "Secondo Principio",
    title: "Strumenti che Liberano",
    description:
      "Ogni generatore, scheda o oracolo della nostra Fucina nasce per alleggerire la preparazione e lasciare più spazio all'ascolto e all'improvvisazione.",
  },
  {
    icon: Feather,
    eyebrow: "Terzo Principio",
    title: "Un Tavolo Aperto a Tutti",
    description:
      "Portiamo il gioco di ruolo oltre i confini della nicchia: con estetica curata, protocolli di sicurezza chiari e percorsi dedicati a scuole e nuovi lettori.",
  },
];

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
            <Badge variant="gold">La Tavola · Chi Siamo</Badge>
            <Badge variant="aether">Collettivo GDR Italiano</Badge>
          </div>
          <h1 className="text-gold-gradient max-w-4xl">
            Intorno a un Tavolo Nascono Mondi Interi
          </h1>
          <p className="text-text-mist max-w-[65ch] text-base md:text-lg leading-relaxed">
            <strong className="text-text-starlight font-medium">R-Table</strong>{" "}
            è nato dalla passione condivisa per il gioco di ruolo come forma
            d&apos;arte narrativa, incontro e artigianato creativo. Oggi siamo un
            collettivo che unisce regia video, game design, illustrazione e
            didattica per dare vita a campagne, strumenti gratuiti e libri da
            giocare.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* 3 Manifesto Pillars */}
        <section aria-label="Visione di R-Table" className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {MANIFESTO_VALUES.map((item) => {
            const Icon = item.icon;
            return (
              <ArcaneCard
                key={item.title}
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
          <CelestialDivider label="La Compagnia" />

          <div className="space-y-2.5 max-w-2xl">
            <p className="astral-label text-accent-gold">I Membri del Gruppo</p>
            <h2 id="membri-heading">Le Voci Intorno alla Tavola</h2>
            <p className="text-text-mist text-base leading-relaxed">
              Quattro percorsi diversi uniti dalla stessa passione per i mondi
              immaginari e la cura editoriale.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {collectiveMembers.map((member, index) => {
              const initials = member.name
                .split(" ")
                .map((part) => part[0])
                .join("");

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

        {/* Press Kit & Contact Form */}
        <section id="contatti" className="scroll-mt-24 space-y-10">
          <CelestialDivider label="Contatti & Collaborazioni" />

          <div className="space-y-2.5 max-w-2xl">
            <p className="astral-label text-accent-aether">Parliamoci</p>
            <h2>Scrivici per Collaborazioni, Scuole o Editoria</h2>
            <p className="text-text-mist text-base leading-relaxed">
              Seleziona il tipo di richiesta per raggiungerci direttamente
              oppure scarica il Press Kit ufficiale di R-Table.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <PressKitPanel />
            </div>
            <div className="lg:col-span-7">
              <CollectiveContactForm />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
