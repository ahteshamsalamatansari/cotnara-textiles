import type { Metadata } from "next";
import { Bitter, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const bitter = Bitter({
  variable: "--font-bitter",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "COTNARA TEXTILES — Indian Cotton. Global Supply.",
    template: "%s | COTNARA TEXTILES",
  },
  description:
    "Indian cotton fabric manufacturing, sourcing, and export. Supplying greige and finished woven cotton fabrics to manufacturers, wholesalers, and processors in the United States, United Kingdom, and Canada.",
  keywords: [
    "Indian cotton fabric manufacturer",
    "greige cotton exporter",
    "woven cotton fabric supplier",
    "mulmul muslin voile poplin cambric",
    "B2B textile export India",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bitter.variable} ${ibmPlexSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-soft-ivory text-mulberry selection:bg-mulberry selection:text-soft-ivory">
        {children}
      </body>
    </html>
  );
}
