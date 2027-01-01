
import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://koloseum.net"),
  title: "Koloseum | Lajme dhe Informacion",
  description:
    "Koloseum – Lajmet dhe zhvillimet më të fundit nga Shqipëria, Kosova dhe bota. Politikë, ekonomi, aktualitet dhe teknologji.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sq">
      <body className="bg-white text-neutral-900 antialiased">
        {/* GLOBAL NAVIGATION */}
        <Navbar />

        {/* PAGE CONTENT */}
        <main>{children}</main>

        {/* GLOBAL FOOTER */}
        <Footer />

        <Analytics />
        <SpeedInsights />
      </body>
      <GoogleAnalytics gaId="G-27HYZP15V2" />
    </html>
  );
}
