"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CotnaraWordmark, WovenCMonogram } from "@/components/brand/BrandMarks";

const NAV_LINKS = [
  { href: "/#fabrics", label: "Fabrics" },
  { href: "/#construction", label: "Construction & QC" },
  { href: "/#export", label: "Export & Markets" },
  { href: "/brand", label: "Brand System" },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-soft-ivory/95 backdrop-blur-sm border-b border-hairline">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Desktop: Primary horizontal logo | Compact mobile: Woven C + wordmark */}
          <Link
            href="/"
            className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-mulberry rounded-sm"
            aria-label="COTNARA TEXTILES Home"
          >
            <span className="hidden sm:block w-48">
              <CotnaraWordmark mode="primary" variant="horizontal" />
            </span>
            <span className="flex sm:hidden items-center gap-2.5">
              <WovenCMonogram size={32} mode="primary" simplified />
              <span className="font-display text-lg font-semibold tracking-wide text-mulberry">
                COTNARA
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-mulberry/85 hover:text-mulberry transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-antique-brass hover:after:w-full after:transition-all"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/#inquiry"
              className="inline-flex items-center justify-center bg-mulberry px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-soft-ivory hover:bg-mulberry-deep transition-colors"
            >
              Request Swatches
            </Link>
          </nav>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="md:hidden inline-flex items-center gap-2 border border-hairline bg-flax/50 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-mulberry"
          >
            <span>{mobileOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      {/* Subtle Antique Brass selvedge hairline */}
      <div className="h-[1px] w-full bg-antique-brass/30" />

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-b border-hairline bg-soft-ivory px-4 py-5">
          <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-hairline/60 pb-2.5 text-sm font-medium text-mulberry"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/#inquiry"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center bg-mulberry px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-soft-ivory"
            >
              Request Swatches
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
