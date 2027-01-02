import type { Metadata } from "next";
import Link from "next/link";
import { Mark } from "@/components/brand/Mark";
import { StageBackdrop } from "@/components/grid/StageBackdrop";
import { portfolioDemos, site } from "@/content/site";
import { shareImage } from "@/lib/siteMetadata";
import { HOME_INTRO_HREF, HOME_MENU_HREF } from "@/lib/homeView";
import styles from "./demos.module.css";

export const metadata: Metadata = {
  title: "Demos",
  description:
    "Demos navegables de Arqube. Ábrelas en una pestaña nueva y sigue recorriendo el estudio.",
  alternates: { canonical: "/demos/" },
  openGraph: {
    type: "website",
    locale: "es_CL",
    siteName: site.name,
    title: `Demos — ${site.name}`,
    description:
      "Demos navegables de Arqube. Ábrelas en una pestaña nueva y sigue recorriendo el estudio.",
    url: "/demos/",
    images: [shareImage],
  },
};

export default function DemosPage() {
  return (
    <div className={`${styles.page} paperSurface`}>
      <StageBackdrop />
      <div className={styles.foreground}>
        <nav className={styles.chrome} aria-label="Navegación del estudio">
          <Link href={HOME_MENU_HREF} className={`${styles.navButton} paperSurface`} aria-label="Volver al menú">
            <Mark className={styles.navMark} animated={false} />
          </Link>
          <Link href={HOME_INTRO_HREF} className={`${styles.homeLink} paperSurface`}>
            Inicio
          </Link>
        </nav>

        <main className={styles.main}>
          <p className={styles.kicker}>Portafolio</p>
          <h1>Demos</h1>
          <p className={styles.summary}>
            Recorre piezas navegables del estudio. Cada demo se abre en una pestaña nueva.
          </p>

          <div className={styles.list}>
            {portfolioDemos.map((demo) => (
              <article key={demo.name} className={styles.card}>
                <p className={styles.kicker}>{demo.kicker}</p>
                <h2>{demo.name}</h2>
                <p>{demo.summary}</p>
                <a href={demo.href} target="_blank" rel="noopener noreferrer">
                  Abrir demo
                </a>
              </article>
            ))}
          </div>

          <p className={styles.end}>
            <Link href="/sitios/">Volver a Sitios</Link>
          </p>
        </main>
      </div>
    </div>
  );
}
