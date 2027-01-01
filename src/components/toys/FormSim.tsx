"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./FormSim.module.css";

type CatalogScene = {
  name: string;
  sku: string;
  category: string;
  prompt: string;
  title: string;
  description: string;
};

const SCENES: CatalogScene[] = [
  {
    name: "Lámpara de escritorio Luma",
    sku: "A-204",
    category: "Iluminación",
    prompt: "Descripción corta y cercana, para el catálogo.",
    title: "Lámpara Luma para escritorio, luz cálida regulable",
    description:
      "Brazo articulado y tres intensidades. Ocupa poco en la mesa, ilumina el área de lectura y se apaga con un toque.",
  },
  {
    name: "Café de especialidad 250 g",
    sku: "C-118",
    category: "Almacén",
    prompt: "Texto de ficha: destaca sabor y cómo prepararlo.",
    title: "Café de especialidad tostado, bolsa de 250 g",
    description:
      "Tueste medio, notas a cacao y nuez. Ideal para filtro o prensa. Ficha lista para publicar en la tienda.",
  },
  {
    name: "Mantención de equipos",
    sku: "S-07",
    category: "Servicios",
    prompt: "Descripción de servicio, clara y directa.",
    title: "Mantención preventiva de equipos en terreno",
    description:
      "Visita programada, revisión de puntos críticos y reporte simple para el equipo. Pensado para pymes que necesitan continuidad.",
  },
];

type CursorState = {
  x: number;
  y: number;
  visible: boolean;
  clicking: boolean;
};

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return reduced;
}

function afterPaint() {
  return new Promise<void>((resolve) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => resolve());
    });
  });
}

