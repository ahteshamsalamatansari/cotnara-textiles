"use client";

import React, { useState } from "react";

interface WeaveOption {
  id: "plain" | "open-muslin" | "dense-poplin";
  name: string;
  notation: string;
  description: string;
  useCase: string;
  warpSpacing: number;
  weftSpacing: number;
  threadThickness: number;
}

const WEAVE_OPTIONS: WeaveOption[] = [
  {
    id: "plain",
    name: "Balanced Plain Weave",
    notation: "1/1 Interlacing",
    description:
      "Each weft yarn passes alternately over one warp yarn and under the next, creating a stable, reversible structure with reliable seam strength.",
    useCase: "Greige sheeting, cambric bases, and converter yardage.",
    warpSpacing: 36,
    weftSpacing: 36,
    threadThickness: 12,
  },
  {
    id: "open-muslin",
    name: "Open Fine-Count Plain",
    notation: "Airy Low-Density Grid",
    description:
      "Finer yarn counts with wider reed and pick spacing yield high breathability, soft drape, and translucent lightness without sacrificing plain-weave stability.",
    useCase: "Mulmul, muslin, and high-twist cotton voile.",
    warpSpacing: 46,
    weftSpacing: 46,
    threadThickness: 8,
  },
  {
    id: "dense-poplin",
    name: "High-Density Cross-Rib",
    notation: "Warp-Heavy Plain",
    description:
      "Closer warp ends paired with slightly heavier weft picks produce a smooth surface hand and subtle horizontal rib characteristic of woven poplin.",
    useCase: "Shirting poplin, uniform cloth, and calendered cambric.",
    warpSpacing: 26,
    weftSpacing: 40,
    threadThickness: 11,
  },
];

function WeaveMatrixSvg({ option }: { option: WeaveOption }) {
  const cols = Math.floor(240 / option.warpSpacing);
  const rows = Math.floor(200 / option.weftSpacing);
  const startX = 28;
  const startY = 24;
  const width = (cols - 1) * option.warpSpacing + option.threadThickness;
  const height = (rows - 1) * option.weftSpacing + option.threadThickness;

  return (
    <svg
      viewBox="0 0 296 248"
      className="w-full h-auto block bg-soft-ivory border border-hairline"
      role="img"
      aria-label={`${option.name} warp and weft interlacing diagram`}
    >
      <title>{`${option.name} (${option.notation})`}</title>
      {/* Subtle structural coordinate border */}
      <rect
        x="10"
        y="10"
        width="276"
        height="228"
        fill="none"
        stroke="#E9DDC8"
        strokeWidth="1"
      />

      {/* Base warp threads (Mulberry) */}
      {Array.from({ length: cols }).map((_, c) => {
        const x = startX + c * option.warpSpacing;
        return (
          <rect
            key={`warp-${c}`}
            x={x}
            y={startY - 10}
            width={option.threadThickness}
            height={height + 20}
            fill="#49303E"
          />
        );
      })}

      {/* Weft threads (Flax) with Antique Brass highlight pick */}
      {Array.from({ length: rows }).map((_, r) => {
        const y = startY + r * option.weftSpacing;
        const isAccentWeft = r === 1;
        return (
          <rect
            key={`weft-${r}`}
            x={startX - 10}
            y={y}
            width={width + 20}
            height={option.threadThickness}
            fill={isAccentWeft ? "#B18A50" : "#E9DDC8"}
            stroke="#49303E"
            strokeWidth="0.75"
          />
        );
      })}

      {/* Over-under warp caps: where (r + c) % 2 === 0, warp passes OVER weft */}
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((__, c) => {
          if ((r + c) % 2 !== 0) return null;
          const x = startX + c * option.warpSpacing;
          const y = startY + r * option.weftSpacing;
          return (
            <rect
              key={`over-${r}-${c}`}
              x={x}
              y={y - 1}
              width={option.threadThickness}
              height={option.threadThickness + 2}
              fill="#49303E"
            />
          );
        })
      )}
    </svg>
  );
}

export function WeaveDiagrams() {
  const [selectedId, setSelectedId] = useState<WeaveOption["id"]>("plain");
  const activeOption =
    WEAVE_OPTIONS.find((item) => item.id === selectedId) ?? WEAVE_OPTIONS[0];

  return (
    <div className="border border-hairline bg-flax/45 p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-hairline">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-antique-brass">
            Woven Structure Reference
          </p>
          <h3 className="font-display text-xl sm:text-2xl font-medium text-mulberry mt-1">
            Warp &amp; Weft Interlacing Diagrams
          </h3>
        </div>
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Weave types">
          {WEAVE_OPTIONS.map((option) => {
            const active = option.id === activeOption.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(option.id)}
                className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider border transition-colors ${
                  active
                    ? "bg-mulberry text-soft-ivory border-mulberry"
                    : "bg-soft-ivory text-mulberry border-hairline hover:border-mulberry/40"
                }`}
              >
                {option.name.split(" ")[0]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-6 items-center">
        <div className="md:col-span-6">
          <WeaveMatrixSvg option={activeOption} />
        </div>
        <div className="md:col-span-6 space-y-4">
          <div className="inline-block border border-antique-brass/60 bg-soft-ivory px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-mulberry">
            {activeOption.notation}
          </div>
          <h4 className="font-display text-xl font-medium text-mulberry">
            {activeOption.name}
          </h4>
          <p className="text-sm leading-relaxed text-mulberry/85">
            {activeOption.description}
          </p>
          <div className="border-t border-hairline pt-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-mauve">
              Typical Cotton Qualities
            </p>
            <p className="text-sm font-medium text-mulberry mt-1">
              {activeOption.useCase}
            </p>
          </div>
          <div className="flex items-center gap-4 pt-1 text-xs text-muted-mauve">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 bg-mulberry" />
              Warp thread
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 bg-flax border border-mulberry/50" />
              Weft thread
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 bg-antique-brass" />
              Reference pick
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
