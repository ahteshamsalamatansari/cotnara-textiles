import React from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CotnaraWordmark, WovenCMonogram } from "@/components/brand/BrandMarks";
import { FabricCatalogue } from "@/components/sections/FabricCatalogue";
import { WeaveDiagrams } from "@/components/sections/WeaveDiagrams";
import { SwatchInquiryForm } from "@/components/sections/SwatchInquiryForm";
import { EXPORT_MARKETS, PROCESS_STEPS } from "@/data/fabrics";

export default function HomePage() {
  return (
    <div className="flex min-h-full flex-col bg-soft-ivory text-mulberry">
      <SiteHeader />

      <main className="flex-1">
        {/* 1. Hero Section */}
        <section className="border-b border-hairline bg-soft-ivory">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-3">
                  <span className="inline-block h-[1.5px] w-8 bg-antique-brass" />
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-mauve">
                    Indian Cotton · Global Supply
                  </p>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-[1.12] tracking-tight text-mulberry">
                  Greige and finished woven cotton fabrics built for international trade.
                </h1>

                <p className="text-base sm:text-[17px] leading-relaxed text-mulberry/85 max-w-2xl">
                  COTNARA TEXTILES manufactures, sources, and exports woven
                  Indian cotton fabrics—from loom-state greige base cloth to
                  mulmul, muslin, voile, poplin, and cambric—for manufacturers,
                  wholesalers, and converters across the United States, United
                  Kingdom, and Canada.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#fabrics"
                    className="inline-flex items-center justify-center bg-mulberry px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-soft-ivory hover:bg-mulberry-deep transition-colors"
                  >
                    Explore Fabric Range
                  </a>
                  <a
                    href="#inquiry"
                    className="inline-flex items-center justify-center border border-mulberry/35 bg-flax/55 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-mulberry hover:bg-flax transition-colors"
                  >
                    Request Swatch Cards
                  </a>
                </div>

                <dl className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-hairline">
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-mauve">
                      Fabric States
                    </dt>
                    <dd className="text-sm font-semibold text-mulberry mt-1">
                      Greige, RFD &amp; Finished
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-mauve">
                      Export Markets
                    </dt>
                    <dd className="text-sm font-semibold text-mulberry mt-1">
                      US · UK · Canada
                    </dd>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-mauve">
                      Creative Principle
                    </dt>
                    <dd className="text-sm font-semibold text-mulberry mt-1">
                      Woven Precision &amp; Consistency
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Right Panel: Technical Swatch & Weave Specimen */}
              <div className="lg:col-span-5">
                <div className="border border-mulberry/25 bg-flax weave-grid p-6 sm:p-7 space-y-6">
                  <div className="flex items-center justify-between border-b border-mulberry/20 pb-4">
                    <div className="flex items-center gap-3">
                      <WovenCMonogram
                        size={34}
                        mode="primary"
                        surfaceBg="#E9DDC8"
                      />
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-mulberry">
                          Export Swatch Sheet
                        </p>
                        <p className="text-xs text-muted-mauve">
                          Origin: India · Woven Cotton
                        </p>
                      </div>
                    </div>
                    <span className="border border-antique-brass bg-soft-ivory px-2.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-mulberry">
                      B2B Spec
                    </span>
                  </div>

                  {/* Clean warp-and-weft visual sample diagram */}
                  <div className="bg-soft-ivory border border-hairline p-4 space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-mauve">
                      <span>Warp / Weft Structure</span>
                      <span className="text-antique-brass">Plain 1/1 Reference</span>
                    </div>
                    <svg
                      viewBox="0 0 320 112"
                      className="w-full h-auto block"
                      role="img"
                      aria-label="Simplified woven cotton warp and weft cross-grid"
                    >
                      <rect width="320" height="112" fill="#F7F3E9" />
                      {/* Vertical warp lines */}
                      {[28, 60, 92, 124, 156, 188, 220, 252, 284].map((x) => (
                        <rect
                          key={`w-${x}`}
                          x={x}
                          y="10"
                          width="9"
                          height="92"
                          fill="#49303E"
                        />
                      ))}
                      {/* Horizontal weft bands */}
                      {[22, 50, 78].map((y, idx) => (
                        <rect
                          key={`f-${y}`}
                          x="14"
                          y={y}
                          width="292"
                          height="10"
                          fill={idx === 1 ? "#B18A50" : "#E9DDC8"}
                          stroke="#49303E"
                          strokeWidth="0.75"
                        />
                      ))}
                      {/* Alternating warp overpasses */}
                      {[22, 50, 78].map((y, rIdx) =>
                        [28, 60, 92, 124, 156, 188, 220, 252, 284].map(
                          (x, cIdx) =>
                            (rIdx + cIdx) % 2 === 0 ? (
                              <rect
                                key={`o-${rIdx}-${cIdx}`}
                                x={x}
                                y={y - 0.5}
                                width="9"
                                height="11"
                                fill="#49303E"
                              />
                            ) : null
                        )
                      )}
                    </svg>
                  </div>

                  {/* Specimen Roll Label Fields */}
                  <div className="bg-soft-ivory border border-hairline p-4 space-y-2.5 text-xs">
                    <div className="flex justify-between border-b border-hairline pb-2">
                      <span className="font-semibold uppercase tracking-wider text-muted-mauve">
                        Specimen Label Fields
                      </span>
                      <span className="font-semibold text-antique-brass">
                        Lot Tagged
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-y-2 gap-x-4">
                      <div>
                        <span className="block text-[10px] uppercase tracking-wider text-muted-mauve">
                          Qualities
                        </span>
                        <span className="font-medium text-mulberry">
                          Greige, Mulmul, Voile, Poplin, Cambric
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase tracking-wider text-muted-mauve">
                          Fibre
                        </span>
                        <span className="font-medium text-mulberry">
                          100% Indian Cotton
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase tracking-wider text-muted-mauve">
                          Width &amp; GSM
                        </span>
                        <span className="font-medium text-mulberry">
                          Per buyer specification
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase tracking-wider text-muted-mauve">
                          Traceability
                        </span>
                        <span className="font-medium text-mulberry">
                          Batch &amp; roll numbered
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Brand Positioning Strip */}
        <section className="bg-flax/55 border-b border-hairline">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-antique-brass">
                  01 · Woven Construction Knowledge
                </p>
                <p className="text-sm leading-relaxed text-mulberry/90">
                  Built around practical understanding of reed, pick, yarn
                  count, and loom-state behaviour for repeat commercial orders.
                </p>
              </div>
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-antique-brass">
                  02 · Greige to Finished Supply
                </p>
                <p className="text-sm leading-relaxed text-mulberry/90">
                  Supplying both unbleached base cloth for overseas processors
                  and finished scoured, RFD, bleached, or dyed cotton yardage.
                </p>
              </div>
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-antique-brass">
                  03 · Practical Export Readiness
                </p>
                <p className="text-sm leading-relaxed text-mulberry/90">
                  Clear swatch identification, roll labelling, packing lists,
                  and export documentation aligned to North American &amp; UK
                  buyers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Fabric Catalogue Section */}
        <section id="fabrics" className="border-b border-hairline bg-soft-ivory">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-10">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-antique-brass">
                Product Catalogue
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-mulberry">
                Woven Indian Cotton Range
              </h2>
              <p className="text-base leading-relaxed text-mulberry/85">
                Select a quality below to inspect its specification template,
                available finishes, and roll-labelling format.
              </p>
            </div>

            <FabricCatalogue />
          </div>
        </section>

        {/* 4. Construction & Quality Assurance Section */}
        <section
          id="construction"
          className="border-b border-hairline bg-soft-ivory"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-antique-brass">
                  Manufacturing &amp; Quality Control
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium text-mulberry">
                  Traditional weaving knowledge, verified before dispatch.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm leading-relaxed text-muted-mauve">
                  Every shipment is grounded in accurate construction tracking—from
                  yarn preparation and powerloom weaving to physical inspection
                  and roll-level batch tags.
                </p>
              </div>
            </div>

            {/* 4-Step Process Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="border border-hairline bg-flax/35 p-6 space-y-3"
                >
                  <div className="flex items-center justify-between border-b border-hairline pb-3">
                    <span className="font-display text-lg font-semibold text-mulberry">
                      {item.step}
                    </span>
                    <span className="h-2 w-2 bg-antique-brass" />
                  </div>
                  <h3 className="font-display text-lg font-medium text-mulberry leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-mulberry/85">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Interactive Weave Diagrams */}
            <WeaveDiagrams />
          </div>
        </section>

        {/* 5. Export Markets & Roll Label Specimen */}
        <section id="export" className="border-b border-hairline bg-flax/40">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-antique-brass">
                    International Trade &amp; Export
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-medium text-mulberry">
                    Built for buyers in the US, UK, and Canada.
                  </h2>
                  <p className="text-base leading-relaxed text-mulberry/85">
                    International B2B buyers rely on predictable specifications,
                    clear paperwork, and traceable rolls—not decorative claims.
                  </p>
                </div>

                <div className="divide-y divide-hairline border-y border-hairline bg-soft-ivory">
                  {EXPORT_MARKETS.map((market) => (
                    <div key={market.region} className="p-5 sm:p-6 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-xl font-medium text-mulberry">
                          {market.region}
                        </h3>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-antique-brass">
                          {market.focus}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-mulberry/85">
                        {market.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Practical Fabric Roll Label Mockup (Section 11) */}
              <div className="lg:col-span-5 space-y-4">
                <div className="border-2 border-mulberry bg-soft-ivory p-6 sm:p-7 space-y-5">
                  <div className="flex items-start justify-between border-b border-hairline pb-4">
                    <div className="w-40">
                      <CotnaraWordmark mode="primary" variant="horizontal" />
                    </div>
                    <WovenCMonogram size={30} mode="primary" simplified />
                  </div>

                  <div className="selvedge-rule opacity-70" />

                  <div className="space-y-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-mauve">
                      Standard Fabric Roll Label Layout
                    </p>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-xs border border-hairline bg-flax/35 p-4">
                      <div>
                        <span className="block text-[10px] uppercase tracking-wider text-muted-mauve">
                          Fabric Name
                        </span>
                        <span className="font-semibold text-mulberry">
                          [Quality Name]
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase tracking-wider text-muted-mauve">
                          Fibre Composition
                        </span>
                        <span className="font-semibold text-mulberry">
                          100% Cotton
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase tracking-wider text-muted-mauve">
                          Width / GSM
                        </span>
                        <span className="font-medium text-mulberry">
                          [Width] · [GSM]
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase tracking-wider text-muted-mauve">
                          Construction
                        </span>
                        <span className="font-medium text-mulberry">
                          [Count / Reed × Pick]
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase tracking-wider text-muted-mauve">
                          Finish
                        </span>
                        <span className="font-medium text-mulberry">
                          [Greige / RFD / Bleached]
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase tracking-wider text-muted-mauve">
                          Roll / Batch No.
                        </span>
                        <span className="font-medium text-mulberry">
                          [CTN-LOT-XXXX]
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-mauve pt-1">
                    <span>Origin: India</span>
                    <Link
                      href="/brand"
                      className="text-mulberry underline decoration-antique-brass underline-offset-4 hover:text-antique-brass transition-colors"
                    >
                      Inspect Full Brand System &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Swatch & Quotation Inquiry Section */}
        <section id="inquiry" className="bg-soft-ivory">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-4 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-antique-brass">
                  Sample Dispatch &amp; Inquiries
                </p>
                <h2 className="font-display text-3xl font-medium text-mulberry">
                  Request Fabric Swatches or Mill Quotes
                </h2>
                <p className="text-sm leading-relaxed text-mulberry/85">
                  Share your required cotton quality, target width, GSM, and
                  finish state. Swatch cards and specification sheets are
                  prepared for manufacturing and wholesale evaluations.
                </p>
                <div className="border-t border-hairline pt-4 space-y-2 text-xs text-muted-mauve">
                  <p className="font-semibold uppercase tracking-wider text-mulberry">
                    Included with Sample Evaluation
                  </p>
                  <ul className="space-y-1.5">
                    <li>· Labelled physical swatch card</li>
                    <li>· Construction &amp; finish reference</li>
                    <li>· Export roll packing &amp; lead-time guidance</li>
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-8">
                <SwatchInquiryForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
