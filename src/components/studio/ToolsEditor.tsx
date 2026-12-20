"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Compass,
  Copy,
  ExternalLink,
  Gem,
  Orbit,
  Plus,
  Save,
  ScrollText,
  Shield,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";
import { ArcaneCard } from "@/components/ui/ArcaneCard";
import { Badge } from "@/components/ui/Badge";
import {
  FieldInput,
  FieldSelect,
  FieldShell,
  FieldTextarea,
  moveArrayItem,
  SlugInput,
  slugifyClient,
  StringListEditor,
  ToggleField,
} from "@/components/studio/StudioFields";
import type {
  Campaign,
  ToolFormat,
  ToolIconName,
  ToolItem,
  ToolType,
} from "@/types/content";

const SIGIL_OPTIONS: Array<{
  id: ToolIconName;
  label: string;
  Icon: typeof Sparkles;
}> = [
  { id: "sparkles", label: "Scintille", Icon: Sparkles },
  { id: "compass", label: "Bussola", Icon: Compass },
  { id: "orbit", label: "Orbita", Icon: Orbit },
  { id: "scroll", label: "Pergamena", Icon: ScrollText },
  { id: "gem", label: "Gemma", Icon: Gem },
  { id: "shield", label: "Scudo", Icon: Shield },
];

const FORMAT_OPTIONS: Array<{ value: ToolFormat; label: string }> = [
  { value: "Web Tool", label: "Web Tool" },
  { value: "PDF / Scheda", label: "PDF / Scheda" },
  { value: "Tabella / Oracolo", label: "Tabella / Oracolo" },
];

const TYPE_OPTIONS: Array<{ value: ToolType; label: string }> = [
  { value: "download", label: "Scaricabile (PDF / ZIP / Link)" },
  { value: "interactive", label: "Interattivo (Web Tool)" },
];

function createEmptyTool(index: number, defaultCampaignSlug: string): ToolItem {
  return {
    slug: `nuovo-strumento-${index + 1}`,
    sigil: "sparkles",
    title: `Nuovo Strumento ${index + 1}`,
    shortDescription:
      "Descrizione breve mostrata nella scheda della Fucina.",
    description: "",
    format: "PDF / Scheda",
    type: "download",
    version: "v1.0",
    system: "Sistema Agnostico",
    credits: "",
    featured: false,
    draft: true,
    relatedCampaignSlug: defaultCampaignSlug,
    downloadFileName: `r-table-strumento-${index + 1}.pdf`,
    fileSize: "1.0 MB (PDF A4)",
    downloadUrl: "",
    interactiveUrl: "",
    includedContents: [],
    sessionGuide: [],
    tags: [],
  };
}

