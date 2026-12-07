"use client";

import type { ReactNode } from "react";
import { ArrowDown, ArrowUp, Lock, Plus, RefreshCw, Trash2, Unlock } from "lucide-react";

export function slugifyClient(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 96);
}

export function extractYouTubeId(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return "";
  try {
    if (/^https?:\/\//i.test(trimmed)) {
      const url = new URL(trimmed);
      if (url.hostname.includes("youtu.be")) {
        return url.pathname.replace(/^\//, "").split("/")[0] || trimmed;
      }
      const vParam = url.searchParams.get("v");
      if (vParam) return vParam;
      const parts = url.pathname.split("/").filter(Boolean);
      const embedIdx = parts.findIndex((p) => p === "embed" || p === "shorts" || p === "live");
      if (embedIdx >= 0 && parts[embedIdx + 1]) {
        return parts[embedIdx + 1];
      }
    }
  } catch {
    // fallback to raw value
  }
  return trimmed;
}

export function moveArrayItem<T>(arr: T[], index: number, direction: -1 | 1): T[] {
  const target = index + direction;
  if (target < 0 || target >= arr.length) return arr;
  const next = [...arr];
  const [item] = next.splice(index, 1);
  next.splice(target, 0, item);
  return next;
}

export function FieldShell({
  label,
  hint,
  required,
  children,
}: {
  label: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="astral-label text-[11px] text-text-starlight/90">
          {label}
          {required ? <span className="text-accent-gold ml-1">*</span> : null}
        </span>
        {hint ? (
          <span className="text-[11px] text-text-mist/80">{hint}</span>
        ) : null}
      </div>
      {children}
    </div>
  );
}

export const STUDIO_INPUT_CLASS =
  "w-full rounded-lg border border-border-celestial bg-bg-panel/85 px-3.5 py-2.5 text-sm text-text-starlight placeholder:text-text-mist/55 focus:border-accent-aether focus:outline-none transition-colors";

export function FieldInput({
  label,
  hint,
  required,
  value,
  onChange,
  placeholder,
  type = "text",
  min,
  max,
}: {
  label: string;
  hint?: string;
  required?: boolean;
  value: string | number;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  min?: number;
  max?: number;
}) {
  return (
    <FieldShell label={label} hint={hint} required={required}>
      <input
        type={type}
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={STUDIO_INPUT_CLASS}
      />
    </FieldShell>
  );
}

export function FieldTextarea({
  label,
  hint,
  required,
  value,
  onChange,
  placeholder,
  rows = 3,
}: {
  label: string;
  hint?: string;
  required?: boolean;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <FieldShell label={label} hint={hint} required={required}>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`${STUDIO_INPUT_CLASS} resize-y leading-relaxed`}
      />
    </FieldShell>
  );
}

export function FieldSelect({
  label,
  hint,
  value,
  onChange,
  options,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
}) {
  return (
    <FieldShell label={label} hint={hint}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={STUDIO_INPUT_CLASS}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-bg-void text-text-starlight">
            {opt.label}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}

export function SlugInput({
  label = "Slug URL",
  hint,
  value,
  sourceTitle,
  locked,
  onToggleLock,
  onChange,
}: {
  label?: string;
  hint?: string;
  value: string;
  sourceTitle: string;
  locked: boolean;
  onToggleLock: () => void;
  onChange: (value: string) => void;
}) {
  return (
    <FieldShell label={label} hint={hint}>
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(slugifyClient(e.target.value))}
          placeholder="es. le-ceneri-della-corona"
          className={`${STUDIO_INPUT_CLASS} font-mono text-xs`}
        />
        <button
          type="button"
          onClick={() => onChange(slugifyClient(sourceTitle))}
          title="Rigenera slug dal titolo"
          className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg border border-border-celestial bg-bg-void/70 px-3 text-xs text-text-mist hover:border-accent-aether hover:text-accent-aether transition-colors cursor-pointer"
        >
          <RefreshCw className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span className="hidden sm:inline">Dal titolo</span>
        </button>
        <button
          type="button"
          onClick={onToggleLock}
          title={locked ? "Slug bloccato (non cambia col titolo)" : "Slug sincronizzato col titolo"}
          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
            locked
              ? "border-accent-gold/60 bg-accent-gold/12 text-accent-gold"
              : "border-border-celestial bg-bg-void/70 text-text-mist hover:text-text-starlight"
          }`}
        >
          {locked ? <Lock className="h-3.5 w-3.5" /> : <Unlock className="h-3.5 w-3.5" />}
        </button>
      </div>
    </FieldShell>
  );
}

export function ToggleField({
  label,
  description,
  checked,
  onChange,
  tone = "aether",
}: {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  tone?: "aether" | "gold" | "arcane";
}) {
  const activeBorder =
    tone === "gold"
      ? "border-accent-gold/65 bg-accent-gold/12"
      : tone === "arcane"
      ? "border-accent-arcane/65 bg-accent-arcane/14"
      : "border-accent-aether/65 bg-accent-aether/12";

  const knobColor =
    tone === "gold"
      ? "bg-accent-gold"
      : tone === "arcane"
      ? "bg-accent-arcane"
      : "bg-accent-aether";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`w-full flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
        checked
          ? activeBorder
          : "border-border-celestial bg-bg-void/55 hover:border-border-celestial/90"
      }`}
    >
      <div className="min-w-0">
        <p className="text-xs sm:text-sm font-medium text-text-starlight">
          {label}
        </p>
        {description ? (
          <p className="text-[11px] text-text-mist/85 leading-snug mt-0.5">
            {description}
          </p>
        ) : null}
      </div>
      <span
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors ${
          checked
            ? "border-transparent bg-bg-void/80"
            : "border-border-celestial bg-bg-panel"
        }`}
      >
        <span
          className={`inline-block h-4 w-4 rounded-full transition-transform ${
            checked ? `translate-x-5 ${knobColor}` : "translate-x-1 bg-text-mist/60"
          }`}
        />
      </span>
    </button>
  );
}

