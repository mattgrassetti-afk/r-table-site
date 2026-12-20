"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Copy,
  ExternalLink,
  Plus,
  Save,
  Trash2,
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
  STUDIO_INPUT_CLASS,
  ToggleField,
} from "@/components/studio/StudioFields";
import type { ProjectItem, ProjectPhase } from "@/types/content";

const PHASE_OPTIONS: Array<{ value: ProjectPhase; label: string }> = [
  { value: "Ideazione", label: "Ideazione" },
  { value: "Playtest al Tavolo", label: "Playtest al Tavolo" },
  { value: "In Produzione", label: "In Produzione" },
  { value: "Attivo", label: "Attivo" },
];

const ROADMAP_STATUS_OPTIONS = [
  { value: "completata", label: "Completata" },
  { value: "in_corso", label: "In corso" },
  { value: "prossima", label: "Prossimamente" },
];

function createEmptyProject(index: number): ProjectItem {
  return {
    id: `nuovo-progetto-${index + 1}`,
    emblem: `Progetto ${index + 1}`,
    category: "Zine & Ambientazione",
    title: `Nuovo Progetto ${index + 1}`,
    phase: "Ideazione",
    progress: 15,
    targetRelease: "2027",
    system: "Sistema Agnostico",
    featured: false,
    draft: true,
    summary: "Breve sintesi visibile nella card del progetto.",
    longDescription: "",
    highlights: [],
    roadmap: [
      { phase: "Fase 1", title: "Concept e struttura iniziale", status: "in_corso" },
    ],
    specs: [
      { label: "Formato", value: "Digitale" },
    ],
  };
}

