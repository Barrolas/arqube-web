import type { TileId } from "@/content/site";
import styles from "./TileVisual.module.css";

export function TileVisual({ id }: { id: TileId }) {
  switch (id) {
    case "estudio":
      return (
        <svg className={styles.visual} viewBox="0 0 160 90" aria-hidden="true">
          <path d="M18 70 C40 20, 70 20, 92 48 S130 78, 146 30" />
          <circle cx="18" cy="70" r="4" />
          <circle cx="92" cy="48" r="4" />
          <circle cx="146" cy="30" r="4" />
        </svg>
      );
    case "ia":
      return (
        <svg className={styles.visual} viewBox="0 0 160 90" aria-hidden="true">
          <circle cx="36" cy="45" r="10" />
          <circle cx="80" cy="28" r="10" />
          <circle cx="80" cy="62" r="10" />
          <circle cx="124" cy="45" r="10" />
          <path d="M46 45 H70 M90 28 H114 M90 62 H114 M80 38 V52" />
        </svg>
      );
    case "automatizacion":
      return (
        <div className={styles.locks} aria-hidden="true">
          <span />
          <span />
        </div>
      );
    case "sitios":
      return (
        <svg className={styles.visual} viewBox="0 0 160 90" aria-hidden="true">
          <rect x="22" y="16" width="116" height="58" rx="4" />
          <path d="M22 32 H138" />
          <circle cx="34" cy="24" r="2.4" />
          <circle cx="44" cy="24" r="2.4" />
          <circle cx="54" cy="24" r="2.4" />
        </svg>
      );
    case "marca":
      return (
        <svg className={styles.visual} viewBox="0 0 120 90" aria-hidden="true">
          <path d="M20 62 L60 16 L100 62 L60 78 Z" />
          <path d="M60 16 V78" />
          <path d="M20 62 H100" />
        </svg>
      );
    case "software":
      return (
        <div className={styles.blocks} aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
      );
    case "creatividad":
      return <div className={styles.quote}>“</div>;
    case "contacto":
      return <div className={styles.mail}>hola@</div>;
  }
}
