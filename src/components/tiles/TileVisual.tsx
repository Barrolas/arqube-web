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
    case "creatividad":
      return <div className={styles.quote}>“</div>;
    case "marca":
      return (
        <svg className={styles.visual} viewBox="0 0 120 90" aria-hidden="true">
          <path d="M20 62 L60 16 L100 62 L60 78 Z" />
          <path d="M60 16 V78" />
          <path d="M20 62 H100" />
        </svg>
      );
    case "diseno":
      return <div className={styles.aa}>Aa</div>;
    case "digital":
      return (
        <div className={styles.locks} aria-hidden="true">
          <span />
          <span />
        </div>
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
    case "motion":
      return (
        <svg className={styles.visual} viewBox="0 0 160 90" aria-hidden="true">
          <path d="M12 74 C48 74, 58 18, 148 18" />
          <circle cx="12" cy="74" r="4" />
          <circle cx="148" cy="18" r="4" />
        </svg>
      );
    case "contacto":
      return <div className={styles.mail}>hola@</div>;
  }
}
