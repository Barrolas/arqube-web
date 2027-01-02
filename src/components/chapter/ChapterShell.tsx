"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, type MouseEvent } from "react";
import { Mark } from "@/components/brand/Mark";
import { StageBackdrop } from "@/components/grid/StageBackdrop";
import { RagDiagram } from "@/components/chapter/RagDiagram";
import { DemoCards } from "@/components/demos/DemoCards";
import { site, type Chapter, type ChapterDemo } from "@/content/site";
import {
  HOME_INTRO_HREF,
  HOME_MENU_HREF,
  clearMenuReturn,
  rememberMenuReturn,
} from "@/lib/homeView";
import styles from "./ChapterShell.module.css";

const PhraseToy = dynamic(() =>
  import("@/components/toys/PhraseToy").then((mod) => mod.PhraseToy),
);
const TypeToy = dynamic(() =>
  import("@/components/toys/TypeToy").then((mod) => mod.TypeToy),
);
const BezierToy = dynamic(() =>
  import("@/components/toys/BezierToy").then((mod) => mod.BezierToy),
);
const ChatSim = dynamic(() =>
  import("@/components/toys/ChatSim").then((mod) => mod.ChatSim),
);
const FormSim = dynamic(() =>
  import("@/components/toys/FormSim").then((mod) => mod.FormSim),
);
const WhatsAppSim = dynamic(() =>
  import("@/components/toys/WhatsAppSim").then((mod) => mod.WhatsAppSim),
);
const PerimeterSim = dynamic(() =>
  import("@/components/toys/PerimeterSim").then((mod) => mod.PerimeterSim),
);

function SectionDemo({ demo }: { demo: ChapterDemo }) {
  switch (demo) {
    case "whatsapp":
      return <WhatsAppSim />;
    case "form":
      return <FormSim />;
    case "chat":
      return <ChatSim />;
    case "perimeter":
      return <PerimeterSim />;
  }
}

function scrollToAnchor(id: string) {
  const target = document.getElementById(id);
  if (!target) {
    return false;
  }
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  target.focus({ preventScroll: true });
  return true;
}

/** Enlace del índice: desplaza y mueve el foco a la sección, sin recargar. */
function handleIndexClick(event: MouseEvent<HTMLAnchorElement>, id: string) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return;
  }
  if (!scrollToAnchor(id)) {
    return;
  }
  event.preventDefault();
  const base = window.location.pathname + window.location.search;
  window.history.pushState(null, "", `${base}#${id}`);
}

export function ChapterShell({ chapter }: { chapter: Chapter }) {
  /** Scroll de la home (320vh) no aplica aquí: cada capítulo arranca arriba. */
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id && document.getElementById(id)) {
      document.getElementById(id)?.scrollIntoView({ block: "start" });
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [chapter.slug]);

  const light = chapter.tone !== "dark";

  return (
    <div
      className={`${styles.page} ${
        chapter.tone === "dark" ? styles.dark : styles.light
      } ${light ? "paperSurface" : ""}`}
    >
      <StageBackdrop />

      <div className={styles.pageForeground}>
        <nav className={styles.chrome} aria-label="Navegación del estudio">
          <Link
            href={HOME_MENU_HREF}
            className={`${styles.navButton} paperSurface`}
            aria-label="Volver al menú"
            onClick={() => rememberMenuReturn()}
          >
            <Mark className={styles.navMark} animated={false} />
          </Link>
          <Link
            href={HOME_INTRO_HREF}
            className={`${styles.homeLink} paperSurface`}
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

          {chapter.slug === "creatividad" ? (
            <div className={styles.toySlot}>
              <PhraseToy />
            </div>
          ) : null}
          {chapter.slug === "marca" ? (
            <div className={styles.toySlot}>
              <TypeToy />
            </div>
          ) : null}
          {chapter.slug === "sitios" ? (
            <div className={styles.toySlot}>
              <BezierToy />
            </div>
          ) : null}

          {chapter.productIndex ? (
            <nav
              className={styles.productIndex}
              aria-labelledby="indice-productos"
            >
              <p className={styles.kicker} id="indice-productos">
                {chapter.productIndex.kicker}
              </p>
              <ol className={styles.indexList}>
                {chapter.productIndex.items.map((item, index) => (
                  <li key={item.target}>
                    <a
                      href={`#${item.target}`}
                      className={styles.indexLink}
                      onClick={(event) => handleIndexClick(event, item.target)}
                    >
                      <span className={styles.indexNumber}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <strong>{item.name}</strong>
                      <span className={styles.indexBenefit}>{item.benefit}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}

          <div className={styles.sections}>
            {chapter.sections.map((section) => (
              <section
                key={section.title}
                id={section.id}
                tabIndex={section.id ? -1 : undefined}
                className={styles.section}
              >
                <p className={styles.kicker}>{section.kicker}</p>
                <h2>{section.title}</h2>
                <p>{section.body}</p>
                {section.demo ? (
                  <div className={styles.toySlot}>
                    <SectionDemo demo={section.demo} />
                  </div>
                ) : null}
                {section.id === "soluciones" ? (
                  <div className={styles.demoSlot}>
                    <DemoCards />
                  </div>
                ) : null}
                {section.links?.length ? (
                  <p className={styles.sectionLinks}>
                    {section.links.map((link) =>
                      link.external ? (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link key={link.href} href={link.href}>
                          {link.label}
                        </Link>
                      ),
                    )}
                  </p>
                ) : null}
              </section>
            ))}
          </div>

          {chapter.architecture ? (
            <section
              id={chapter.architecture.id}
              tabIndex={-1}
              className={`${styles.section} ${styles.architecture}`}
              aria-labelledby={`${chapter.architecture.id}-titulo`}
            >
              <p className={styles.kicker}>{chapter.architecture.kicker}</p>
              <h2 id={`${chapter.architecture.id}-titulo`}>
                {chapter.architecture.title}
              </h2>
              <p>{chapter.architecture.intro}</p>
              <RagDiagram />
            </section>
          ) : null}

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
