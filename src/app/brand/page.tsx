import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CotnaraWordmark, WovenCMonogram } from "@/components/brand/BrandMarks";

export const metadata: Metadata = {
  title: "Brand Identity System",
  description:
    "COTNARA TEXTILES brand identity specification: Mulberry & Antique Brass colour tokens, Bitter & IBM Plex Sans typography, interwoven wordmark, and woven C monogram.",
};

const COLOUR_TOKENS = [
  {
    name: "Mulberry",
    hex: "#49303E",
    role: "Main logo, headings, primary brand colour",
    lightText: true,
  },
  {
    name: "Antique Brass",
    hex: "#B18A50",
    role: "Woven accents, fine rules and highlights",
    lightText: true,
  },
  {
    name: "Flax",
    hex: "#E9DDC8",
    role: "Secondary backgrounds and packaging",
    lightText: false,
  },
  {
    name: "Soft Ivory",
    hex: "#F7F3E9",
    role: "Main light background",
    lightText: false,
  },
  {
    name: "Muted Mauve",
    hex: "#75636A",
    role: "Secondary text and restrained details",
    lightText: true,
  },
];

const FAVICON_SIZES = [
  { px: 16, label: "16 × 16 px", note: "Browser tab favicon" },
  { px: 32, label: "32 × 32 px", note: "Retina / taskbar icon" },
  { px: 48, label: "48 × 48 px", note: "Desktop shortcut icon" },
  { px: 96, label: "180 × 180 px (50% preview)", note: "Apple touch icon" },
];

