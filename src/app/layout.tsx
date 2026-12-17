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
  metadataBase: new URL("https://syamalatunuguntla.netlify.app"),
  authors: [{ name: seo.title }],
  alternates: { canonical: "/" },
  openGraph: {
    ...seo, type: "website", url: "/", siteName: seo.title,
    images: [{ url: "/portfolio-preview.jpg", width: 1200, height: 630, alt: seo.title + " — Actor, dancer and model" }],
  },
  twitter: { ...seo, card: "summary_large_image", images: ["/portfolio-preview.jpg"] },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
