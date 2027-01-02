import { portfolioDemos } from "@/content/site";
import styles from "./DemoCards.module.css";

export function DemoCards() {
  return (
    <div className={styles.list}>
      {portfolioDemos.map((demo) => (
        <article key={demo.name} className={styles.card}>
          <a
            className={styles.preview}
            href={demo.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Vista previa de ${demo.name}`}
          >
            <iframe
              src={demo.href}
              title=""
              tabIndex={-1}
              loading="lazy"
              aria-hidden="true"
            />
          </a>
          <div className={styles.body}>
            <p className={styles.kicker}>{demo.kicker}</p>
            <h3>{demo.name}</h3>
            <p>{demo.summary}</p>
            <a
              className={styles.open}
              href={demo.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              Abrir demo
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
