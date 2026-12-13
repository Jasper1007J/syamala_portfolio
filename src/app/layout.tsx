import type { Metadata } from "next";
import "@fontsource/bebas-neue/latin-400.css";
import "@fontsource/manrope/latin-500.css";
import "@fontsource/manrope/latin-800.css";
import "./globals.css";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "./editorial.css";
import { seo } from "../data/portfolio";
export const metadata: Metadata = {
  ...seo,
  openGraph: { ...seo, type: "website" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
