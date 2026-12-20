"use client";

import { useRef, useState } from "react";
import { Maximize2, Minimize2, Move, RotateCcw, ZoomIn } from "lucide-react";
import {
  clamp,
  DEFAULT_COVER_FIT,
  DEFAULT_COVER_POSITION,
  DEFAULT_COVER_ZOOM,
  formatCoverPosition,
  getCoverImageStyle,
  normalizeCoverZoom,
  parseCoverPosition,
  type CoverFit,
} from "@/lib/cover-framing";

interface CoverFramingEditorProps {
  src: string;
  position: string;
  zoom: number;
  fit: CoverFit;
  onChange: (next: {
    coverPosition: string;
    coverZoom: number;
    coverFit: CoverFit;
  }) => void;
}

const POSITION_PRESETS: Array<{ label: string; value: string }> = [
  { label: "Alto", value: "50% 15%" },
  { label: "Centro", value: "50% 50%" },
  { label: "Basso", value: "50% 85%" },
  { label: "Sinistra", value: "15% 50%" },
  { label: "Destra", value: "85% 50%" },
];

export function CoverFramingEditor({
  src,
  position,
  zoom,
  fit,
  onChange,
}: CoverFramingEditorProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{
    pointerId: number;
    startClientX: number;
    startClientY: number;
    startPosX: number;
    startPosY: number;
  } | null>(null);
  const [dragging, setDragging] = useState(false);

  const { x, y } = parseCoverPosition(position);
  const safeZoom = normalizeCoverZoom(zoom);
  const imgStyle = getCoverImageStyle({ position, zoom: safeZoom, fit });

  const emit = (nextPos: string, nextZoom: number, nextFit: CoverFit) => {
    onChange({
      coverPosition: nextPos,
      coverZoom: normalizeCoverZoom(nextZoom),
      coverFit: nextFit,
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (fit !== "cover") return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startPosX: x,
      startPosY: y,
    };
    setDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const frame = frameRef.current;
    if (!drag || !frame || e.pointerId !== drag.pointerId) return;

    const rect = frame.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const dxPct = ((e.clientX - drag.startClientX) / rect.width) * 100;
    const dyPct = ((e.clientY - drag.startClientY) / rect.height) * 100;

    // Dragging right/down shifts object-position left/up so the image follows the cursor naturally.
    const nextX = clamp(drag.startPosX - dxPct, 0, 100);
    const nextY = clamp(drag.startPosY - dyPct, 0, 100);
    emit(formatCoverPosition(nextX, nextY), safeZoom, fit);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || e.pointerId !== drag.pointerId) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragRef.current = null;
    setDragging(false);
  };

  const handleReset = () => {
    emit(DEFAULT_COVER_POSITION, DEFAULT_COVER_ZOOM, DEFAULT_COVER_FIT);
  };

  return (
    <div className="rounded-xl border border-border-celestial bg-bg-void/60 p-4 space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Move className="w-3.5 h-3.5 text-accent-gold" />
          <span className="astral-label text-[10px] text-accent-gold">
            Inquadratura Copertina (Anteprima 16:9)
          </span>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-border-celestial bg-bg-panel px-2.5 py-1 text-[11px] font-medium text-text-mist hover:border-accent-aether hover:text-text-starlight transition-colors"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Ripristina</span>
        </button>
      </div>

      {/* Interactive 16:9 Preview */}
      <div
        ref={frameRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative aspect-[16/9] overflow-hidden rounded-lg border border-border-celestial bg-bg-nebula select-none touch-none ${
          fit === "cover"
            ? dragging
              ? "cursor-grabbing"
              : "cursor-grab"
            : "cursor-default"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt="Anteprima inquadratura copertina"
          draggable={false}
          className="h-full w-full pointer-events-none"
          style={imgStyle}
        />

        {/* Framing status badge */}
        <div className="pointer-events-none absolute top-2.5 left-2.5 rounded-md border border-border-celestial bg-bg-void/80 px-2.5 py-1 text-[10px] uppercase tracking-[0.1em] text-text-starlight backdrop-blur-sm">
          {fit === "contain"
            ? "Intera (senza tagli)"
            : `${x}% · ${y}% · ${safeZoom.toFixed(2)}×`}
        </div>

        {/* Drag hint */}
        {fit === "cover" && !dragging && (
          <div className="pointer-events-none absolute bottom-2.5 right-2.5 rounded-md border border-border-celestial bg-bg-void/75 px-2.5 py-1 text-[10px] uppercase tracking-[0.08em] text-text-mist backdrop-blur-sm">
            Trascina per spostare il fuoco
          </div>
        )}

        {/* Active focal point indicator while dragging */}
        {fit === "cover" && dragging && (
          <div
            className="pointer-events-none absolute w-4 h-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-accent-gold bg-accent-gold/35 shadow-[0_0_0_1px_rgba(0,0,0,0.5)]"
            style={{
              left: `${x}%`,
              top: `${y}%`,
            }}
          />
        )}
      </div>

      {/* Controls */}
      <div className="space-y-3">
        {/* Fit mode toggle */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="astral-label text-[10px] text-text-mist">
            Adattamento
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => emit(position, safeZoom, "cover")}
              className={`cursor-pointer inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[11px] font-medium transition-colors ${
                fit === "cover"
                  ? "border-accent-gold bg-accent-gold/14 text-accent-gold"
                  : "border-border-celestial bg-bg-panel text-text-mist hover:text-text-starlight"
              }`}
            >
              <Maximize2 className="w-3 h-3" />
              <span>Riempi (16:9)</span>
            </button>
            <button
              type="button"
              onClick={() => emit(position, safeZoom, "contain")}
              className={`cursor-pointer inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[11px] font-medium transition-colors ${
                fit === "contain"
                  ? "border-accent-gold bg-accent-gold/14 text-accent-gold"
                  : "border-border-celestial bg-bg-panel text-text-mist hover:text-text-starlight"
              }`}
            >
              <Minimize2 className="w-3 h-3" />
              <span>Intera (senza tagli)</span>
            </button>
          </div>
        </div>

        {/* Presets & Sliders when in cover mode */}
        {fit === "cover" && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="astral-label text-[10px] text-text-mist">
                Fuoco rapido
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {POSITION_PRESETS.map((preset) => {
                  const active = `${x}% ${y}%` === preset.value;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => emit(preset.value, safeZoom, fit)}
                      className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                        active
                          ? "border-accent-gold bg-accent-gold/14 text-accent-gold"
                          : "border-border-celestial bg-bg-panel text-text-mist hover:text-text-starlight"
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <label className="space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-text-mist">Orizzontale (X)</span>
                  <span className="text-text-starlight font-mono">{x}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={x}
                  onChange={(e) =>
                    emit(
                      formatCoverPosition(Number(e.target.value), y),
                      safeZoom,
                      fit
                    )
                  }
                  className="w-full accent-[#E2B354] cursor-pointer"
                />
              </label>

              <label className="space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-text-mist">Verticale (Y)</span>
                  <span className="text-text-starlight font-mono">{y}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={y}
                  onChange={(e) =>
                    emit(
                      formatCoverPosition(x, Number(e.target.value)),
                      safeZoom,
                      fit
                    )
                  }
                  className="w-full accent-[#E2B354] cursor-pointer"
                />
              </label>

              <label className="space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="inline-flex items-center gap-1 text-text-mist">
                    <ZoomIn className="w-3 h-3" />
                    <span>Zoom</span>
                  </span>
                  <span className="text-text-starlight font-mono">
                    {safeZoom.toFixed(2)}×
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={2.5}
                  step={0.05}
                  value={safeZoom}
                  onChange={(e) =>
                    emit(
                      formatCoverPosition(x, y),
                      Number(e.target.value),
                      fit
                    )
                  }
                  className="w-full accent-[#E2B354] cursor-pointer"
                />
              </label>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
