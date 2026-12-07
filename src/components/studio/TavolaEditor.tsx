"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Compass,
  ExternalLink,
  Feather,
  Globe,
  Plus,
  Save,
  ScrollText,
  Shield,
  Sparkles,
  Trash2,
  Users,
} from "lucide-react";
import { ArcaneCard } from "@/components/ui/ArcaneCard";
import { Badge } from "@/components/ui/Badge";
import {
  FieldInput,
  FieldSelect,
  FieldTextarea,
  moveArrayItem,
  SlugInput,
  slugifyClient,
  StringListEditor,
} from "@/components/studio/StudioFields";
import type {
  CollectiveMember,
  ManifestoIconName,
  TavolaContent,
} from "@/types/content";

const MANIFESTO_ICON_OPTIONS: Array<{
  value: ManifestoIconName;
  label: string;
}> = [
  { value: "compass", label: "Bussola" },
  { value: "feather", label: "Piuma" },
  { value: "sparkles", label: "Scintille" },
  { value: "users", label: "Compagnia" },
  { value: "scroll", label: "Pergamena" },
  { value: "shield", label: "Scudo" },
];

function createEmptyMember(index: number): CollectiveMember {
  return {
    id: `nuovo-membro-${index + 1}`,
    constellation: `Stella ${index + 1}`,
    name: `Nuovo Membro ${index + 1}`,
    tableRole: "Ruolo al Tavolo",
    specialties: ["Dark Fantasy"],
    bio: "",
  };
}

