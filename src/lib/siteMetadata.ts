import type { Metadata } from "next";
import { site } from "@/content/site";

const githubPages = process.env.GITHUB_PAGES === "true";

const siteUrl = githubPages
  ? "https://barrolas.github.io/arqube-web"
  : "http://localhost:3000";

const siteDescription =
  "Estudio de soluciones creativas, digitales y de software. Marca, diseño, sitios y producto en un mismo sistema.";

const shareImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: `${site.name} — ${site.tagline}`,
  type: "image/png",
} as const;

export const rootMetadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s — ${site.name}`,
  },
  description: siteDescription,
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: "es_CL",
    siteName: site.name,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImage.url],
  },
};
