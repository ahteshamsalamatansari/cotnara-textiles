"use client";

import React, { useState } from "react";
import { CotnaraWordmark } from "@/components/brand/BrandMarks";
import { FABRICS, FabricCategory, FabricSpec } from "@/data/fabrics";

type FilterValue = "all" | FabricCategory;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All Qualities" },
  { value: "greige", label: "Greige / Loom-State" },
  { value: "finished", label: "Finished / RFD" },
  { value: "custom", label: "Custom Runs" },
];

export function FabricCatalogue() {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [selectedId, setSelectedId] = useState<string>(FABRICS[0].id);

  const visibleFabrics =
    filter === "all"
      ? FABRICS
      : FABRICS.filter((item) => item.category === filter);

  const activeFabric: FabricSpec =
    visibleFabrics.find((item) => item.id === selectedId) ??
    visibleFabrics[0] ??
    FABRICS[0];

  return (
    <div className="space-y-8">
      {/* Filter Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-hairline pb-5">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter fabric catalogue">
          {FILTERS.map((tab) => {
            const isActive = filter === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setFilter(tab.value);
                  const nextList =
                    tab.value === "all"
                      ? FABRICS
                      : FABRICS.filter((f) => f.category === tab.value);
                  if (nextList.length > 0 && !nextList.some((f) => f.id === selectedId)) {
                    setSelectedId(nextList[0].id);
                  }
                }}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] border transition-colors ${
                  isActive
                    ? "bg-mulberry text-soft-ivory border-mulberry"
                    : "bg-soft-ivory text-mulberry border-hairline hover:bg-flax/60"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
        <p className="text-xs text-muted-mauve">
          Spec rows reflect standard inquiry templates; exact reed, pick, width &amp; GSM are confirmed per buyer contract.
        </p>
      </div>

      {/* Master-Detail Catalogue Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Fabric List */}
        <div className="lg:col-span-7 divide-y divide-hairline border border-hairline bg-soft-ivory">
          {visibleFabrics.map((fabric) => {
            const isSelected = fabric.id === activeFabric.id;
            return (
              <button
                key={fabric.id}
                type="button"
                onClick={() => setSelectedId(fabric.id)}
                className={`w-full text-left p-5 sm:p-6 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isSelected
                    ? "bg-flax/75 border-l-4 border-l-mulberry"
                    : "hover:bg-flax/35"
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-antique-brass">
                      {fabric.stateLabel}
                    </span>
                    <span className="text-hairline">|</span>
                    <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-muted-mauve">
                      {fabric.composition}
                    </span>
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-medium text-mulberry">
                    {fabric.name}
                  </h3>
                  <p className="text-sm text-mulberry/80 leading-relaxed">
                    {fabric.applications}
                  </p>
                </div>
                <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.12em] text-mulberry border border-mulberry/30 px-3 py-1.5 self-start sm:self-center">
                  {isSelected ? "Inspecting" : "View Spec"}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right: Roll Label & Technical Spec Sheet Card (Section 11 layout) */}
        <aside className="lg:col-span-5 border border-mulberry/25 bg-flax/55 p-6 sm:p-7 space-y-6">
          <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
            <div className="w-36">
              <CotnaraWordmark mode="primary" variant="horizontal" />
            </div>
            <span className="border border-antique-brass px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-mulberry bg-soft-ivory">
              Swatch Spec
            </span>
          </div>

          <div className="space-y-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-mauve">
              Fabric Identification
            </p>
            <h4 className="font-display text-2xl font-medium text-mulberry">
              {activeFabric.name}
            </h4>
          </div>

          <dl className="divide-y divide-hairline border-y border-hairline text-sm">
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="font-medium text-muted-mauve">Fibre Composition</dt>
              <dd className="font-semibold text-mulberry text-right">
                {activeFabric.composition}
              </dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="font-medium text-muted-mauve">Width</dt>
              <dd className="font-medium text-mulberry text-right">
                {activeFabric.widthPlaceholder}
              </dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="font-medium text-muted-mauve">GSM</dt>
              <dd className="font-medium text-mulberry text-right">
                {activeFabric.gsmPlaceholder}
              </dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="font-medium text-muted-mauve">Construction</dt>
              <dd className="font-medium text-mulberry text-right">
                {activeFabric.constructionPlaceholder}
              </dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="font-medium text-muted-mauve">Finish</dt>
              <dd className="font-medium text-mulberry text-right">
                {activeFabric.finish}
              </dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="font-medium text-muted-mauve">Batch / Roll Format</dt>
              <dd className="font-medium text-mulberry text-right">
                {activeFabric.rollFormat}
              </dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="font-medium text-muted-mauve">Country of Origin</dt>
              <dd className="font-semibold text-mulberry text-right">
                {activeFabric.origin}
              </dd>
            </div>
          </dl>

          <div className="pt-1 flex flex-col sm:flex-row gap-3">
            <a
              href={`#inquiry?fabric=${encodeURIComponent(activeFabric.name)}`}
              onClick={() => {
                const select = document.getElementById(
                  "inquiry-fabric"
                ) as HTMLSelectElement | null;
                if (select) {
                  select.value = activeFabric.name;
                  select.dispatchEvent(new Event("change", { bubbles: true }));
                }
              }}
              className="flex-1 inline-flex items-center justify-center bg-mulberry px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-soft-ivory hover:bg-mulberry-deep transition-colors"
            >
              Request Swatch Card
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
