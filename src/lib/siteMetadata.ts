import type { Metadata } from "next";
import { site } from "@/content/site";

const githubPages = process.env.GITHUB_PAGES === "true";

const siteUrl = githubPages
  ? "https://barrolas.github.io/arqube-web"
  : "http://localhost:3000";

const siteDescription =
  "Estudio creativo-tecnológico para pymes. IA, automatización, sitios, marca y software, con seguridad en cada entrega.";

export const shareImage = {
  url: "/arqube-og.png",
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
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: "/",
    siteName: site.name,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImage.url],
  },
};