export function ToolsEditor({
  tools,
  campaigns,
  downloads,
  saving,
  dirty,
  onChangeTools,
  onSaveTools,
  onUploadFile,
}: {
  tools: ToolItem[];
  campaigns: Campaign[];
  downloads: string[];
  saving: boolean;
  dirty: boolean;
  onChangeTools: (next: ToolItem[]) => void;
  onSaveTools: (commitLabel: string) => Promise<void>;
  onUploadFile: (file: File) => Promise<{ url: string; filename: string } | null>;
}) {
  const [selectedSlug, setSelectedSlug] = useState<string>(tools[0]?.slug || "");
  const [filterMode, setFilterMode] = useState<"all" | "published" | "drafts">(
    "all"
  );
  const [slugLocked, setSlugLocked] = useState<boolean>(true);
  const [uploadingFile, setUploadingFile] = useState(false);

  const selectedIndex = tools.findIndex((t) => t.slug === selectedSlug);
  const activeIndex = selectedIndex >= 0 ? selectedIndex : 0;
  const activeTool = tools[activeIndex];

  const filteredList = tools
    .map((tool, idx) => ({ tool, idx }))
    .filter(({ tool }) => {
      if (filterMode === "drafts") return Boolean(tool.draft);
      if (filterMode === "published") return !tool.draft;
      return true;
    });

  const updateActiveTool = (updater: (t: ToolItem) => ToolItem) => {
    if (!activeTool) return;
    const next = [...tools];
    const updated = updater(activeTool);
    next[activeIndex] = updated;
    onChangeTools(next);
    if (updated.slug !== selectedSlug) {
      setSelectedSlug(updated.slug);
    }
  };

  const handleAddTool = () => {
    const fresh = createEmptyTool(tools.length, campaigns[0]?.slug || "");
    let candidate = fresh.slug;
    let n = 2;
    while (tools.some((t) => t.slug === candidate)) {
      candidate = `${fresh.slug}-${n++}`;
    }
    fresh.slug = candidate;
    onChangeTools([...tools, fresh]);
    setSelectedSlug(fresh.slug);
    setSlugLocked(false);
  };

  const handleDuplicateTool = (idx: number) => {
    const src = tools[idx];
    if (!src) return;
    const clone: ToolItem = JSON.parse(JSON.stringify(src));
    clone.title = `${src.title} (Copia)`;
    let candidate = `${src.slug}-copia`;
    let n = 2;
    while (tools.some((t) => t.slug === candidate)) {
      candidate = `${src.slug}-copia-${n++}`;
    }
    clone.slug = candidate;
    clone.draft = true;
    const next = [...tools];
    next.splice(idx + 1, 0, clone);
    onChangeTools(next);
    setSelectedSlug(clone.slug);
  };

  const handleDeleteTool = (idx: number) => {
    const target = tools[idx];
    if (!target) return;
    if (
      !window.confirm(
        `Eliminare definitivamente lo strumento "${target.title}"?`
      )
    ) {
      return;
    }
    const next = tools.filter((_, i) => i !== idx);
    onChangeTools(next);
    setSelectedSlug(next[0]?.slug || "");
  };

  const handleFileUpload = async (file?: File) => {
    if (!file || !activeTool) return;
    setUploadingFile(true);
    try {
      const res = await onUploadFile(file);
      if (res) {
        const sizeKb = Math.round(file.size / 1024);
        const readableSize =
          sizeKb >= 1024
            ? `${(sizeKb / 1024).toFixed(1)} MB`
            : `${Math.max(1, sizeKb)} KB`;
        updateActiveTool((t) => ({
          ...t,
          downloadUrl: res.url,
          downloadFileName: t.downloadFileName?.trim() || file.name,
          fileSize: t.fileSize?.trim() || readableSize,
        }));
      }
    } finally {
      setUploadingFile(false);
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      {/* LEFT SIDEBAR */}
      <aside className="xl:col-span-4 space-y-4">
        <ArcaneCard interactive={false} padding="md" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="astral-label text-[10px] text-accent-gold">
                Capitolo II
              </p>
              <h2 className="font-display text-lg font-semibold text-text-starlight">
                La Fucina ({tools.length})
              </h2>
            </div>
            <button
              type="button"
              onClick={handleAddTool}
              className="inline-flex items-center gap-1.5 rounded-lg bg-accent-gold px-3 py-2 text-xs font-display font-semibold text-bg-void hover:bg-[#ecc065] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Nuovo</span>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-bg-void/60 p-1 border border-border-celestial/70">
            {(
              [
                { id: "all", label: "Tutti" },
                { id: "published", label: "Pubblici" },
                { id: "drafts", label: "Bozze" },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilterMode(f.id)}
                className={`rounded-md py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                  filterMode === f.id
                    ? "bg-bg-panel text-text-starlight border border-border-celestial"
                    : "text-text-mist hover:text-text-starlight"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="space-y-2 max-h-[560px] overflow-y-auto pr-1">
            {filteredList.map(({ tool, idx }) => {
              const active = activeTool?.slug === tool.slug;
              return (
                <div
                  key={`${tool.slug}-${idx}`}
                  className={`rounded-xl border p-3 transition-all ${
                    active
                      ? "border-accent-gold bg-accent-gold/10"
                      : "border-border-celestial/80 bg-bg-void/55 hover:border-accent-aether/45"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedSlug(tool.slug);
                        setSlugLocked(true);
                      }}
                      className="text-left flex-1 min-w-0 cursor-pointer"
                    >
                      <div className="flex flex-wrap items-center gap-1.5 mb-1">
                        <span className="astral-label text-[9px] text-accent-aether">
                          {tool.format}
                        </span>
                        {tool.draft && (
                          <span className="rounded-full border border-accent-arcane/50 bg-accent-arcane/15 px-2 py-0.5 text-[9px] uppercase tracking-wider text-[#D8B4FE]">
                            Bozza
                          </span>
                        )}
                        {tool.featured && (
                          <span className="rounded-full border border-accent-gold/50 bg-accent-gold/12 px-2 py-0.5 text-[9px] uppercase tracking-wider text-accent-gold">
                            Home
                          </span>
                        )}
                      </div>
                      <p className="font-display text-sm font-semibold text-text-starlight truncate">
                        {tool.title}
                      </p>
                      <p className="text-[11px] text-text-mist mt-0.5">
                        {tool.version} · {tool.system}
                      </p>
                    </button>

                    <div className="flex flex-col gap-1 shrink-0">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() =>
                          onChangeTools(moveArrayItem(tools, idx, -1))
                        }
                        className="inline-flex h-6 w-6 items-center justify-center rounded border border-border-celestial text-text-mist hover:text-text-starlight disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === tools.length - 1}
                        onClick={() =>
                          onChangeTools(moveArrayItem(tools, idx, 1))
                        }
                        className="inline-flex h-6 w-6 items-center justify-center rounded border border-border-celestial text-text-mist hover:text-text-starlight disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowDown className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </ArcaneCard>
      </aside>

      {/* RIGHT MAIN PANEL */}
      <div className="xl:col-span-8">
        {activeTool ? (
          <ArcaneCard
            interactive={false}
            aura={activeTool.type === "interactive" ? "aether" : "gold"}
            padding="lg"
            className="space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-celestial/70 pb-4">
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge
                    variant={
                      activeTool.type === "interactive" ? "aether" : "gold"
                    }
                  >
                    {activeTool.format}
                  </Badge>
                  <Badge variant="subtle">{activeTool.version}</Badge>
                  {activeTool.draft && (
                    <Badge variant="arcane">Bozza (Nascosto)</Badge>
                  )}
                  {dirty && (
                    <span className="text-[11px] text-accent-gold">
                      ● Modifiche non salvate
                    </span>
                  )}
                </div>
                <h3 className="font-display text-2xl font-semibold text-text-starlight truncate">
                  {activeTool.title || "Strumento senza titolo"}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {!activeTool.draft && activeTool.slug && (
                  <a
                    href={`/tools/${activeTool.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border-celestial px-3 py-2 text-xs text-accent-aether hover:border-accent-aether"
                  >
                    <span>Apri Pagina</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => handleDuplicateTool(activeIndex)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border-celestial px-3 py-2 text-xs text-text-mist hover:text-text-starlight cursor-pointer"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Duplica</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteTool(activeIndex)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border-celestial px-3 py-2 text-xs text-text-mist hover:text-red-300 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() =>
                    onSaveTools(`studio: save tool "${activeTool.title}"`)
                  }
                  className="inline-flex items-center gap-2 rounded-lg bg-accent-gold px-4 py-2 text-xs sm:text-sm font-display font-semibold text-bg-void hover:bg-[#ecc065] disabled:opacity-50 cursor-pointer"
                >
                  <Save className="h-4 w-4" />
                  <span>{saving ? "Salvataggio..." : "Salva Fucina"}</span>
                </button>
              </div>
            </div>

            {/* Visibility */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <ToggleField
                label="Modalità Bozza"
                description="Nasconde lo strumento da Fucina, Home e sitemap."
                checked={Boolean(activeTool.draft)}
                onChange={(v) => updateActiveTool((t) => ({ ...t, draft: v }))}
                tone="arcane"
              />
              <ToggleField
                label="In Evidenza in Home"
                description="Mostra questo strumento nella sezione La Fucina della Home."
                checked={activeTool.featured}
                onChange={(v) =>
                  updateActiveTool((t) => ({ ...t, featured: v }))
                }
                tone="gold"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FieldInput
                label="Titolo Strumento"
                required
                value={activeTool.title}
                onChange={(val) =>
                  updateActiveTool((t) => ({
                    ...t,
                    title: val,
                    slug: slugLocked ? t.slug : slugifyClient(val),
                  }))
                }
              />
              <SlugInput
                label="Slug URL (/tools/...)"
                value={activeTool.slug}
                sourceTitle={activeTool.title}
                locked={slugLocked}
                onToggleLock={() => setSlugLocked((p) => !p)}
                onChange={(val) => updateActiveTool((t) => ({ ...t, slug: val }))}
              />
            </div>

            {/* Sigil Picker */}
            <FieldShell label="Sigillo / Icona">
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {SIGIL_OPTIONS.map(({ id, label, Icon }) => {
                  const active = activeTool.sigil === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => updateActiveTool((t) => ({ ...t, sigil: id }))}
                      className={`flex flex-col items-center gap-1.5 rounded-xl border py-2.5 px-2 text-[11px] transition-all cursor-pointer ${
                        active
                          ? "border-accent-gold bg-accent-gold/14 text-accent-gold"
                          : "border-border-celestial bg-bg-void/60 text-text-mist hover:text-text-starlight"
                      }`}
                    >
                      <Icon className="h-4 w-4" strokeWidth={1.5} />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </FieldShell>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <FieldSelect
                label="Tipo Operativo"
                value={activeTool.type}
                onChange={(val) =>
                  updateActiveTool((t) => ({ ...t, type: val as ToolType }))
                }
                options={TYPE_OPTIONS}
              />
              <FieldSelect
                label="Formato"
                value={activeTool.format}
                onChange={(val) =>
                  updateActiveTool((t) => ({ ...t, format: val as ToolFormat }))
                }
                options={FORMAT_OPTIONS}
              />
              <FieldInput
                label="Versione"
                value={activeTool.version}
                onChange={(val) =>
                  updateActiveTool((t) => ({ ...t, version: val }))
                }
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FieldInput
                label="Compatibilità Sistema"
                value={activeTool.system}
                onChange={(val) =>
                  updateActiveTool((t) => ({ ...t, system: val }))
                }
              />
              <FieldSelect
                label="Campagna Collegata"
                value={activeTool.relatedCampaignSlug}
                onChange={(val) =>
                  updateActiveTool((t) => ({ ...t, relatedCampaignSlug: val }))
                }
                options={[
                  { value: "", label: "— Nessuna campagna —" },
                  ...campaigns.map((c) => ({
                    value: c.slug,
                    label: `${c.chronicleNumber} · ${c.title}`,
                  })),
                ]}
              />
            </div>

            <FieldTextarea
              label="Descrizione Breve (Card Fucina)"
              rows={2}
              value={activeTool.shortDescription}
              onChange={(val) =>
                updateActiveTool((t) => ({ ...t, shortDescription: val }))
              }
            />

            <FieldTextarea
              label="Descrizione Completa (Hero Pagina)"
              rows={4}
              value={activeTool.description}
              onChange={(val) =>
                updateActiveTool((t) => ({ ...t, description: val }))
              }
            />

            {/* Download / Interactive Specific Fields */}
            {activeTool.type === "download" ? (
              <div className="rounded-xl border border-border-celestial bg-bg-void/50 p-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="astral-label text-[11px] text-accent-gold">
                    File &amp; Download Reale
                  </span>
                  <label className="inline-flex items-center gap-1.5 rounded-lg border border-accent-aether/55 bg-accent-aether/12 px-3 py-1.5 text-xs font-medium text-accent-aether hover:bg-accent-aether/20 cursor-pointer">
                    <Upload className="h-3.5 w-3.5" />
                    <span>
                      {uploadingFile
                        ? "Caricamento..."
                        : "Carica file (PDF/ZIP...)"}
                    </span>
                    <input
                      type="file"
                      accept=".pdf,.zip,.json,.txt,.md,.png,.jpg,.webp"
                      className="sr-only"
                      disabled={uploadingFile}
                      onChange={(e) => handleFileUpload(e.target.files?.[0])}
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FieldInput
                    label="Nome File Mostrato"
                    value={activeTool.downloadFileName || ""}
                    onChange={(val) =>
                      updateActiveTool((t) => ({ ...t, downloadFileName: val }))
                    }
                    placeholder="es. r-table-scheda-v1.pdf"
                  />
                  <FieldInput
                    label="Dimensione & Formato"
                    value={activeTool.fileSize || ""}
                    onChange={(val) =>
                      updateActiveTool((t) => ({ ...t, fileSize: val }))
                    }
                    placeholder="es. 2.1 MB (PDF A4 Stampabile)"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FieldSelect
                    label="File caricati su /downloads/"
                    value={
                      downloads.includes(activeTool.downloadUrl || "")
                        ? activeTool.downloadUrl || ""
                        : ""
                    }
                    onChange={(val) => {
                      if (val) {
                        updateActiveTool((t) => ({ ...t, downloadUrl: val }));
                      }
                    }}
                    options={[
                      { value: "", label: "— Nessun file locale selezionato —" },
                      ...downloads.map((d) => ({ value: d, label: d })),
                    ]}
                  />
                  <FieldInput
                    label="URL Download Reale (Itch.io / Drive / Locale)"
                    hint="Se vuoto, mostra l'anteprima dimostrativa"
                    value={activeTool.downloadUrl || ""}
                    onChange={(val) =>
                      updateActiveTool((t) => ({ ...t, downloadUrl: val }))
                    }
                    placeholder="https://... oppure /downloads/file.pdf"
                  />
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-border-celestial bg-bg-void/50 p-4 space-y-3">
                <span className="astral-label text-[11px] text-accent-aether block">
                  Impostazioni Web Tool Interattivo
                </span>
                {activeTool.slug === "generatore-png-rapidi" ? (
                  <p className="text-xs text-text-mist">
                    Questo slug attiva il componente interattivo integrato{" "}
                    <strong className="text-text-starlight">
                      Generatore PNG Rapidi
                    </strong>
                    .
                  </p>
                ) : (
                  <FieldInput
                    label="URL Strumento Interattivo (opzionale)"
                    hint="Link a web app esterna / Itch.io / pagina dedicata"
                    value={activeTool.interactiveUrl || ""}
                    onChange={(val) =>
                      updateActiveTool((t) => ({ ...t, interactiveUrl: val }))
                    }
                    placeholder="https://..."
                  />
                )}
              </div>
            )}

            <StringListEditor
              label="Cosa Contiene il Materiale"
              items={activeTool.includedContents || []}
              onChange={(nextItems) =>
                updateActiveTool((t) => ({ ...t, includedContents: nextItems }))
              }
              placeholder="Es. Tavola I: Manifesto della Cronaca..."
              addLabel="Aggiungi Voce Contenuto"
            />

            <StringListEditor
              label="Guida: Come Usarlo Durante la Sessione"
              items={activeTool.sessionGuide}
              onChange={(nextGuide) =>
                updateActiveTool((t) => ({ ...t, sessionGuide: nextGuide }))
              }
              placeholder="Passaggio operativo per Master o giocatori..."
              addLabel="Aggiungi Passaggio"
              multiline
            />
          </ArcaneCard>
        ) : (
          <ArcaneCard interactive={false} padding="lg" className="text-center space-y-4">
            <p className="text-text-mist">
              Seleziona uno strumento o creane uno nuovo.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleAddTool}
                className="inline-flex items-center gap-1.5 rounded-lg border border-accent-aether/60 bg-accent-aether/12 px-4 py-2 text-xs font-display font-semibold text-accent-aether hover:bg-accent-aether/20 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Nuovo Strumento</span>
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => onSaveTools("studio: update tools")}
                className="inline-flex items-center gap-2 rounded-lg bg-accent-gold px-4 py-2 text-xs font-display font-semibold text-bg-void hover:bg-[#ecc065] disabled:opacity-50 cursor-pointer"
              >
                <Save className="h-4 w-4" />
                <span>{saving ? "Salvataggio..." : "Salva Fucina"}</span>
              </button>
            </div>
          </ArcaneCard>
        )}
      </div>
    </div>
  );
}