export function AuraPicker({
  value,
  onChange,
}: {
  value: "gold" | "aether" | "arcane";
  onChange: (value: "gold" | "aether" | "arcane") => void;
}) {
  const options: Array<{
    id: "gold" | "aether" | "arcane";
    label: string;
    dot: string;
  }> = [
    { id: "gold", label: "Oro Alchemico", dot: "bg-accent-gold" },
    { id: "aether", label: "Etere Ciano", dot: "bg-accent-aether" },
    { id: "arcane", label: "Arcano Viola", dot: "bg-accent-arcane" },
  ];

  return (
    <FieldShell label="Aura / Colore Scheda">
      <div className="grid grid-cols-3 gap-2">
        {options.map((opt) => {
          const active = value === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChange(opt.id)}
              className={`flex items-center justify-center gap-2 rounded-lg border px-2.5 py-2 text-xs font-medium transition-all cursor-pointer ${
                active
                  ? "border-accent-gold bg-accent-gold/12 text-text-starlight"
                  : "border-border-celestial bg-bg-void/60 text-text-mist hover:text-text-starlight"
              }`}
            >
              <span className={`h-2.5 w-2.5 rounded-full ${opt.dot}`} />
              <span className="truncate">{opt.label}</span>
            </button>
          );
        })}
      </div>
    </FieldShell>
  );
}

export function StringListEditor({
  label,
  hint,
  items,
  onChange,
  placeholder = "Nuova voce...",
  addLabel = "Aggiungi voce",
  multiline = false,
}: {
  label: string;
  hint?: string;
  items: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
  addLabel?: string;
  multiline?: boolean;
}) {
  const updateItem = (idx: number, val: string) => {
    const next = [...items];
    next[idx] = val;
    onChange(next);
  };

  const removeItem = (idx: number) => {
    onChange(items.filter((_, i) => i !== idx));
  };

  return (
    <FieldShell label={label} hint={hint}>
      <div className="space-y-2">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-start gap-2">
            <span className="inline-flex h-9 w-7 shrink-0 items-center justify-center rounded-md border border-border-celestial/70 bg-bg-void/60 text-[11px] text-text-mist">
              {idx + 1}
            </span>
            {multiline ? (
              <textarea
                rows={2}
                value={item}
                onChange={(e) => updateItem(idx, e.target.value)}
                placeholder={placeholder}
                className={`${STUDIO_INPUT_CLASS} resize-y`}
              />
            ) : (
              <input
                type="text"
                value={item}
                onChange={(e) => updateItem(idx, e.target.value)}
                placeholder={placeholder}
                className={STUDIO_INPUT_CLASS}
              />
            )}
            <div className="flex items-center gap-1 shrink-0 pt-0.5">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => onChange(moveArrayItem(items, idx, -1))}
                title="Sposta su"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border-celestial bg-bg-void/70 text-text-mist hover:text-text-starlight disabled:opacity-30 cursor-pointer"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                disabled={idx === items.length - 1}
                onClick={() => onChange(moveArrayItem(items, idx, 1))}
                title="Sposta giù"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border-celestial bg-bg-void/70 text-text-mist hover:text-text-starlight disabled:opacity-30 cursor-pointer"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => removeItem(idx)}
                title="Rimuovi"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border-celestial bg-bg-void/70 text-text-mist hover:border-red-400/60 hover:text-red-300 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={() => onChange([...items, ""])}
          className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-accent-aether/50 bg-accent-aether/8 px-3 py-1.5 text-xs font-medium text-accent-aether hover:bg-accent-aether/15 transition-colors cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>{addLabel}</span>
        </button>
      </div>
    </FieldShell>
  );
}
