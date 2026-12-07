import { ArrowLeft, Compass } from "lucide-react";
import { ArcaneCard } from "@/components/ui/ArcaneCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20">
      <ArcaneCard interactive={false} aura="gold" padding="lg" className="text-center space-y-6">
        <div className="flex justify-center">
          <Badge variant="gold">Rotta Non Tracciata · 404</Badge>
        </div>

        <h1 className="text-gold-gradient text-3xl md:text-4xl">
          Questa Stella Non È sull&apos;Atlante
        </h1>

        <p className="text-text-mist text-base leading-relaxed">
          La pagina o lo strumento che cercavi non esiste ancora in questo
          settore oppure ha cambiato orbita.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button href="/" variant="primary">
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            <span>Torna alla Home</span>
          </Button>
          <Button href="/tools" variant="secondary">
            <Compass className="h-4 w-4" strokeWidth={1.5} />
            <span>Apri la Fucina</span>
          </Button>
        </div>
      </ArcaneCard>
    </div>
  );
}
