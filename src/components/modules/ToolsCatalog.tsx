"use client";

import { useMemo, useState } from "react";
import { RotateCcw, Search, X } from "lucide-react";
import { ArcaneCard } from "@/components/ui/ArcaneCard";
import { ToolGrid } from "@/components/modules/ToolGrid";
import type { ToolFormat, ToolItem } from "@/types/content";

type FormatFilter = "Tutti" | ToolFormat;

const FORMAT_OPTIONS: FormatFilter[] = [
  "Tutti",
  "Web Tool",
  "PDF / Scheda",
  "Tabella / Oracolo",
];

export function ToolsCatalog({ tools }: { tools: ToolItem[] }) {
  const [formatFilter, setFormatFilter] = useState<FormatFilter>("Tutti");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tools.filter((tool) => {
      const matchFormat =
        formatFilter === "Tutti" || tool.format === formatFilter;
      if (!matchFormat) return false;
      if (!q) return true;

      const haystack = [
        tool.title,
        tool.shortDescription,
        tool.description,
        tool.system,
        tool.format,
        ...tool.tags,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [tools, formatFilter, query]);

  const resetAll = () => {
    setFormatFilter("Tutti");
    setQuery("");
  };

  return (
    <div className="space-y-10">
      {/* Filter & Search Bar */}
      <ArcaneCard interactive={false} padding="md" className="space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Horizontally Scrollable Format Pills on Mobile */}
          <div className="-mx-1 px-1 overflow-x-auto pb-1 lg:pb-0">
            <div
              className="flex items-center gap-2 min-w-max"
              role="tablist"
              aria-label="Filtra gli strumenti per tipologia"
            >
              {FORMAT_OPTIONS.map((opt) => {
                const active = formatFilter === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFormatFilter(opt)}
                    className={`rounded-full border px-4 py-2 text-xs font-medium tracking-[0.06em] whitespace-nowrap transition-all cursor-pointer ${
                      active
                        ? "border-accent-gold bg-accent-gold text-bg-void font-display font-semibold shadow-[0_0_16px_rgba(226,179,84,0.28)]"
                        : "border-border-celestial bg-bg-void/60 text-text-mist hover:border-accent-aether/60 hover:text-text-starlight"
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Instant Search Input */}
          <div className="relative w-full lg:w-80">
            <label htmlFor="fucina-search" className="sr-only">
              Cerca strumenti per titolo, sistema o tema
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-text-mist"
              strokeWidth={1.5}
            />
            <input
              id="fucina-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cerca titolo, sistema o tema..."
              className="w-full rounded-lg border border-border-celestial bg-bg-panel/80 pl-10 pr-9 py-2.5 text-sm text-text-starlight placeholder:text-text-mist/65 focus:border-accent-aether focus:outline-none transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Cancella ricerca"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-mist hover:text-text-starlight cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-celestial/70 pt-3.5 text-xs text-text-mist">
          <span>
            Strumenti nella Fucina:{" "}
            <strong className="text-text-starlight">{filtered.length}</strong>{" "}
            su {tools.length}
          </span>

          {(formatFilter !== "Tutti" || query.trim() !== "") && (
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1.5 astral-label text-accent-aether hover:text-text-starlight transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>Azzera ricerca</span>
            </button>
          )}
        </div>
      </ArcaneCard>

      {filtered.length > 0 ? (
        <ToolGrid tools={filtered} />
      ) : (
        <ArcaneCard interactive={false} padding="lg" className="text-center space-y-4">
          <h3 className="font-display text-2xl text-text-starlight">
            Nessuno strumento trovato per &ldquo;{query}&rdquo;
          </h3>
          <p className="text-sm text-text-mist">
            Prova con un altro termine oppure esplora tutte le categorie della Fucina.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-2 rounded-lg border border-accent-aether/60 px-5 py-2.5 text-sm text-accent-aether hover:bg-accent-aether/12 cursor-pointer"
          >
            Mostra tutti gli strumenti
          </button>
        </ArcaneCard>
      )}
    </div>
  );
}
