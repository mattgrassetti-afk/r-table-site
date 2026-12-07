"use client";

import { useState } from "react";
import { CheckCircle2, Download, ExternalLink, ScrollText } from "lucide-react";
import { ArcaneCard } from "@/components/ui/ArcaneCard";
import { Button } from "@/components/ui/Button";

export interface ToolDownloadPanelProps {
  title: string;
  fileName: string;
  fileSize: string;
  version: string;
  downloadUrl?: string;
  includedContents: string[];
}

export function ToolDownloadPanel({
  title,
  fileName,
  fileSize,
  version,
  downloadUrl,
  includedContents,
}: ToolDownloadPanelProps) {
  const [downloaded, setDownloaded] = useState(false);

  const cleanUrl = downloadUrl?.trim();
  const isExternalUrl = Boolean(
    cleanUrl && /^https?:\/\//i.test(cleanUrl)
  );

  const handleSimulatedDownload = () => {
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 4500);
  };

  return (
    <ArcaneCard
      interactive={false}
      aura="gold"
      padding="none"
      className="overflow-hidden"
    >
      <div className="border-b border-border-celestial bg-bg-panel/60 px-6 py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 astral-label text-accent-gold">
          <ScrollText className="h-4 w-4" strokeWidth={1.5} />
          <span>Materiale Gratuito per il Tavolo</span>
        </div>
        <span className="text-xs text-text-mist">
          {fileSize} · {version}
        </span>
      </div>

      <div className="p-6 md:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 rounded-xl border border-border-celestial bg-bg-void/65 p-5">
          <div className="space-y-1 min-w-0">
            <span className="astral-label text-text-mist/80 block">
              Archivio pronto al download
            </span>
            <p className="text-base font-medium text-text-starlight truncate">
              {fileName}
            </p>
          </div>

          {cleanUrl ? (
            <a
              href={cleanUrl}
              target={isExternalUrl ? "_blank" : undefined}
              rel={isExternalUrl ? "noopener noreferrer" : undefined}
              download={isExternalUrl ? undefined : fileName}
              onClick={handleSimulatedDownload}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent-gold text-bg-void font-display font-semibold tracking-[0.06em] px-5 py-2.5 text-sm shadow-[0_0_24px_rgba(226,179,84,0.22)] hover:bg-[#ecc065] hover:shadow-[0_0_32px_rgba(226,179,84,0.42)] transition-all shrink-0"
            >
              {isExternalUrl ? (
                <ExternalLink className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <Download className="h-4 w-4" strokeWidth={1.5} />
              )}
              <span>Scarica {version}</span>
            </a>
          ) : (
            <Button
              variant="primary"
              size="md"
              onClick={handleSimulatedDownload}
              className="shrink-0"
            >
              {downloaded ? (
                <>
                  <CheckCircle2 className="h-4 w-4" strokeWidth={1.5} />
                  <span>Download Preparato!</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" strokeWidth={1.5} />
                  <span>Scarica {version}</span>
                </>
              )}
            </Button>
          )}
        </div>

        {downloaded && !cleanUrl && (
          <div
            role="status"
            className="rounded-xl border border-accent-aether/50 bg-accent-aether/10 px-4 py-3.5 text-sm text-text-starlight"
          >
            <strong className="text-accent-aether font-medium">
              Pacchetto pronto (anteprima):
            </strong>{" "}
            il download dimostrativo di <em>{title}</em> ({fileName}) è pronto
            per essere collegato al rilascio definitivo su Itch.io e Drive.
          </div>
        )}

        <div className="space-y-3.5">
          <h3 className="astral-label text-accent-aether">
            Cosa contiene il materiale
          </h3>
          <ul className="space-y-2.5">
            {includedContents.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm sm:text-base text-text-starlight/90"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 rotate-45 bg-accent-gold shrink-0"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </ArcaneCard>
  );
}