export function ProjectsEditor({
  projects,
  saving,
  dirty,
  onChangeProjects,
  onSaveProjects,
}: {
  projects: ProjectItem[];
  saving: boolean;
  dirty: boolean;
  onChangeProjects: (next: ProjectItem[]) => void;
  onSaveProjects: (commitLabel: string) => Promise<void>;
}) {
  const [selectedId, setSelectedId] = useState<string>(projects[0]?.id || "");
  const [filterMode, setFilterMode] = useState<"all" | "published" | "drafts">(
    "all"
  );
  const [idLocked, setIdLocked] = useState<boolean>(true);

  const selectedIndex = projects.findIndex((p) => p.id === selectedId);
  const activeIndex = selectedIndex >= 0 ? selectedIndex : 0;
  const activeProject = projects[activeIndex];

  const filteredList = projects
    .map((project, idx) => ({ project, idx }))
    .filter(({ project }) => {
      if (filterMode === "drafts") return Boolean(project.draft);
      if (filterMode === "published") return !project.draft;
      return true;
    });

  const updateActiveProject = (updater: (p: ProjectItem) => ProjectItem) => {
    if (!activeProject) return;
    const next = [...projects];
    const updated = updater(activeProject);
    next[activeIndex] = updated;
    onChangeProjects(next);
    if (updated.id !== selectedId) {
      setSelectedId(updated.id);
    }
  };

  const handleAddProject = () => {
    const fresh = createEmptyProject(projects.length);
    let candidate = fresh.id;
    let n = 2;
    while (projects.some((p) => p.id === candidate)) {
      candidate = `${fresh.id}-${n++}`;
    }
    fresh.id = candidate;
    onChangeProjects([...projects, fresh]);
    setSelectedId(fresh.id);
    setIdLocked(false);
  };

  const handleDuplicateProject = (idx: number) => {
    const src = projects[idx];
    if (!src) return;
    const clone: ProjectItem = JSON.parse(JSON.stringify(src));
    clone.title = `${src.title} (Copia)`;
    let candidate = `${src.id}-copia`;
    let n = 2;
    while (projects.some((p) => p.id === candidate)) {
      candidate = `${src.id}-copia-${n++}`;
    }
    clone.id = candidate;
    clone.draft = true;
    const next = [...projects];
    next.splice(idx + 1, 0, clone);
    onChangeProjects(next);
    setSelectedId(clone.id);
  };

  const handleDeleteProject = (idx: number) => {
    const target = projects[idx];
    if (!target) return;
    if (
      !window.confirm(
        `Eliminare definitivamente il progetto "${target.title}"?`
      )
    ) {
      return;
    }
    const next = projects.filter((_, i) => i !== idx);
    onChangeProjects(next);
    setSelectedId(next[0]?.id || "");
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      {/* LEFT SIDEBAR */}
      <aside className="xl:col-span-4 space-y-4">
        <ArcaneCard interactive={false} padding="md" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="astral-label text-[10px] text-accent-aether">
                Capitolo III
              </p>
              <h2 className="font-display text-lg font-semibold text-text-starlight">
                Progetti ({projects.length})
              </h2>
            </div>
            <button
              type="button"
              onClick={handleAddProject}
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
            {filteredList.map(({ project, idx }) => {
              const active = activeProject?.id === project.id;
              return (
                <div
                  key={`${project.id}-${idx}`}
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
                        setSelectedId(project.id);
                        setIdLocked(true);
                      }}
                      className="text-left flex-1 min-w-0 cursor-pointer"
                    >
                      <div className="flex flex-wrap items-center gap-1.5 mb-1">
                        <span className="astral-label text-[9px] text-accent-gold">
                          {project.emblem}
                        </span>
                        {project.draft && (
                          <span className="rounded-full border border-accent-arcane/50 bg-accent-arcane/15 px-2 py-0.5 text-[9px] uppercase tracking-wider text-[#D8B4FE]">
                            Bozza
                          </span>
                        )}
                        {project.featured && (
                          <span className="rounded-full border border-accent-aether/50 bg-accent-aether/12 px-2 py-0.5 text-[9px] uppercase tracking-wider text-accent-aether">
                            Home
                          </span>
                        )}
                      </div>
                      <p className="font-display text-sm font-semibold text-text-starlight truncate">
                        {project.title}
                      </p>
                      <p className="text-[11px] text-text-mist mt-0.5">
                        {project.phase} · {project.progress}%
                      </p>
                    </button>

                    <div className="flex flex-col gap-1 shrink-0">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() =>
                          onChangeProjects(moveArrayItem(projects, idx, -1))
                        }
                        className="inline-flex h-6 w-6 items-center justify-center rounded border border-border-celestial text-text-mist hover:text-text-starlight disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === projects.length - 1}
                        onClick={() =>
                          onChangeProjects(moveArrayItem(projects, idx, 1))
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
        {activeProject ? (
          <ArcaneCard
            interactive={false}
            aura="gold"
            padding="lg"
            className="space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-celestial/70 pb-4">
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="gold">{activeProject.emblem}</Badge>
                  <Badge variant="aether">{activeProject.phase}</Badge>
                  {activeProject.draft && (
                    <Badge variant="arcane">Bozza (Nascosto)</Badge>
                  )}
                  {dirty && (
                    <span className="text-[11px] text-accent-gold">
                      ● Modifiche non salvate
                    </span>
                  )}
                </div>
                <h3 className="font-display text-2xl font-semibold text-text-starlight truncate">
                  {activeProject.title || "Progetto senza titolo"}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {!activeProject.draft && activeProject.id && (
                  <a
                    href={`/progetti/${activeProject.id}`}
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
                  onClick={() => handleDuplicateProject(activeIndex)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border-celestial px-3 py-2 text-xs text-text-mist hover:text-text-starlight cursor-pointer"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Duplica</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteProject(activeIndex)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border-celestial px-3 py-2 text-xs text-text-mist hover:text-red-300 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() =>
                    onSaveProjects(
                      `studio: save project "${activeProject.title}"`
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-lg bg-accent-gold px-4 py-2 text-xs sm:text-sm font-display font-semibold text-bg-void hover:bg-[#ecc065] disabled:opacity-50 cursor-pointer"
                >
                  <Save className="h-4 w-4" />
                  <span>{saving ? "Salvataggio..." : "Salva Progetti"}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <ToggleField
                label="Modalità Bozza"
                description="Nasconde il progetto da /progetti, Home e sitemap."
                checked={Boolean(activeProject.draft)}
                onChange={(v) =>
                  updateActiveProject((p) => ({ ...p, draft: v }))
                }
                tone="arcane"
              />
              <ToggleField
                label="In Evidenza in Home"
                description="Mostra tra i progetti principali nella Home."
                checked={activeProject.featured}
                onChange={(v) =>
                  updateActiveProject((p) => ({ ...p, featured: v }))
                }
                tone="gold"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FieldInput
                label="Titolo Progetto"
                required
                value={activeProject.title}
                onChange={(val) =>
                  updateActiveProject((p) => ({
                    ...p,
                    title: val,
                    id: idLocked ? p.id : slugifyClient(val),
                  }))
                }
              />
              <SlugInput
                label="ID / Slug URL (/progetti/...)"
                value={activeProject.id}
                sourceTitle={activeProject.title}
                locked={idLocked}
                onToggleLock={() => setIdLocked((l) => !l)}
                onChange={(val) => updateActiveProject((p) => ({ ...p, id: val }))}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <FieldInput
                label="Emblema"
                hint="es. Progetto I"
                value={activeProject.emblem}
                onChange={(val) =>
                  updateActiveProject((p) => ({ ...p, emblem: val }))
                }
              />
              <FieldInput
                label="Categoria"
                hint="es. Zine & Ambientazione"
                value={activeProject.category}
                onChange={(val) =>
                  updateActiveProject((p) => ({ ...p, category: val }))
                }
              />
              <FieldSelect
                label="Fase Lavori"
                value={activeProject.phase}
                onChange={(val) =>
                  updateActiveProject((p) => ({
                    ...p,
                    phase: val as ProjectPhase,
                  }))
                }
                options={PHASE_OPTIONS}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FieldInput
                label="Sistema di Gioco"
                value={activeProject.system}
                onChange={(val) =>
                  updateActiveProject((p) => ({ ...p, system: val }))
                }
              />
              <FieldInput
                label="Orizzonte di Rilascio"
                hint="es. Autunno 2026"
                value={activeProject.targetRelease}
                onChange={(val) =>
                  updateActiveProject((p) => ({ ...p, targetRelease: val }))
                }
              />
            </div>

            <FieldShell
              label={`Avanzamento Lavori: ${activeProject.progress}%`}
            >
              <div className="flex items-center gap-3 rounded-lg border border-border-celestial bg-bg-panel/85 px-3 py-2">
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={activeProject.progress}
                  onChange={(e) =>
                    updateActiveProject((p) => ({
                      ...p,
                      progress: Math.min(
                        100,
                        Math.max(0, Number(e.target.value) || 0)
                      ),
                    }))
                  }
                  className="flex-1 accent-[#E2B354] cursor-pointer"
                />
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={activeProject.progress}
                  onChange={(e) =>
                    updateActiveProject((p) => ({
                      ...p,
                      progress: Math.min(
                        100,
                        Math.max(0, Number(e.target.value) || 0)
                      ),
                    }))
                  }
                  className="w-16 rounded border border-border-celestial bg-bg-void px-2 py-1 text-center text-xs text-text-starlight"
                />
              </div>
            </FieldShell>

            <FieldTextarea
              label="Riassunto (Card Progetto)"
              rows={2}
              value={activeProject.summary}
              onChange={(val) =>
                updateActiveProject((p) => ({ ...p, summary: val }))
              }
            />

            <FieldTextarea
              label="Descrizione Estesa (Hero Scheda Progetto)"
              rows={4}
              value={activeProject.longDescription}
              onChange={(val) =>
                updateActiveProject((p) => ({ ...p, longDescription: val }))
              }
            />

            <StringListEditor
              label="Cosa Troverai nel Progetto (Highlights)"
              items={activeProject.highlights}
              onChange={(nextHighlights) =>
                updateActiveProject((p) => ({ ...p, highlights: nextHighlights }))
              }
              placeholder="Es. 12 isole celesti descritte con ganci immediati..."
              addLabel="Aggiungi Highlight"
            />

            {/* Roadmap */}
            <FieldShell label="Roadmap di Sviluppo">
              <div className="space-y-2.5">
                {activeProject.roadmap.map((step, sIdx) => (
                  <div
                    key={sIdx}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center rounded-xl border border-border-celestial/80 bg-bg-void/55 p-3"
                  >
                    <input
                      type="text"
                      value={step.phase}
                      onChange={(e) => {
                        const nextRm = [...activeProject.roadmap];
                        nextRm[sIdx] = { ...step, phase: e.target.value };
                        updateActiveProject((p) => ({ ...p, roadmap: nextRm }));
                      }}
                      placeholder="Fase 1"
                      className={`${STUDIO_INPUT_CLASS} sm:col-span-3`}
                    />
                    <input
                      type="text"
                      value={step.title}
                      onChange={(e) => {
                        const nextRm = [...activeProject.roadmap];
                        nextRm[sIdx] = { ...step, title: e.target.value };
                        updateActiveProject((p) => ({ ...p, roadmap: nextRm }));
                      }}
                      placeholder="Titolo tappa..."
                      className={`${STUDIO_INPUT_CLASS} sm:col-span-4`}
                    />
                    <select
                      value={step.status}
                      onChange={(e) => {
                        const nextRm = [...activeProject.roadmap];
                        nextRm[sIdx] = {
                          ...step,
                          status: e.target.value as
                            | "completata"
                            | "in_corso"
                            | "prossima",
                        };
                        updateActiveProject((p) => ({ ...p, roadmap: nextRm }));
                      }}
                      className={`${STUDIO_INPUT_CLASS} sm:col-span-3`}
                    >
                      {ROADMAP_STATUS_OPTIONS.map((opt) => (
                        <option
                          key={opt.value}
                          value={opt.value}
                          className="bg-bg-void"
                        >
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <div className="sm:col-span-2 flex justify-end gap-1">
                      <button
                        type="button"
                        disabled={sIdx === 0}
                        onClick={() =>
                          updateActiveProject((p) => ({
                            ...p,
                            roadmap: moveArrayItem(p.roadmap, sIdx, -1),
                          }))
                        }
                        className="inline-flex h-8 w-8 items-center justify-center rounded border border-border-celestial text-text-mist hover:text-text-starlight disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={sIdx === activeProject.roadmap.length - 1}
                        onClick={() =>
                          updateActiveProject((p) => ({
                            ...p,
                            roadmap: moveArrayItem(p.roadmap, sIdx, 1),
                          }))
                        }
                        className="inline-flex h-8 w-8 items-center justify-center rounded border border-border-celestial text-text-mist hover:text-text-starlight disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          updateActiveProject((p) => ({
                            ...p,
                            roadmap: p.roadmap.filter((_, i) => i !== sIdx),
                          }))
                        }
                        className="inline-flex h-8 w-8 items-center justify-center rounded border border-border-celestial text-text-mist hover:text-red-300 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    updateActiveProject((p) => ({
                      ...p,
                      roadmap: [
                        ...p.roadmap,
                        {
                          phase: `Fase ${p.roadmap.length + 1}`,
                          title: "",
                          status: "prossima",
                        },
                      ],
                    }))
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-accent-aether/50 bg-accent-aether/8 px-3 py-1.5 text-xs font-medium text-accent-aether hover:bg-accent-aether/15 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Aggiungi Tappa Roadmap</span>
                </button>
              </div>
            </FieldShell>

            {/* Specs */}
            <FieldShell label="Scheda Tecnica (Etichetta / Valore)">
              <div className="space-y-2">
                {activeProject.specs.map((spec, spIdx) => (
                  <div
                    key={spIdx}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center"
                  >
                    <input
                      type="text"
                      value={spec.label}
                      onChange={(e) => {
                        const nextSpecs = [...activeProject.specs];
                        nextSpecs[spIdx] = { ...spec, label: e.target.value };
                        updateActiveProject((p) => ({ ...p, specs: nextSpecs }));
                      }}
                      placeholder="Etichetta (es. Formato)"
                      className={`${STUDIO_INPUT_CLASS} sm:col-span-4`}
                    />
                    <input
                      type="text"
                      value={spec.value}
                      onChange={(e) => {
                        const nextSpecs = [...activeProject.specs];
                        nextSpecs[spIdx] = { ...spec, value: e.target.value };
                        updateActiveProject((p) => ({ ...p, specs: nextSpecs }));
                      }}
                      placeholder="Valore (es. PDF interattivo + A5)"
                      className={`${STUDIO_INPUT_CLASS} sm:col-span-6`}
                    />
                    <div className="sm:col-span-2 flex justify-end gap-1">
                      <button
                        type="button"
                        disabled={spIdx === 0}
                        onClick={() =>
                          updateActiveProject((p) => ({
                            ...p,
                            specs: moveArrayItem(p.specs, spIdx, -1),
                          }))
                        }
                        className="inline-flex h-8 w-8 items-center justify-center rounded border border-border-celestial text-text-mist hover:text-text-starlight disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={spIdx === activeProject.specs.length - 1}
                        onClick={() =>
                          updateActiveProject((p) => ({
                            ...p,
                            specs: moveArrayItem(p.specs, spIdx, 1),
                          }))
                        }
                        className="inline-flex h-8 w-8 items-center justify-center rounded border border-border-celestial text-text-mist hover:text-text-starlight disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          updateActiveProject((p) => ({
                            ...p,
                            specs: p.specs.filter((_, i) => i !== spIdx),
                          }))
                        }
                        className="inline-flex h-8 w-8 items-center justify-center rounded border border-border-celestial text-text-mist hover:text-red-300 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    updateActiveProject((p) => ({
                      ...p,
                      specs: [...p.specs, { label: "", value: "" }],
                    }))
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-accent-gold/50 bg-accent-gold/8 px-3 py-1.5 text-xs font-medium text-accent-gold hover:bg-accent-gold/15 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Aggiungi Voce Scheda Tecnica</span>
                </button>
              </div>
            </FieldShell>
          </ArcaneCard>
        ) : (
          <ArcaneCard interactive={false} padding="lg" className="text-center space-y-4">
            <p className="text-text-mist">
              Seleziona un progetto o creane uno nuovo.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleAddProject}
                className="inline-flex items-center gap-1.5 rounded-lg border border-accent-aether/60 bg-accent-aether/12 px-4 py-2 text-xs font-display font-semibold text-accent-aether hover:bg-accent-aether/20 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Nuovo Progetto</span>
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => onSaveProjects("studio: update projects")}
                className="inline-flex items-center gap-2 rounded-lg bg-accent-gold px-4 py-2 text-xs font-display font-semibold text-bg-void hover:bg-[#ecc065] disabled:opacity-50 cursor-pointer"
              >
                <Save className="h-4 w-4" />
                <span>{saving ? "Salvataggio..." : "Salva Progetti"}</span>
              </button>
            </div>
          </ArcaneCard>
        )}
      </div>
    </div>
  );
}
