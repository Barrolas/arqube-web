"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Mark } from "@/components/brand/Mark";
import { StageBackdrop } from "@/components/grid/StageBackdrop";
import { TileVisual } from "@/components/tiles/TileVisual";
import { BezierToy } from "@/components/toys/BezierToy";
import { PhraseToy } from "@/components/toys/PhraseToy";
import { TypeToy } from "@/components/toys/TypeToy";
import { chapters, site, type Chapter } from "@/content/site";
import styles from "./ChapterShell.module.css";

export function ChapterShell({ chapter }: { chapter: Chapter }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /** Scroll de la home (320vh) no aplica aquí: cada capítulo arranca arriba. */
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    setOpen(false);
  }, [chapter.slug]);

  return (
    <div
      className={`${styles.page} ${
        chapter.tone === "dark" ? styles.dark : styles.light
      }`}
    >
      <StageBackdrop />

      <div className={styles.pageForeground}>
      <button
        type="button"
        className={styles.navButton}
        aria-expanded={open}
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        onClick={() => setOpen((value) => !value)}
      >
        <Mark className={styles.navMark} animated={false} />
      </button>

      {open ? (
        <div className={styles.overlay}>
          <div className={styles.menu}>
            {chapters.map((item) => (
              <Link
                key={item.slug}
                href={`/${item.slug}`}
                className={styles.menuTile}
                style={{ background: item.accent, color: item.onAccent }}
                onClick={() => setOpen(false)}
              >
                <span>{item.index}</span>
                <TileVisual id={item.slug} />
                <strong>{item.navLabel}</strong>
              </Link>
            ))}
          </div>
        </div>
      ) : null}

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

        <p className={styles.end}>Sigue explorando el estudio</p>
      </main>
      </div>
    </div>
  );
}
