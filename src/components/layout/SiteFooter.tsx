import React from "react";
import Link from "next/link";
import { CotnaraWordmark, WovenCMonogram } from "@/components/brand/BrandMarks";

export function SiteFooter() {
  return (
    <footer className="bg-mulberry text-soft-ivory border-t-2 border-antique-brass mt-auto">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-soft-ivory/15">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <div className="w-52">
              <CotnaraWordmark
                mode="reversed"
                variant="horizontal"
                showTagline
                surfaceBg="#49303E"
              />
            </div>
            <p className="text-sm leading-relaxed text-flax/90 max-w-sm">
              Indian cotton fabric manufacturing, sourcing, and export.
              Supplying greige and finished woven cotton fabrics to textile
              businesses across the United States, United Kingdom, and Canada.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-antique-brass">
              Directory
            </h2>
            <ul className="space-y-2.5 text-sm text-soft-ivory/85">
              <li>
                <Link href="/#fabrics" className="hover:text-flax transition-colors">
                  Woven Cotton Range
                </Link>
              </li>
              <li>
                <Link href="/#construction" className="hover:text-flax transition-colors">
                  Construction &amp; QC
                </Link>
              </li>
              <li>
                <Link href="/#export" className="hover:text-flax transition-colors">
                  Export Documentation
                </Link>
              </li>
              <li>
                <Link href="/#inquiry" className="hover:text-flax transition-colors">
                  Request Sample Swatches
                </Link>
              </li>
              <li>
                <Link href="/brand" className="hover:text-flax transition-colors">
                  Brand Identity System
                </Link>
              </li>
            </ul>
          </div>

          {/* Markets & Trade Column */}
          <div className="md:col-span-4 space-y-3">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-antique-brass">
              International B2B Supply
            </h2>
            <dl className="space-y-2 text-sm text-soft-ivory/85">
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-flax/70">
                  Primary Markets
                </dt>
                <dd>United States · United Kingdom · Canada</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-flax/70">
                  Core Qualities
                </dt>
                <dd>Greige Cotton · Mulmul · Muslin · Voile · Poplin · Cambric</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-flax/70">
                  Origin
                </dt>
                <dd>India — Mill &amp; Export Sourcing</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-flax/75">
          <div className="flex items-center gap-3">
            <WovenCMonogram
              size={22}
              mode="reversed"
              simplified
              surfaceBg="#49303E"
            />
            <span>COTNARA TEXTILES · Traditional weaving knowledge, considered contemporary design.</span>
          </div>
          <span>&copy; 2026 COTNARA TEXTILES</span>
        </div>
      </div>
    </footer>
  );
}
