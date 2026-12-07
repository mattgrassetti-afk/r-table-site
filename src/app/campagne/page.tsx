import type { Metadata } from "next";
import { AstralBackdrop } from "@/components/ui/AstralBackdrop";
import { Badge } from "@/components/ui/Badge";
import { CampaignCatalog } from "@/components/modules/CampaignCatalog";
import { campaigns, campaignTaxonomy } from "@/lib/data";

export const metadata: Metadata = {
  title: "Campagne",
  description:
    "Tutte le cronache GDR di R-Table su YouTube: filtra per stato, atmosfera e sistema di gioco.",
};

export default function CampagnePage() {
  return (
    <div className="relative">
      <section className="relative overflow-hidden pt-12 pb-10 md:pt-16 md:pb-12">
        <AstralBackdrop variant="section" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="aether">Archivio delle Cronache</Badge>
            <Badge variant="subtle">{campaigns.length} Mondi in Scena</Badge>
          </div>
          <h1 className="text-gold-gradient text-2xl sm:text-4xl lg:text-5xl xl:text-[3.5rem] sm:whitespace-nowrap">
            Le Campagne di R-Table
          </h1>
          <p className="text-text-mist max-w-[66ch] text-base md:text-lg leading-relaxed">
            Ogni campagna è una finestra su un mondo diverso: dal dark, al
            fantasy arcano allo spazio misterioso fino a futuri e orrori
            incalcolabili.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-8">
        <CampaignCatalog campaigns={campaigns} taxonomy={campaignTaxonomy} />
      </div>
    </div>
  );
}
