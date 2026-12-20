"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { ArcaneCard } from "@/components/ui/ArcaneCard";
import {
  CampaignShowcase,
  getCampaignStatusVariant,
} from "@/components/modules/CampaignShowcase";
import type {
  Campaign,
  CampaignStatus,
  CampaignTaxonomy,
} from "@/types/content";

type StatusFilter = "Tutte" | CampaignStatus;

const DEFAULT_TAXONOMY: CampaignTaxonomy = {
  statuses: [
    { label: "In corso", variant: "aether-live" },
    { label: "Conclusa", variant: "gold-done" },
    { label: "In arrivo", variant: "arcane-upcoming" },
  ],
  atmosphereSystemTags: [],
};

export function getCampaignAtmosphereTags(campaign: Campaign): string[] {
  const customTags = Array.isArray(campaign.atmosphereSystemTags)
    ? campaign.atmosphereSystemTags.map((t) => t.trim()).filter(Boolean)
    : [];
  return Array.from(new Set(customTags));
}

export function CampaignCatalog({
  campaigns,
  taxonomy = DEFAULT_TAXONOMY,
}: {
  campaigns: Campaign[];
  taxonomy?: CampaignTaxonomy;
}) {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("Tutte");
  const [systemFilter, setSystemFilter] = useState<string>("Tutti");

  const statusOptions = useMemo(() => {
    const labels = taxonomy.statuses.map((s) => s.label);
    for (const c of campaigns) {
      if (c.status && !labels.includes(c.status)) {
        labels.push(c.status);
      }
    }
    return ["Tutte", ...labels];
  }, [campaigns, taxonomy.statuses]);

  const systems = useMemo(() => {
    const ordered = new Set<string>();
    for (const tag of taxonomy.atmosphereSystemTags || []) {
      const clean = tag.trim();
      if (clean) ordered.add(clean);
    }
    for (const c of campaigns) {
      for (const tag of getCampaignAtmosphereTags(c)) {
        ordered.add(tag);
      }
    }
    return ["Tutti", ...Array.from(ordered)];
  }, [campaigns, taxonomy.atmosphereSystemTags]);

  const filtered = useMemo(() => {
    return campaigns.filter((c) => {
      const matchStatus = statusFilter === "Tutte" || c.status === statusFilter;
      if (!matchStatus) return false;
      if (systemFilter === "Tutti") return true;

      const campaignTags = getCampaignAtmosphereTags(c);
      const combined = `${c.atmosphere} · ${c.system}`;
      return (
        campaignTags.includes(systemFilter) ||
        combined === systemFilter ||
        c.atmosphere === systemFilter ||
        c.system === systemFilter
      );
    });
  }, [campaigns, statusFilter, systemFilter]);

  const resetFilters = () => {
    setStatusFilter("Tutte");
    setSystemFilter("Tutti");
  };

  return (
    <div className="space-y-12">
      {/* Astral Filter Bar */}
      <ArcaneCard interactive={false} padding="md" className="space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Status Filter */}
          <div
            className={`${
              systems.length > 1 ? "lg:col-span-5" : "lg:col-span-12"
            } space-y-2.5`}
          >
            <span className="astral-label text-accent-aether block">
              Stato della Cronaca
            </span>
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filtra per stato"
            >
              {statusOptions.map((opt) => {
                const active = statusFilter === opt;
                const variant =
                  opt === "Tutte"
                    ? "subtle"
                    : getCampaignStatusVariant(opt, taxonomy.statuses);
                return (
                  <button
                    key={opt}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setStatusFilter(opt)}
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium tracking-[0.06em] transition-all cursor-pointer ${
                      active
                        ? "border-accent-gold bg-accent-gold text-bg-void font-display font-semibold shadow-[0_0_16px_rgba(226,179,84,0.28)]"
                        : "border-border-celestial bg-bg-void/60 text-text-mist hover:border-accent-aether/55 hover:text-text-starlight"
                    }`}
                  >
                    {opt !== "Tutte" && !active && (
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          variant === "aether-live" || variant === "aether"
                            ? "bg-accent-aether"
                            : variant === "arcane-upcoming" || variant === "arcane"
                            ? "bg-accent-arcane"
                            : "bg-accent-gold"
                        }`}
                      />
                    )}
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Atmosphere / System Filter */}
          {systems.length > 1 && (
            <div className="lg:col-span-7 space-y-2.5">
              <span className="astral-label text-accent-gold block">
                Atmosfera &amp; Sistema
              </span>
              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label="Filtra per atmosfera o sistema"
              >
                {systems.map((sys) => {
                  const active = systemFilter === sys;
                  return (
                    <button
                      key={sys}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSystemFilter(sys)}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                        active
                          ? "border-accent-aether bg-accent-aether/18 text-accent-aether shadow-[0_0_14px_rgba(56,214,196,0.2)]"
                          : "border-border-celestial bg-bg-void/60 text-text-mist hover:border-accent-gold/55 hover:text-text-starlight"
                      }`}
                    >
                      {sys}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-celestial/70 pt-4 text-xs text-text-mist">
          <span>
            Cronache visibili:{" "}
            <strong className="text-text-starlight">{filtered.length}</strong>{" "}
            su {campaigns.length}
          </span>

          {(statusFilter !== "Tutte" || systemFilter !== "Tutti") && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 astral-label text-accent-aether hover:text-text-starlight transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>Ripristina filtri</span>
            </button>
          )}
        </div>
      </ArcaneCard>

      {/* Wide Visual Showcase */}
      {filtered.length > 0 ? (
        <CampaignShowcase
          campaigns={filtered}
          statusOptions={taxonomy.statuses}
        />
      ) : (
        <ArcaneCard
          interactive={false}
          padding="lg"
          className="text-center space-y-4"
        >
          <h3 className="font-display text-2xl text-text-starlight">
            Nessuna cronaca risponde a questa costellazione di filtri
          </h3>
          <p className="text-sm text-text-mist">
            Prova a cambiare stato o atmosfera per esplorare tutte le campagne
            di R-Table.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-2 rounded-lg border border-accent-aether/60 px-5 py-2.5 text-sm text-accent-aether hover:bg-accent-aether/12 cursor-pointer"
          >
            Mostra tutte le campagne
          </button>
        </ArcaneCard>
      )}
    </div>
  );
}
