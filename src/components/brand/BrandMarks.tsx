import React from "react";

export type BrandColorMode =
  | "primary"
  | "mulberry"
  | "brass"
  | "black"
  | "reversed";

interface PalettePair {
  primary: string;
  accent: string;
  subtext: string;
  gapCut: string;
}

function resolvePalette(
  mode: BrandColorMode,
  surfaceBg?: string
): PalettePair {
  switch (mode) {
    case "mulberry":
      return {
        primary: "#49303E",
        accent: "#49303E",
        subtext: "#49303E",
        gapCut: surfaceBg ?? "#F7F3E9",
      };
    case "brass":
      return {
        primary: "#B18A50",
        accent: "#B18A50",
        subtext: "#B18A50",
        gapCut: surfaceBg ?? "#49303E",
      };
    case "black":
      return {
        primary: "#1C181A",
        accent: "#1C181A",
        subtext: "#1C181A",
        gapCut: surfaceBg ?? "#FFFFFF",
      };
    case "reversed":
      return {
        primary: "#F7F3E9",
        accent: "#B18A50",
        subtext: "#E9DDC8",
        gapCut: surfaceBg ?? "#49303E",
      };
    case "primary":
    default:
      return {
        primary: "#49303E",
        accent: "#B18A50",
        subtext: "#75636A",
        gapCut: surfaceBg ?? "#F7F3E9",
      };
  }
}

export interface WovenCMonogramProps {
  className?: string;
  size?: number;
  mode?: BrandColorMode;
  simplified?: boolean;
  surfaceBg?: string;
  title?: string;
}

/**
 * Secondary brand mark: uppercase C built from warp-and-weft geometry
 * with an explicit over-under interlacing relationship.
 */
export function WovenCMonogram({
  className,
  size = 48,
  mode = "primary",
  simplified = false,
  surfaceBg,
  title = "COTNARA TEXTILES woven C monogram",
}: WovenCMonogramProps) {
  const palette = resolvePalette(mode, surfaceBg);

  if (simplified) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label={title}
      >
        <title>{title}</title>
        {/* Left vertical warp (passes UNDER top weft, OVER bottom weft) */}
        <rect x="11" y="23" width="10" height="31" fill={palette.primary} />
        <rect x="11" y="10" width="10" height="4" fill={palette.primary} />

        {/* Top horizontal weft (passes OVER left warp) */}
        <rect x="9" y="14" width="44" height="9" fill={palette.primary} />
        <rect x="44" y="21" width="9" height="6" fill={palette.primary} />

        {/* Bottom horizontal weft (passes UNDER left warp) */}
        <rect x="24" y="42" width="29" height="9" fill={palette.accent} />
        <rect x="44" y="37" width="9" height="6" fill={palette.accent} />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={title}
    >
      <title>{title}</title>
      {/* Primary left warp stem: under top weft, over bottom weft */}
      <rect x="11" y="8" width="7.5" height="6" fill={palette.primary} />
      <rect x="11" y="25" width="7.5" height="31" fill={palette.primary} />

      {/* Secondary inner warp strand (Antique Brass accent): over top weft, under bottom weft */}
      <rect x="22.5" y="8" width="5.5" height="33" fill={palette.accent} />
      <rect x="22.5" y="51" width="5.5" height="5" fill={palette.accent} />

      {/* Top horizontal weft bar: OVER left warp, UNDER inner brass warp */}
      <rect x="8" y="15.5" width="12.5" height="7" fill={palette.primary} />
      <rect x="30" y="15.5" width="24" height="7" fill={palette.primary} />
      {/* Top right serif spur */}
      <rect x="47" y="21" width="7" height="6" fill={palette.primary} />

      {/* Bottom horizontal weft bar: UNDER left warp, OVER inner brass warp */}
      <rect x="20.5" y="42.5" width="33.5" height="7" fill={palette.primary} />
      {/* Bottom right serif spur */}
      <rect x="47" y="37" width="7" height="6.5" fill={palette.primary} />
    </svg>
  );
}

