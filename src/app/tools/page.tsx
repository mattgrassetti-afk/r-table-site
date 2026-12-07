import type { Metadata } from "next";
import { AstralBackdrop } from "@/components/ui/AstralBackdrop";
import { Badge } from "@/components/ui/Badge";
import { ToolsCatalog } from "@/components/modules/ToolsCatalog";
import { tools } from "@/lib/data";

export const metadata: Metadata = {
  title: "La Fucina — Strumenti per il Tavolo",
  description:
    "Strumenti gratuiti R-Table per giocatori e master: generatori interattivi fantasy e sci-fi, schede PDF e oracoli d66.",
};

export default function ToolsPage() {
  return (
    <div className="relative">
      <section className="relative overflow-hidden pt-12 pb-10 md:pt-16 md:pb-12">
        <AstralBackdrop variant="section" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="gold">La Fucina di R-Table</Badge>
            <Badge variant="aether">Risorse Gratuite · CC BY-SA 4.0</Badge>
          </div>
          <h1 className="text-gold-gradient max-w-3xl">
            Strumenti Forgiati per il Tavolo
          </h1>
          <p className="text-text-mist max-w-[62ch] text-base md:text-lg leading-relaxed">
            Generatori interattivi, schede di campagna e oracoli narrativi
            pensati per campagne fantasy, fantascientifiche e science-fantasy.
            Subito pronti all&apos;uso, senza registrazione.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-8">
        <ToolsCatalog tools={tools} />
      </div>
    </div>
  );
}
