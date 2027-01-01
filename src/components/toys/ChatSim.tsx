"use client";

import { useEffect, useState } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Mark } from "@/components/brand/Mark";
import styles from "./ChatSim.module.css";

type ChatScene = {
  user: string;
  bot: string;
  source: string;
};

const SCENES: ChatScene[] = [
  {
    user: "¿Cuántas unidades quedan del SKU A-204?",
    bot: "Quedan 18 unidades en bodega norte, según el corte de inventario de hoy.",
    source: "Inventario",
  },
  {
    user: "¿Qué pedidos van atrasados esta semana?",
    bot: "Hay 3 pedidos vencidos: 1042, 1058 y 1061. El más antiguo es del martes.",
    source: "Operaciones",
  },
  {
    user: "¿Cuál fue el ticket promedio de marzo?",
    bot: "El ticket promedio de marzo fue $42.800, un 6% sobre febrero.",
    source: "Capa semántica · Ventas",
  },
];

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

export function ChatSim() {
  const reduced = usePrefersReducedMotion();
  const [sceneIndex, setSceneIndex] = useState(0);
  const [userText, setUserText] = useState("");
  const [botText, setBotText] = useState("");
  const [showUser, setShowUser] = useState(false);
  const [showBot, setShowBot] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [showSource, setShowSource] = useState(false);
  const [leaving, setLeaving] = useState(false);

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
      delay: number,
    ) => {
      for (let index = 1; index <= full.length; index += 1) {
        if (cancelled) return;
        setter(full.slice(0, index));
        await wait(delay);
      }
    };

    const run = async () => {
      while (!cancelled) {
        for (let scene = 0; scene < SCENES.length; scene += 1) {
          if (cancelled) return;
          const current = SCENES[scene];
          setSceneIndex(scene);
          setLeaving(false);
          setShowUser(false);
          setShowBot(false);
          setWaiting(false);
          setShowSource(false);
          setUserText("");
          setBotText("");
          await wait(280);
          if (cancelled) return;
          setShowUser(true);
          await wait(160);
          await typeInto(current.user, setUserText, 28);
          if (cancelled) return;
          await wait(420);
          setShowBot(true);
          setWaiting(true);
          await wait(780);
          if (cancelled) return;
          setWaiting(false);
          await typeInto(current.bot, setBotText, 18);
          if (cancelled) return;
          setShowSource(true);
          await wait(1800);
          if (cancelled) return;
          setLeaving(true);
          await wait(320);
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
  const visibleUser = reduced ? scene.user : userText;
  const visibleBot = reduced ? scene.bot : botText;
  const userVisible = reduced || showUser;
  const botVisible = reduced || showBot;
  const typingUser = !reduced && showUser && userText !== scene.user;
  const streamingBot =
    !reduced && showBot && !waiting && botText !== scene.bot;
  const sourceVisible = reduced || showSource;

  return (
    <figure className={styles.sim}>
      <figcaption className={styles.caption}>
        Simulación · datos ficticios · no recibe consultas
      </figcaption>
      <div className={styles.window} aria-hidden="true">
        <div className={styles.chrome}>
          <span className={styles.brand}>
            <Mark className={styles.chromeMark} animated={!reduced} />
            Asistente Arqube
          </span>
          <span>Demo</span>
        </div>
        <div className={`${styles.thread} ${leaving ? styles.leaving : ""}`}>
          {userVisible ? (
            <div className={`${styles.row} ${styles.userRow}`}>
              <p className={`${styles.bubble} ${styles.user}`}>
                {visibleUser}
                {typingUser ? <i className={styles.caret} /> : null}
              </p>
              <span className={`${styles.avatar} ${styles.userAvatar}`}>
                <i className="bi bi-person-circle" />
              </span>
            </div>
          ) : null}
          {botVisible ? (
            <div className={`${styles.row} ${styles.botRow}`}>
              <span className={`${styles.avatar} ${styles.botAvatar}`}>
                <Mark
                  key={`bot-mark-${sceneIndex}`}
                  className={styles.botMark}
                  animated={!reduced}
                />
              </span>
              <p className={`${styles.bubble} ${styles.bot}`}>
                {waiting ? (
                  <span className={styles.typing}>
                    <span />
                    <span />
                    <span />
                  </span>
                ) : (
                  <>
                    {visibleBot}
                    {streamingBot ? <i className={styles.caret} /> : null}
                    {sourceVisible ? (
                      <span className={styles.source}>
                        Fuente: {scene.source}
                      </span>
                    ) : null}
                  </>
                )}
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </figure>
  );
}
