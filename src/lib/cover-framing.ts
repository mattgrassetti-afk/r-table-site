export type CoverFit = "cover" | "contain";

export const DEFAULT_COVER_POSITION = "50% 50%";
export const DEFAULT_COVER_ZOOM = 1;
export const DEFAULT_COVER_FIT: CoverFit = "cover";

export function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val));
}

export function parseCoverPosition(position?: string): { x: number; y: number } {
  if (!position) return { x: 50, y: 50 };
  const match = position
    .trim()
    .match(/^(\d{1,3}(?:\.\d+)?)%\s+(\d{1,3}(?:\.\d+)?)%$/);
  if (!match) return { x: 50, y: 50 };
  const x = Math.round(clamp(Number(match[1]), 0, 100));
  const y = Math.round(clamp(Number(match[2]), 0, 100));
  if (!Number.isFinite(x) || !Number.isFinite(y)) return { x: 50, y: 50 };
  return { x, y };
}

export function formatCoverPosition(x: number, y: number): string {
  return `${Math.round(clamp(x, 0, 100))}% ${Math.round(clamp(y, 0, 100))}%`;
}

export function normalizeCoverZoom(zoom?: number): number {
  if (typeof zoom !== "number" || !Number.isFinite(zoom)) {
    return DEFAULT_COVER_ZOOM;
  }
  return Math.round(clamp(zoom, 1, 2.5) * 100) / 100;
}

export function normalizeCoverFit(fit?: string): CoverFit {
  return fit === "contain" ? "contain" : "cover";
}

export function getCoverImageStyle(opts: {
  position?: string;
  zoom?: number;
  fit?: string;
}): {
  objectFit: CoverFit;
  objectPosition: string;
  transform?: string;
  transformOrigin?: string;
} {
  const fit = normalizeCoverFit(opts.fit);
  const { x, y } = parseCoverPosition(opts.position);
  const zoom = normalizeCoverZoom(opts.zoom);
  const pos = `${x}% ${y}%`;

  if (fit === "cover" && zoom > 1) {
    return {
      objectFit: fit,
      objectPosition: pos,
      transform: `scale(${zoom})`,
      transformOrigin: pos,
    };
  }

  return {
    objectFit: fit,
    objectPosition: pos,
  };
}