export function FormSim() {
  const reduced = usePrefersReducedMotion();
  const windowRef = useRef<HTMLDivElement>(null);
  const promptRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLSpanElement>(null);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [showBase, setShowBase] = useState(false);
  const [typedPrompt, setTypedPrompt] = useState("");
  const [typedTitle, setTypedTitle] = useState("");
  const [typedDescription, setTypedDescription] = useState("");
  const [status, setStatus] = useState<"idle" | "generating" | "ready">(
    "idle",
  );
  const [focus, setFocus] = useState<"prompt" | "button" | null>(null);
  const [buttonDown, setButtonDown] = useState(false);
  const [cursor, setCursor] = useState<CursorState>({
    x: 24,
    y: 24,
    visible: false,
    clicking: false,
  });

  useEffect(() => {
    if (reduced) {
      return;
    }

    let cancelled = false;
    let timer = 0;
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timer = window.setTimeout(resolve, ms);
      });

    const typeInto = async (
      full: string,
      setter: (value: string) => void,
      step = 2,
      delay = 18,
    ) => {
      for (let index = step; index <= full.length; index += step) {
        if (cancelled) return;
        setter(full.slice(0, index));
        await wait(delay);
      }
      if (!cancelled) {
        setter(full);
      }
    };

    const moveCursor = async (
      target: HTMLElement | null,
      offsetX: number,
      offsetY: number,
    ) => {
      const host = windowRef.current;
      if (!host || !target) return;
      const hostBox = host.getBoundingClientRect();
      const box = target.getBoundingClientRect();
      setCursor({
        x: box.left - hostBox.left + offsetX,
        y: box.top - hostBox.top + offsetY,
        visible: true,
        clicking: false,
      });
      await wait(480);
    };

    const clickCursor = async () => {
      setCursor((current) => ({ ...current, clicking: true }));
      await wait(160);
      if (cancelled) return;
      setCursor((current) => ({ ...current, clicking: false }));
    };

    const run = async () => {
      while (!cancelled) {
        for (let scene = 0; scene < SCENES.length; scene += 1) {
          if (cancelled) return;
          const current = SCENES[scene];
          setSceneIndex(scene);
          setShowBase(false);
          setTypedPrompt("");
          setTypedTitle("");
          setTypedDescription("");
          setStatus("idle");
          setFocus(null);
          setButtonDown(false);
          setCursor((value) => ({ ...value, visible: false, clicking: false }));
          await wait(280);
          if (cancelled) return;
          setShowBase(true);
          await afterPaint();
          if (cancelled) return;
          await moveCursor(promptRef.current, 18, 22);
          if (cancelled) return;
          await clickCursor();
          if (cancelled) return;
          setFocus("prompt");
          await wait(120);
          await typeInto(current.prompt, setTypedPrompt, 2, 20);
          if (cancelled) return;
          setFocus(null);
          await wait(220);
          await moveCursor(buttonRef.current, 28, 16);
          if (cancelled) return;
          setFocus("button");
          await clickCursor();
          if (cancelled) return;
          setButtonDown(true);
          await wait(180);
          if (cancelled) return;
          setButtonDown(false);
          setFocus(null);
          setStatus("generating");
          await wait(640);
          if (cancelled) return;
          await typeInto(current.title, setTypedTitle);
          if (cancelled) return;
          await wait(140);
          await typeInto(current.description, setTypedDescription);
          if (cancelled) return;
          setStatus("ready");
          await wait(1600);
        }
      }
    };

    void run();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [reduced]);

  const scene = SCENES[reduced ? 0 : sceneIndex];
  const baseVisible = reduced || showBase;
  const promptText = reduced ? scene.prompt : typedPrompt;
  const titleText = reduced ? scene.title : typedTitle;
  const descriptionText = reduced ? scene.description : typedDescription;
  const currentStatus = reduced ? "ready" : status;
  const typingPrompt = !reduced && focus === "prompt" && typedPrompt !== scene.prompt;
  const generatingTitle =
    !reduced && currentStatus === "generating" && typedTitle !== scene.title;
  const generatingDescription =
    !reduced &&
    typedTitle === scene.title &&
    typedDescription !== scene.description &&
    currentStatus !== "idle";

  return (
    <figure className={styles.sim}>
      <figcaption className={styles.caption}>
        Simulación · cursor ficticio · no genera contenido real
      </figcaption>
      <div className={styles.window} aria-hidden="true" ref={windowRef}>
        <div className={styles.chrome}>
          <span>Ficha de catálogo</span>
          <span>Demo</span>
        </div>
        <div className={styles.form}>
          <div className={styles.row}>
            <label className={styles.field}>
              <span>Nombre</span>
              <em>{baseVisible ? scene.name : " "}</em>
            </label>
            <label className={`${styles.field} ${styles.sku}`}>
              <span>SKU</span>
              <em>{baseVisible ? scene.sku : " "}</em>
            </label>
          </div>
          <label className={styles.field}>
            <span>Categoría</span>
            <em>{baseVisible ? scene.category : " "}</em>
          </label>
          <label
            className={`${styles.field} ${styles.prompt} ${
              focus === "prompt" ? styles.focus : ""
            }`}
          >
            <span>Prompt</span>
            <em ref={promptRef}>
              {promptText || (baseVisible ? " " : " ")}
              {typingPrompt ? <i className={styles.caret} /> : null}
            </em>
          </label>
          <div className={styles.actions}>
            <span
              ref={buttonRef}
              className={`${styles.magic} ${
                focus === "button" ? styles.hot : ""
              } ${buttonDown ? styles.down : ""} ${
                currentStatus === "generating" ? styles.busyBtn : ""
              }`}
            >
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M8 1.2 9.1 5l3.9.2-3 2.4 1 3.8L8 9.4 4.9 11.4l1-3.8-3-2.4 3.9-.2L8 1.2Z" />
                <path d="M13.2 1.6 13.7 3l1.4.1-1.1.9.4 1.4-1.2-.8-1.2.8.4-1.4-1.1-.9 1.4-.1.5-1.4Z" />
              </svg>
              {currentStatus === "generating" ? "Generando…" : "Generar con IA"}
            </span>
            <p
              className={`${styles.status} ${
                currentStatus === "generating" ? styles.busy : ""
              } ${currentStatus === "ready" ? styles.ready : ""}`}
            >
              {currentStatus === "generating"
                ? "Usando la ficha y el prompt"
                : currentStatus === "ready"
                  ? "Borrador listo · revisar antes de publicar"
                  : "Completa el prompt y genera"}
            </p>
          </div>
          <label className={`${styles.field} ${styles.generated}`}>
            <span>Título de ficha</span>
            <em>
              {titleText}
              {generatingTitle ? <i className={styles.caret} /> : null}
            </em>
          </label>
          <label className={`${styles.field} ${styles.generated} ${styles.area}`}>
            <span>Descripción</span>
            <em>
              {descriptionText}
              {generatingDescription ? <i className={styles.caret} /> : null}
            </em>
          </label>
        </div>
        {cursor.visible && !reduced ? (
          <span
            className={`${styles.cursor} ${cursor.clicking ? styles.click : ""}`}
            style={{ transform: `translate(${cursor.x}px, ${cursor.y}px)` }}
          >
            <svg viewBox="0 0 24 24">
              <path d="M4.2 2.8 19.4 11l-7.1 1.7L9.4 21.2 4.2 2.8Z" />
            </svg>
          </span>
        ) : null}
      </div>
    </figure>
  );
}
