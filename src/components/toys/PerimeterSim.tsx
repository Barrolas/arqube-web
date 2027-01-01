"use client";

import { useEffect, useRef, useState } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import styles from "./PerimeterSim.module.css";

const NODES = [
  {
    id: "fuentes",
    icon: "folder2-open",
    label: "Fuentes",
    tone: "fuentes",
  },
  {
    id: "lago",
    icon: "hdd-stack",
    label: "Datalake",
    tone: "lago",
  },
  {
    id: "chat",
    icon: "chat-dots",
    label: "Chat",
    tone: "chat",
  },
  {
    id: "generar",
    icon: "stars",
    label: "Generar",
    tone: "generar",
  },
] as const;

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

export function PerimeterSim() {
  const reduced = usePrefersReducedMotion();
  const windowRef = useRef<HTMLDivElement>(null);
  const [cycle, setCycle] = useState(0);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = windowRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setActive(entry.isIntersecting);
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || !active) return;
    const timer = window.setInterval(() => {
      setCycle((value) => value + 1);
    }, 9800);
    return () => window.clearInterval(timer);
  }, [active, reduced]);

  const play = !reduced && active;

  return (
    <figure className={styles.sim}>
      <figcaption className={styles.caption}>
        Animación · así protegemos tu información en el perímetro cloud
      </figcaption>
      <div className={styles.window} aria-hidden="true" ref={windowRef}>
        <div className={styles.chrome}>
          <span>Perímetro cloud</span>
          <span>Demo</span>
        </div>
        <div
          key={play ? cycle : "static"}
          className={`${styles.stage} ${play ? styles.play : styles.idle}`}
        >
          <div className={styles.outside}>
            <span>Fuera</span>
            <span>Internet</span>
            <span className={styles.terceros}>Terceros</span>
          </div>

          <div className={styles.source}>
            <span className={styles.icon}>
              <i className="bi bi-pc-display" />
            </span>
            <strong>Equipo externo</strong>
          </div>

          <div className={styles.aim}>
            <i className={styles.shaft} />
            <i className={styles.arrow} />
          </div>

          <div className={styles.gate}>
            <span className={styles.icon}>
              <i className="bi bi-shield-check" />
            </span>
            <strong>Acceso definido</strong>
          </div>

          <div className={styles.perimeter}>
            <div className={styles.head}>
              <span className={styles.headIcon}>
                <i className="bi bi-shield-lock" />
              </span>
              <span className={styles.headIcon}>
                <i className="bi bi-cloud-check" />
              </span>
              <strong>Entorno delimitado</strong>
            </div>

            <ol className={styles.flow}>
              {NODES.map((node, index) => (
                <li
                  key={node.id}
                  className={`${styles.node} ${styles[node.tone]}`}
                >
                  <span className={styles.index}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.icon}>
                    <i className={`bi bi-${node.icon}`} />
                  </span>
                  <strong>{node.label}</strong>
                </li>
              ))}
            </ol>
          </div>

          <p className={styles.legend}>
            Un equipo externo solo entra por el acceso definido. El dato
            recorre el trabajo interno y se queda dentro. Nuestra seguridad
            cubre ese acceso, el alcance del trabajo y el traspaso de la
            información.
          </p>
        </div>
      </div>
    </figure>
  );
}
