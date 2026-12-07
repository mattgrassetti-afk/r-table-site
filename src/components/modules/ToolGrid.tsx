import Link from "next/link";
import {
  Compass,
  Download,
  Gem,
  Orbit,
  ScrollText,
  Shield,
  Sparkles,
} from "lucide-react";
import { ArcaneCard } from "@/components/ui/ArcaneCard";
import { Badge } from "@/components/ui/Badge";
import type { ToolIconName, ToolItem } from "@/types/content";

export interface ToolGridProps {
  tools: ToolItem[];
}

function ToolMedallionIcon({ sigil }: { sigil: ToolIconName }) {
  const iconClass = "h-5 w-5 text-accent-gold";
  switch (sigil) {
    case "sparkles":
      return <Sparkles className={iconClass} strokeWidth={1.5} />;
    case "compass":
      return <Compass className={iconClass} strokeWidth={1.5} />;
    case "orbit":
      return <Orbit className={iconClass} strokeWidth={1.5} />;
    case "scroll":
      return <ScrollText className={iconClass} strokeWidth={1.5} />;
    case "gem":
      return <Gem className={iconClass} strokeWidth={1.5} />;
    case "shield":
      return <Shield className={iconClass} strokeWidth={1.5} />;
  }
}

export function ToolGrid({ tools }: ToolGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
      {tools.map((tool) => {
        const isInteractive = tool.type === "interactive";

        return (
          <ArcaneCard
            key={tool.slug}
            aura={isInteractive ? "aether" : "gold"}
            className="flex flex-col justify-between gap-6"
          >
            <div className="space-y-5">
              {/* Top row: Geometric Medallion + Format Label */}
              <div className="flex items-start justify-between gap-4">
                <div className="relative flex h-12 w-12 items-center justify-center shrink-0">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rotate-45 rounded-md border border-accent-gold/45 bg-bg-panel/90 transition-transform duration-300 group-hover:rotate-[55deg] group-hover:border-accent-gold"
                  />
                  <span className="relative z-10">
                    <ToolMedallionIcon sigil={tool.sigil} />
                  </span>
                </div>

                <div className="flex flex-col items-end gap-1.5">
                  <Badge variant={isInteractive ? "aether" : "gold"}>
                    {tool.format}
                  </Badge>
                  <span className="text-xs text-text-mist/80">{tool.version}</span>
                </div>
              </div>

              {/* Title & Description */}
              <div className="space-y-2">
                <h3 className="font-display text-xl font-semibold tracking-[0.03em] text-text-starlight group-hover:text-accent-gold transition-colors">
                  <Link href={`/tools/${tool.slug}`}>{tool.title}</Link>
                </h3>
                <p className="text-sm text-text-mist leading-relaxed">
                  {tool.shortDescription}
                </p>
              </div>
            </div>

            {/* Footer: System + Action */}
            <div className="pt-4 border-t border-border-celestial/70 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="block astral-label text-[10px] text-text-mist/75">
                  Compatibilità
                </span>
                <span className="block text-xs text-text-starlight/90 truncate mt-0.5">
                  {tool.system}
                </span>
              </div>

              <Link
                href={`/tools/${tool.slug}`}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium tracking-[0.04em] transition-all shrink-0 ${
                  isInteractive
                    ? "bg-accent-gold text-bg-void font-display font-semibold hover:bg-[#ecc065] hover:shadow-[0_0_16px_rgba(226,179,84,0.35)]"
                    : "border border-accent-aether/55 text-accent-aether hover:bg-accent-aether/12 hover:border-accent-aether"
                }`}
              >
                {isInteractive ? (
                  <>
                    <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>Usa al Tavolo</span>
                  </>
                ) : (
                  <>
                    <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>Scarica</span>
                  </>
                )}
              </Link>
            </div>
          </ArcaneCard>
        );
      })}
    </div>
  );
}