export default function BrandSystemPage() {
  return (
    <div className="flex min-h-full flex-col bg-soft-ivory text-mulberry">
      <SiteHeader />

      <main className="flex-1">
        {/* Header Banner */}
        <section className="border-b border-hairline bg-flax/45">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-antique-brass">
                design.md · Version 1.1 Implementation
              </p>
              <Link
                href="/"
                className="text-xs font-semibold uppercase tracking-[0.12em] text-mulberry underline decoration-antique-brass underline-offset-4"
              >
                &larr; Back to Main Website
              </Link>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-mulberry">
              COTNARA TEXTILES Brand Identity System
            </h1>
            <p className="text-base leading-relaxed text-mulberry/85 max-w-3xl">
              Live digital reference of the approved creative direction:
              custom interwoven <strong>COTNARA</strong> vector wordmark,
              woven <strong>C</strong> monogram, Mulberry &amp; Antique Brass
              palette, and Bitter + IBM Plex Sans type hierarchy.
            </p>
          </div>
        </section>

        {/* Logo Lockups */}
        <section className="border-b border-hairline">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 space-y-8">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-antique-brass">
                Section 03 · Logo System
              </p>
              <h2 className="font-display text-3xl font-medium text-mulberry">
                Wordmark &amp; Monogram Lockups
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Primary Horizontal */}
              <div className="border border-hairline bg-soft-ivory p-8 space-y-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-mauve">
                  01 · Primary Horizontal Wordmark (Soft Ivory)
                </p>
                <div className="py-4 w-72 max-w-full">
                  <CotnaraWordmark mode="primary" variant="horizontal" />
                </div>
              </div>

              {/* Primary with Tagline */}
              <div className="border border-hairline bg-flax/55 p-8 space-y-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-mauve">
                  02 · Primary Wordmark with Tagline (Flax)
                </p>
                <div className="py-2 w-72 max-w-full">
                  <CotnaraWordmark
                    mode="primary"
                    variant="horizontal"
                    showTagline
                    surfaceBg="#E9DDC8"
                  />
                </div>
              </div>

              {/* Stacked Lockup */}
              <div className="border border-hairline bg-soft-ivory p-8 space-y-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-mauve">
                  03 · Stacked Logo (Portrait / Packaging)
                </p>
                <div className="py-2">
                  <CotnaraWordmark mode="primary" variant="stacked" showTagline />
                </div>
              </div>

              {/* Reversed on Mulberry */}
              <div className="border border-mulberry bg-mulberry p-8 space-y-4 text-soft-ivory">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-flax/75">
                  04 · Reversed Lockup (Mulberry Surface)
                </p>
                <div className="py-4 w-72 max-w-full">
                  <CotnaraWordmark
                    mode="reversed"
                    variant="horizontal"
                    showTagline
                    surfaceBg="#49303E"
                  />
                </div>
              </div>

              {/* Compact Lockup */}
              <div className="border border-hairline bg-soft-ivory p-8 space-y-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-mauve">
                  05 · Compact Monogram + Wordmark
                </p>
                <div className="py-4">
                  <CotnaraWordmark mode="primary" variant="compact" />
                </div>
              </div>

              {/* Monochrome 1-Colour */}
              <div className="border border-hairline bg-white p-8 space-y-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-mauve">
                  06 · One-Colour Black (Low-Cost Export Print)
                </p>
                <div className="py-4 w-72 max-w-full">
                  <CotnaraWordmark
                    mode="black"
                    variant="horizontal"
                    surfaceBg="#FFFFFF"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Secondary Monogram & Favicons */}
        <section className="border-b border-hairline bg-flax/35">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 space-y-8">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-antique-brass">
                Section 03.2 &amp; 07 · Secondary Symbol &amp; Favicons
              </p>
              <h2 className="font-display text-3xl font-medium text-mulberry">
                Woven C Monogram &amp; Optical Small Sizes
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
              <div className="border border-hairline bg-soft-ivory p-5 flex flex-col items-center gap-3">
                <WovenCMonogram size={56} mode="primary" />
                <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-mauve">
                  Full Colour
                </span>
              </div>
              <div className="border border-hairline bg-soft-ivory p-5 flex flex-col items-center gap-3">
                <WovenCMonogram size={56} mode="mulberry" />
                <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-mauve">
                  Mulberry Only
                </span>
              </div>
              <div className="border border-mulberry bg-mulberry p-5 flex flex-col items-center gap-3">
                <WovenCMonogram
                  size={56}
                  mode="brass"
                  surfaceBg="#49303E"
                />
                <span className="text-[11px] font-semibold uppercase tracking-wider text-flax">
                  Antique Brass
                </span>
              </div>
              <div className="border border-hairline bg-white p-5 flex flex-col items-center gap-3">
                <WovenCMonogram
                  size={56}
                  mode="black"
                  surfaceBg="#FFFFFF"
                />
                <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-mauve">
                  Black
                </span>
              </div>
              <div className="border border-mulberry bg-mulberry p-5 flex flex-col items-center gap-3">
                <WovenCMonogram
                  size={56}
                  mode="reversed"
                  surfaceBg="#49303E"
                />
                <span className="text-[11px] font-semibold uppercase tracking-wider text-flax">
                  Reversed Ivory
                </span>
              </div>
            </div>

            <div className="border border-hairline bg-soft-ivory p-6 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-mauve">
                Simplified Optical Favicon Previews (Mulberry on Soft Ivory &amp; Reversed)
              </p>
              <div className="flex flex-wrap items-end gap-8">
                {FAVICON_SIZES.map((item) => (
                  <div key={item.label} className="space-y-2">
                    <div className="flex items-center gap-3">
                      <div className="inline-flex items-center justify-center border border-hairline bg-soft-ivory p-2">
                        <WovenCMonogram size={item.px} mode="primary" simplified />
                      </div>
                      <div className="inline-flex items-center justify-center border border-mulberry bg-mulberry p-2">
                        <WovenCMonogram
                          size={item.px}
                          mode="reversed"
                          simplified
                          surfaceBg="#49303E"
                        />
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-mulberry">
                        {item.label}
                      </p>
                      <p className="text-[11px] text-muted-mauve">{item.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Colour Tokens */}
        <section className="border-b border-hairline">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 space-y-8">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-antique-brass">
                Section 04 · Colour System
              </p>
              <h2 className="font-display text-3xl font-medium text-mulberry">
                Mulberry &amp; Antique Brass Palette
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {COLOUR_TOKENS.map((swatch) => (
                <div
                  key={swatch.hex}
                  className="border border-hairline bg-soft-ivory flex flex-col"
                >
                  <div
                    className="h-28 p-4 flex items-end justify-between border-b border-hairline"
                    style={{ backgroundColor: swatch.hex }}
                  >
                    <span
                      className={`text-xs font-semibold uppercase tracking-wider ${
                        swatch.lightText ? "text-soft-ivory" : "text-mulberry"
                      }`}
                    >
                      {swatch.hex}
                    </span>
                  </div>
                  <div className="p-4 space-y-1">
                    <h3 className="font-display text-base font-semibold text-mulberry">
                      {swatch.name}
                    </h3>
                    <p className="text-xs leading-relaxed text-muted-mauve">
                      {swatch.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Typography Specimens */}
        <section>
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 space-y-8">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-antique-brass">
                Section 05 · Typography
              </p>
              <h2 className="font-display text-3xl font-medium text-mulberry">
                Bitter &amp; IBM Plex Sans Type Scale
              </h2>
            </div>

            <div className="divide-y divide-hairline border border-hairline bg-soft-ivory">
              <div className="p-6 flex flex-col md:flex-row md:items-baseline justify-between gap-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-mauve w-48 shrink-0">
                  Main Display · Bitter 600
                </span>
                <p className="font-display text-[40px] sm:text-[46px] font-semibold leading-tight text-mulberry flex-1">
                  Indian Cotton. Global Supply.
                </p>
              </div>
              <div className="p-6 flex flex-col md:flex-row md:items-baseline justify-between gap-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-mauve w-48 shrink-0">
                  Section Heading · Bitter 500
                </span>
                <p className="font-display text-[30px] font-medium leading-snug text-mulberry flex-1">
                  Greige &amp; Finished Woven Cotton Constructions
                </p>
              </div>
              <div className="p-6 flex flex-col md:flex-row md:items-baseline justify-between gap-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-mauve w-48 shrink-0">
                  Subheading · IBM Plex Sans 600
                </span>
                <p className="text-[20px] font-semibold text-mulberry flex-1">
                  International B2B Supply for United States, United Kingdom &amp; Canada
                </p>
              </div>
              <div className="p-6 flex flex-col md:flex-row md:items-baseline justify-between gap-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-mauve w-48 shrink-0">
                  Body Copy · IBM Plex Sans 400
                </span>
                <p className="text-[16px] leading-relaxed text-mulberry/90 flex-1">
                  Traditional weaving knowledge, expressed through considered
                  contemporary design. Practical fabric specifications, reliable
                  batch numbering, and consistent woven cotton rolls.
                </p>
              </div>
              <div className="p-6 flex flex-col md:flex-row md:items-baseline justify-between gap-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-mauve w-48 shrink-0">
                  Small Labels · IBM Plex Sans 600
                </span>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-antique-brass flex-1">
                  100% COMBED COTTON · ORIGIN: INDIA · LOT-TAGGED EXPORT ROLLS
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