export function TavolaEditor({
  tavola,
  saving,
  dirty,
  onChangeTavola,
  onSaveTavola,
}: {
  tavola: TavolaContent;
  saving: boolean;
  dirty: boolean;
  onChangeTavola: (next: TavolaContent) => void;
  onSaveTavola: (commitLabel: string) => Promise<void>;
}) {
  const [subTab, setSubTab] = useState<"members" | "manifesto" | "social">(
    "members"
  );
  const [selectedMemberId, setSelectedMemberId] = useState<string>(
    tavola.members[0]?.id || ""
  );
  const [idLocked, setIdLocked] = useState<boolean>(true);

  const selectedIdx = tavola.members.findIndex((m) => m.id === selectedMemberId);
  const activeIdx = selectedIdx >= 0 ? selectedIdx : 0;
  const activeMember = tavola.members[activeIdx];

  const updateActiveMember = (
    updater: (m: CollectiveMember) => CollectiveMember
  ) => {
    if (!activeMember) return;
    const nextMembers = [...tavola.members];
    const updated = updater(activeMember);
    nextMembers[activeIdx] = updated;
    onChangeTavola({ ...tavola, members: nextMembers });
    if (updated.id !== selectedMemberId) {
      setSelectedMemberId(updated.id);
    }
  };

  const handleAddMember = () => {
    const fresh = createEmptyMember(tavola.members.length);
    let candidate = fresh.id;
    let n = 2;
    while (tavola.members.some((m) => m.id === candidate)) {
      candidate = `${fresh.id}-${n++}`;
    }
    fresh.id = candidate;
    onChangeTavola({ ...tavola, members: [...tavola.members, fresh] });
    setSelectedMemberId(fresh.id);
    setIdLocked(false);
    setSubTab("members");
  };

  const handleDeleteMember = (idx: number) => {
    const target = tavola.members[idx];
    if (!target) return;
    if (!window.confirm(`Rimuovere "${target.name}" dalla Tavola?`)) return;
    const nextMembers = tavola.members.filter((_, i) => i !== idx);
    onChangeTavola({ ...tavola, members: nextMembers });
    setSelectedMemberId(nextMembers[0]?.id || "");
  };

  const renderIconPreview = (icon: ManifestoIconName) => {
    switch (icon) {
      case "compass":
        return <Compass className="h-4 w-4 text-accent-gold" />;
      case "feather":
        return <Feather className="h-4 w-4 text-accent-gold" />;
      case "users":
        return <Users className="h-4 w-4 text-accent-gold" />;
      case "scroll":
        return <ScrollText className="h-4 w-4 text-accent-gold" />;
      case "shield":
        return <Shield className="h-4 w-4 text-accent-gold" />;
      default:
        return <Sparkles className="h-4 w-4 text-accent-gold" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Action & Sub-Tab Switch */}
      <ArcaneCard interactive={false} padding="md" className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSubTab("members")}
            className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
              subTab === "members"
                ? "border-accent-gold bg-accent-gold/15 text-accent-gold"
                : "border-border-celestial bg-bg-void/60 text-text-mist hover:text-text-starlight"
            }`}
          >
            <Users className="h-4 w-4" />
            <span>Membri del Collettivo ({tavola.members.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab("manifesto")}
            className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
              subTab === "manifesto"
                ? "border-accent-aether bg-accent-aether/15 text-accent-aether"
                : "border-border-celestial bg-bg-void/60 text-text-mist hover:text-text-starlight"
            }`}
          >
            <Compass className="h-4 w-4" />
            <span>Pagina &amp; Manifesto</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab("social")}
            className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
              subTab === "social"
                ? "border-accent-arcane bg-accent-arcane/18 text-[#D8B4FE]"
                : "border-border-celestial bg-bg-void/60 text-text-mist hover:text-text-starlight"
            }`}
          >
            <Globe className="h-4 w-4" />
            <span>Social &amp; Home</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {dirty && (
            <span className="text-[11px] text-accent-gold">
              ● Modifiche non salvate
            </span>
          )}
          <a
            href="/collettivo"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border-celestial px-3 py-2 text-xs text-accent-aether hover:border-accent-aether"
          >
            <span>Apri La Tavola</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            disabled={saving}
            onClick={() => onSaveTavola("studio: update La Tavola and site links")}
            className="inline-flex items-center gap-2 rounded-lg bg-accent-gold px-4 py-2 text-xs sm:text-sm font-display font-semibold text-bg-void hover:bg-[#ecc065] disabled:opacity-50 cursor-pointer"
          >
            <Save className="h-4 w-4" />
            <span>{saving ? "Salvataggio..." : "Salva La Tavola"}</span>
          </button>
        </div>
      </ArcaneCard>

      {subTab === "members" && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <aside className="xl:col-span-4">
            <ArcaneCard interactive={false} padding="md" className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="astral-label text-[10px] text-accent-gold">
                    La Compagnia
                  </p>
                  <h3 className="font-display text-lg font-semibold text-text-starlight">
                    Voci al Tavolo
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleAddMember}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-accent-gold px-3 py-2 text-xs font-display font-semibold text-bg-void hover:bg-[#ecc065] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Nuovo</span>
                </button>
              </div>

              <div className="space-y-2">
                {tavola.members.map((member, idx) => {
                  const active = activeMember?.id === member.id;
                  return (
                    <div
                      key={`${member.id}-${idx}`}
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
                            setSelectedMemberId(member.id);
                            setIdLocked(true);
                          }}
                          className="text-left flex-1 min-w-0 cursor-pointer"
                        >
                          <p className="astral-label text-[9px] text-accent-aether">
                            {member.constellation}
                          </p>
                          <p className="font-display text-sm font-semibold text-text-starlight truncate">
                            {member.name}
                          </p>
                          <p className="text-[11px] text-text-mist truncate">
                            {member.tableRole}
                          </p>
                        </button>
                        <div className="flex flex-col gap-1 shrink-0">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() =>
                              onChangeTavola({
                                ...tavola,
                                members: moveArrayItem(tavola.members, idx, -1),
                              })
                            }
                            className="inline-flex h-6 w-6 items-center justify-center rounded border border-border-celestial text-text-mist hover:text-text-starlight disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowUp className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === tavola.members.length - 1}
                            onClick={() =>
                              onChangeTavola({
                                ...tavola,
                                members: moveArrayItem(tavola.members, idx, 1),
                              })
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

          <div className="xl:col-span-8">
            {activeMember ? (
              <ArcaneCard interactive={false} aura="gold" padding="lg" className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-celestial/70 pb-4">
                  <div>
                    <Badge variant="aether">{activeMember.constellation}</Badge>
                    <h3 className="font-display text-2xl font-semibold text-text-starlight mt-1">
                      {activeMember.name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteMember(activeIdx)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border-celestial px-3 py-2 text-xs text-text-mist hover:text-red-300 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Rimuovi Membro</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FieldInput
                    label="Nome e Cognome"
                    required
                    value={activeMember.name}
                    onChange={(val) =>
                      updateActiveMember((m) => ({
                        ...m,
                        name: val,
                        id: idLocked ? m.id : slugifyClient(val),
                      }))
                    }
                  />
                  <SlugInput
                    label="ID Membro"
                    value={activeMember.id}
                    sourceTitle={activeMember.name}
                    locked={idLocked}
                    onToggleLock={() => setIdLocked((l) => !l)}
                    onChange={(val) => updateActiveMember((m) => ({ ...m, id: val }))}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FieldInput
                    label="Costellazione / Ordine"
                    hint="es. Prima Stella"
                    value={activeMember.constellation}
                    onChange={(val) =>
                      updateActiveMember((m) => ({ ...m, constellation: val }))
                    }
                  />
                  <FieldInput
                    label="Ruolo al Tavolo"
                    value={activeMember.tableRole}
                    onChange={(val) =>
                      updateActiveMember((m) => ({ ...m, tableRole: val }))
                    }
                  />
                </div>

                <FieldTextarea
                  label="Biografia"
                  rows={4}
                  value={activeMember.bio}
                  onChange={(val) =>
                    updateActiveMember((m) => ({ ...m, bio: val }))
                  }
                />

                <StringListEditor
                  label="Specialità"
                  items={activeMember.specialties}
                  onChange={(nextSpecs) =>
                    updateActiveMember((m) => ({ ...m, specialties: nextSpecs }))
                  }
                  placeholder="Es. Dark Fantasy"
                  addLabel="Aggiungi Specialità"
                />
              </ArcaneCard>
            ) : null}
          </div>
        </div>
      )}

      {subTab === "manifesto" && (
        <div className="space-y-6">
          <ArcaneCard interactive={false} aura="gold" padding="lg" className="space-y-5">
            <h3 className="font-display text-xl text-text-starlight border-b border-border-celestial/70 pb-3">
              Hero Pagina &ldquo;La Tavola&rdquo;
            </h3>
            <StringListEditor
              label="Badge Superiori"
              items={tavola.hero.badges}
              onChange={(nextBadges) =>
                onChangeTavola({
                  ...tavola,
                  hero: { ...tavola.hero, badges: nextBadges },
                })
              }
              addLabel="Aggiungi Badge"
            />
            <FieldInput
              label="Titolo Principale Pagina"
              value={tavola.hero.title}
              onChange={(val) =>
                onChangeTavola({
                  ...tavola,
                  hero: { ...tavola.hero, title: val },
                })
              }
            />
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <FieldInput
                label="Parola Evidenziata"
                value={tavola.hero.introPrefix}
                onChange={(val) =>
                  onChangeTavola({
                    ...tavola,
                    hero: { ...tavola.hero, introPrefix: val },
                  })
                }
              />
              <div className="sm:col-span-3">
                <FieldTextarea
                  label="Testo Introduttivo"
                  rows={3}
                  value={tavola.hero.introSuffix}
                  onChange={(val) =>
                    onChangeTavola({
                      ...tavola,
                      hero: { ...tavola.hero, introSuffix: val },
                    })
                  }
                />
              </div>
            </div>
          </ArcaneCard>

          <ArcaneCard interactive={false} aura="aether" padding="lg" className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-celestial/70 pb-3">
              <h3 className="font-display text-xl text-text-starlight">
                Principi del Manifesto ({tavola.manifestoValues.length})
              </h3>
              <button
                type="button"
                onClick={() =>
                  onChangeTavola({
                    ...tavola,
                    manifestoValues: [
                      ...tavola.manifestoValues,
                      {
                        icon: "sparkles",
                        eyebrow: `Principio ${tavola.manifestoValues.length + 1}`,
                        title: "",
                        description: "",
                      },
                    ],
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-accent-aether/60 bg-accent-aether/12 px-3 py-1.5 text-xs font-medium text-accent-aether hover:bg-accent-aether/20 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Aggiungi Principio</span>
              </button>
            </div>

            <div className="space-y-4">
              {tavola.manifestoValues.map((val, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-border-celestial bg-bg-void/50 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2">
                      {renderIconPreview(val.icon)}
                      <span className="astral-label text-xs text-accent-aether">
                        {val.eyebrow || `Principio ${idx + 1}`}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() =>
                          onChangeTavola({
                            ...tavola,
                            manifestoValues: moveArrayItem(
                              tavola.manifestoValues,
                              idx,
                              -1
                            ),
                          })
                        }
                        className="inline-flex h-8 w-8 items-center justify-center rounded border border-border-celestial text-text-mist hover:text-text-starlight disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === tavola.manifestoValues.length - 1}
                        onClick={() =>
                          onChangeTavola({
                            ...tavola,
                            manifestoValues: moveArrayItem(
                              tavola.manifestoValues,
                              idx,
                              1
                            ),
                          })
                        }
                        className="inline-flex h-8 w-8 items-center justify-center rounded border border-border-celestial text-text-mist hover:text-text-starlight disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onChangeTavola({
                            ...tavola,
                            manifestoValues: tavola.manifestoValues.filter(
                              (_, i) => i !== idx
                            ),
                          })
                        }
                        className="inline-flex h-8 w-8 items-center justify-center rounded border border-border-celestial text-text-mist hover:text-red-300 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <FieldSelect
                      label="Icona"
                      value={val.icon}
                      onChange={(v) => {
                        const next = [...tavola.manifestoValues];
                        next[idx] = { ...val, icon: v as ManifestoIconName };
                        onChangeTavola({ ...tavola, manifestoValues: next });
                      }}
                      options={MANIFESTO_ICON_OPTIONS}
                    />
                    <FieldInput
                      label="Soprattitolo"
                      value={val.eyebrow}
                      onChange={(v) => {
                        const next = [...tavola.manifestoValues];
                        next[idx] = { ...val, eyebrow: v };
                        onChangeTavola({ ...tavola, manifestoValues: next });
                      }}
                    />
                    <FieldInput
                      label="Titolo Principio"
                      value={val.title}
                      onChange={(v) => {
                        const next = [...tavola.manifestoValues];
                        next[idx] = { ...val, title: v };
                        onChangeTavola({ ...tavola, manifestoValues: next });
                      }}
                    />
                  </div>
                  <FieldTextarea
                    label="Descrizione"
                    rows={2}
                    value={val.description}
                    onChange={(v) => {
                      const next = [...tavola.manifestoValues];
                      next[idx] = { ...val, description: v };
                      onChangeTavola({ ...tavola, manifestoValues: next });
                    }}
                  />
                </div>
              ))}
            </div>
          </ArcaneCard>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ArcaneCard interactive={false} padding="lg" className="space-y-4">
              <h3 className="font-display text-lg text-text-starlight">
                Intestazione Sezione Membri
              </h3>
              <FieldInput
                label="Etichetta Divisore"
                value={tavola.membersSection.dividerLabel}
                onChange={(val) =>
                  onChangeTavola({
                    ...tavola,
                    membersSection: {
                      ...tavola.membersSection,
                      dividerLabel: val,
                    },
                  })
                }
              />
              <FieldInput
                label="Soprattitolo"
                value={tavola.membersSection.eyebrow}
                onChange={(val) =>
                  onChangeTavola({
                    ...tavola,
                    membersSection: { ...tavola.membersSection, eyebrow: val },
                  })
                }
              />
              <FieldInput
                label="Titolo Sezione"
                value={tavola.membersSection.title}
                onChange={(val) =>
                  onChangeTavola({
                    ...tavola,
                    membersSection: { ...tavola.membersSection, title: val },
                  })
                }
              />
              <FieldTextarea
                label="Descrizione Sezione"
                rows={2}
                value={tavola.membersSection.description}
                onChange={(val) =>
                  onChangeTavola({
                    ...tavola,
                    membersSection: {
                      ...tavola.membersSection,
                      description: val,
                    },
                  })
                }
              />
            </ArcaneCard>

            <ArcaneCard interactive={false} padding="lg" className="space-y-4">
              <h3 className="font-display text-lg text-text-starlight">
                Intestazione Sezione Contatti
              </h3>
              <FieldInput
                label="Etichetta Divisore"
                value={tavola.contactSection.dividerLabel}
                onChange={(val) =>
                  onChangeTavola({
                    ...tavola,
                    contactSection: {
                      ...tavola.contactSection,
                      dividerLabel: val,
                    },
                  })
                }
              />
              <FieldInput
                label="Soprattitolo"
                value={tavola.contactSection.eyebrow}
                onChange={(val) =>
                  onChangeTavola({
                    ...tavola,
                    contactSection: { ...tavola.contactSection, eyebrow: val },
                  })
                }
              />
              <FieldInput
                label="Titolo Sezione"
                value={tavola.contactSection.title}
                onChange={(val) =>
                  onChangeTavola({
                    ...tavola,
                    contactSection: { ...tavola.contactSection, title: val },
                  })
                }
              />
              <FieldTextarea
                label="Descrizione Sezione"
                rows={2}
                value={tavola.contactSection.description}
                onChange={(val) =>
                  onChangeTavola({
                    ...tavola,
                    contactSection: {
                      ...tavola.contactSection,
                      description: val,
                    },
                  })
                }
              />
            </ArcaneCard>
          </div>
        </div>
      )}

      {subTab === "social" && (
        <div className="space-y-6">
          <ArcaneCard interactive={false} aura="arcane" padding="lg" className="space-y-5">
            <h3 className="font-display text-xl text-text-starlight border-b border-border-celestial/70 pb-3">
              Canali Social del Sito (Navbar, Menu Mobile &amp; Box Seguici)
            </h3>
            <div className="space-y-4">
              {tavola.socialChannels.map((ch, idx) => (
                <div
                  key={ch.id}
                  className="grid grid-cols-1 md:grid-cols-12 gap-3 rounded-xl border border-border-celestial bg-bg-void/50 p-4"
                >
                  <div className="md:col-span-3">
                    <FieldInput
                      label={`Etichetta (${ch.id})`}
                      value={ch.label}
                      onChange={(val) => {
                        const next = [...tavola.socialChannels];
                        next[idx] = { ...ch, label: val };
                        onChangeTavola({ ...tavola, socialChannels: next });
                      }}
                    />
                  </div>
                  <div className="md:col-span-5">
                    <FieldInput
                      label="URL Canale"
                      value={ch.href}
                      onChange={(val) => {
                        const next = [...tavola.socialChannels];
                        next[idx] = { ...ch, href: val };
                        onChangeTavola({ ...tavola, socialChannels: next });
                      }}
                      placeholder="https://..."
                    />
                  </div>
                  <div className="md:col-span-4">
                    <FieldInput
                      label="Descrizione"
                      value={ch.description}
                      onChange={(val) => {
                        const next = [...tavola.socialChannels];
                        next[idx] = { ...ch, description: val };
                        onChangeTavola({ ...tavola, socialChannels: next });
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </ArcaneCard>

          <ArcaneCard interactive={false} aura="gold" padding="lg" className="space-y-5">
            <h3 className="font-display text-xl text-text-starlight border-b border-border-celestial/70 pb-3">
              Testi Hero &amp; Box &ldquo;Seguici&rdquo; in Home
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FieldInput
                label="Hero Soprattitolo"
                value={tavola.home.heroEyebrow}
                onChange={(val) =>
                  onChangeTavola({
                    ...tavola,
                    home: { ...tavola.home, heroEyebrow: val },
                  })
                }
              />
              <FieldInput
                label="Nome Brand Evidenziato"
                value={tavola.home.heroBrandHighlight}
                onChange={(val) =>
                  onChangeTavola({
                    ...tavola,
                    home: { ...tavola.home, heroBrandHighlight: val },
                  })
                }
              />
            </div>
            <FieldInput
              label="Titolo Hero Principale"
              value={tavola.home.heroTitle}
              onChange={(val) =>
                onChangeTavola({
                  ...tavola,
                  home: { ...tavola.home, heroTitle: val },
                })
              }
            />
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <FieldInput
                label="Prefisso Sottotitolo"
                value={tavola.home.heroSubtitlePrefix}
                onChange={(val) =>
                  onChangeTavola({
                    ...tavola,
                    home: { ...tavola.home, heroSubtitlePrefix: val },
                  })
                }
              />
              <div className="sm:col-span-3">
                <FieldInput
                  label="Suffisso Sottotitolo"
                  value={tavola.home.heroSubtitleSuffix}
                  onChange={(val) =>
                    onChangeTavola({
                      ...tavola,
                      home: { ...tavola.home, heroSubtitleSuffix: val },
                    })
                  }
                />
              </div>
            </div>

            <div className="border-t border-border-celestial/70 pt-4 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FieldInput
                  label="Box Seguici · Soprattitolo"
                  value={tavola.home.portalEyebrow}
                  onChange={(val) =>
                    onChangeTavola({
                      ...tavola,
                      home: { ...tavola.home, portalEyebrow: val },
                    })
                  }
                />
                <FieldInput
                  label="Box Seguici · Titolo"
                  value={tavola.home.portalTitle}
                  onChange={(val) =>
                    onChangeTavola({
                      ...tavola,
                      home: { ...tavola.home, portalTitle: val },
                    })
                  }
                />
              </div>
              <FieldTextarea
                label="Box Seguici · Descrizione"
                rows={2}
                value={tavola.home.portalDescription}
                onChange={(val) =>
                  onChangeTavola({
                    ...tavola,
                    home: { ...tavola.home, portalDescription: val },
                  })
                }
              />
            </div>
          </ArcaneCard>
        </div>
      )}
    </div>
  );
}