export interface CotnaraWordmarkProps {
  className?: string;
  mode?: BrandColorMode;
  variant?: "horizontal" | "stacked" | "compact" | "wordmark-only";
  showTagline?: boolean;
  surfaceBg?: string;
  title?: string;
}

/**
 * Custom vector COTNARA wordmark with sturdy serif geometry and
 * an integrated warp-and-weft interlacing detail inside the letter N.
 */
function CotnaraLettersSvg({
  palette,
  showTextiles = true,
  showTagline = false,
}: {
  palette: PalettePair;
  showTextiles?: boolean;
  showTagline?: boolean;
}) {
  const height = showTagline ? 98 : showTextiles ? 76 : 56;
  return (
    <svg
      viewBox={`0 0 404 ${height}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto block"
      aria-hidden="true"
    >
      {/* C — sturdy open serif arch with crisp upper and lower terminal spurs */}
      <path
        d="M49 17.5V9.5C44.5 7.7 39 7 33.5 7C18.8 7 9.5 16.2 9.5 29C9.5 41.8 18.8 51 33.5 51C39.2 51 44.8 50.1 49.5 48.2V40H44.5V43.8C41.4 45.2 37.8 45.9 34 45.9C23 45.9 16.5 39 16.5 29C16.5 19 23 12.1 34 12.1C37.8 12.1 41.3 12.8 44.3 14.1V17.5H49Z"
        fill={palette.primary}
      />
      <rect x="42.5" y="9.5" width="6.5" height="8" fill={palette.primary} />
      <rect x="42.5" y="40" width="6.5" height="8.2" fill={palette.primary} />

      {/* O — balanced serif counter with thicker vertical shoulders */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M87 7C72.6 7 63 16.4 63 29C63 41.6 72.6 51 87 51C101.4 51 111 41.6 111 29C111 16.4 101.4 7 87 7ZM87 12.2C76.7 12.2 70.2 19.1 70.2 29C70.2 38.9 76.7 45.8 87 45.8C97.3 45.8 103.8 38.9 103.8 29C103.8 19.1 97.3 12.2 87 12.2Z"
        fill={palette.primary}
      />

      {/* T — bracketed top serifs, sturdy central stem, balanced base serif */}
      <path
        d="M121 8H165V18.2H160.2V13.4H146.4V45.4H153.5V50H132.5V45.4H139.6V13.4H125.8V18.2H121V8Z"
        fill={palette.primary}
      />

      {/* N — Hero interwoven letter: Mulberry vertical warps + diagonal with integrated over-under Antique Brass weft */}
      {/* Left warp stem (with top-left & bottom serifs), segmented cleanly around lower weft overpass */}
      <path
        d="M170 8H186V12.6H181.6V30.8H175.4V12.6H170V8Z"
        fill={palette.primary}
      />
      <path
        d="M175.4 39.2H181.6V45.4H186.5V50H170.5V45.4H175.4V39.2Z"
        fill={palette.primary}
      />

      {/* Right warp stem (with top & bottom-right serifs), segmented cleanly around lower weft overpass */}
      <path
        d="M206 8H222V12.6H217.6V30.8H211.4V12.6H206V8Z"
        fill={palette.primary}
      />
      <path
        d="M211.4 39.2H217.6V45.4H222V50H206.5V45.4H211.4V39.2Z"
        fill={palette.primary}
      />

      {/* N Diagonal stroke (upper section passing UNDER upper weft, lower section passing OVER lower weft) */}
      <polygon
        points="178,10.5 184,10.5 191.5,19.8 185.2,19.8"
        fill={palette.primary}
      />
      <polygon
        points="189.2,24.6 195.8,24.6 214.5,47.5 208.2,47.5"
        fill={palette.primary}
      />

      {/* Upper weft thread (Antique Brass): passes UNDER left warp, OVER diagonal, UNDER right warp */}
      <rect x="184" y="20.4" width="25" height="3.6" fill={palette.accent} />

      {/* Lower weft thread (Antique Brass): passes OVER left warp, UNDER diagonal, OVER right warp */}
      <rect x="172.5" y="33.2" width="19.5" height="3.6" fill={palette.accent} />
      <rect x="200.5" y="33.2" width="20" height="3.6" fill={palette.accent} />

      {/* A (first) — clean apex, crisp crossbar, balanced foot serifs */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M251.5 8H258.5L276.2 45.4H280.5V50H264.5V45.4H269L264.8 36.2H245.2L241 45.4H245.5V50H229.5V45.4H233.8L251.5 8ZM255 16.5L247.4 31.4H262.6L255 16.5Z"
        fill={palette.primary}
      />

      {/* R — sturdy stem, balanced upper bowl, flaring right leg */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M287 8H311.5C322.2 8 329 13.5 329 21.5C329 27.6 324.8 32 317.8 33.8L329.5 45.4H334V50H322.2L310.2 35H299.6V45.4H304.8V50H287V45.4H292.8V12.6H287V8ZM299.6 12.8V30.2H310.8C317.5 30.2 321.8 26.8 321.8 21.5C321.8 16.1 317.5 12.8 310.8 12.8H299.6Z"
        fill={palette.primary}
      />

      {/* A (second) — matches first A */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M361.5 8H368.5L386.2 45.4H390.5V50H374.5V45.4H379L374.8 36.2H355.2L351 45.4H355.5V50H339.5V45.4H343.8L361.5 8ZM365 16.5L357.4 31.4H372.6L365 16.5Z"
        fill={palette.primary}
      />

      {/* TEXTILES subtitle in widely tracked uppercase */}
      {showTextiles && (
        <text
          x="202"
          y="71"
          textAnchor="middle"
          fill={palette.primary}
          fontSize="12.5"
          fontWeight="600"
          letterSpacing="9.5"
          style={{ fontFamily: "var(--font-ibm-plex-sans), sans-serif" }}
        >
          TEXTILES
        </text>
      )}

      {/* Optional Tagline */}
      {showTagline && (
        <>
          <line
            x1="120"
            y1="80"
            x2="284"
            y2="80"
            stroke={palette.accent}
            strokeWidth="1"
          />
          <text
            x="202"
            y="94"
            textAnchor="middle"
            fill={palette.subtext}
            fontSize="9.5"
            fontWeight="500"
            letterSpacing="3.4"
            style={{ fontFamily: "var(--font-ibm-plex-sans), sans-serif" }}
          >
            INDIAN COTTON · GLOBAL SUPPLY
          </text>
        </>
      )}
    </svg>
  );
}

/**
 * Primary brand lockup component supporting all specification variations.
 */
export function CotnaraWordmark({
  className,
  mode = "primary",
  variant = "horizontal",
  showTagline = false,
  surfaceBg,
  title = "COTNARA TEXTILES",
}: CotnaraWordmarkProps) {
  const palette = resolvePalette(mode, surfaceBg);

  if (variant === "stacked") {
    return (
      <div
        className={`inline-flex flex-col items-center gap-3 ${className ?? ""}`}
        role="img"
        aria-label={title}
      >
        <WovenCMonogram size={48} mode={mode} surfaceBg={surfaceBg} />
        <div className="w-48">
          <CotnaraLettersSvg
            palette={palette}
            showTextiles={true}
            showTagline={showTagline}
          />
        </div>
      </div>
    );
  }

  if (variant === "compact") {
    return (
      <div
        className={`inline-flex items-center gap-3 ${className ?? ""}`}
        role="img"
        aria-label={title}
      >
        <WovenCMonogram size={36} mode={mode} surfaceBg={surfaceBg} />
        <div className="w-44">
          <CotnaraLettersSvg
            palette={palette}
            showTextiles={true}
            showTagline={false}
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`inline-block ${className ?? ""}`}
      role="img"
      aria-label={title}
    >
      <CotnaraLettersSvg
        palette={palette}
        showTextiles={variant !== "wordmark-only"}
        showTagline={showTagline}
      />
    </div>
  );
}
