"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Mark } from "@/components/brand/Mark";
import { StageBackdrop } from "@/components/grid/StageBackdrop";
import { BezierToy } from "@/components/toys/BezierToy";
import { PhraseToy } from "@/components/toys/PhraseToy";
import { TypeToy } from "@/components/toys/TypeToy";
import { site, type Chapter } from "@/content/site";
import {
  HOME_INTRO_HREF,
  HOME_MENU_HREF,
  clearMenuReturn,
  rememberMenuReturn,
} from "@/lib/homeView";
import styles from "./ChapterShell.module.css";

export function ChapterShell({ chapter }: { chapter: Chapter }) {
  /** Scroll de la home (320vh) no aplica aquí: cada capítulo arranca arriba. */
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [chapter.slug]);

  return (
    <div
      className={`${styles.page} ${
        chapter.tone === "dark" ? styles.dark : styles.light
      }`}
    >
      <StageBackdrop />

      <div className={styles.pageForeground}>
        <nav className={styles.chrome} aria-label="Navegación del estudio">
          <Link
            href={HOME_MENU_HREF}
            className={styles.navButton}
            aria-label="Volver al menú"
            onClick={() => rememberMenuReturn()}
          >
            <Mark className={styles.navMark} animated={false} />
          </Link>
          <Link
            href={HOME_INTRO_HREF}
            className={styles.homeLink}
            onClick={() => clearMenuReturn()}
          >
            Inicio
          </Link>
        </nav>

        <main className={styles.main}>
          <p className={styles.kicker}>
            {chapter.index} / {chapter.eyebrow}
          </p>
          <h1>{chapter.title}</h1>
          <p className={styles.summary}>{chapter.summary}</p>

          {chapter.slug === "creatividad" ? <PhraseToy /> : null}
          {chapter.slug === "diseno" ? <TypeToy /> : null}
          {chapter.slug === "motion" ? <BezierToy /> : null}

          <div className={styles.sections}>
            {chapter.sections.map((section) => (
              <section key={section.title} className={styles.section}>
                <p className={styles.kicker}>{section.kicker}</p>
                <h2>{section.title}</h2>
                <p>{section.body}</p>
              </section>
            ))}
          </div>

          {chapter.slug === "contacto" ? (
            <form className={styles.form} action={`mailto:${site.email}`}>
              <label>
                Nombre
                <input name="nombre" autoComplete="name" />
              </label>
              <label>
                Correo
                <input name="correo" type="email" autoComplete="email" />
              </label>
              <label>
                Qué quieres construir
                <textarea name="mensaje" rows={5} />
              </label>
              <button type="submit">Escribir a {site.email}</button>
            </form>
          ) : null}

          <p className={styles.end}>
            <Link href={HOME_MENU_HREF}>Sigue explorando el estudio</Link>
          </p>
        </main>
      </div>
    </div>
  );
}
