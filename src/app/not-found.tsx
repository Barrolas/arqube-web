import Link from "next/link";
import { Mark } from "@/components/brand/Mark";
import { Wordmark } from "@/components/brand/Wordmark";
import { chapters } from "@/content/site";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className={styles.page}>
      <div className={styles.copy}>
        <Mark className={styles.mark} />
        <Wordmark as="p" className={styles.brand} />
        <p className={styles.kicker}>404</p>
        <h1>Esta página no está en el sistema.</h1>
        <p>Las piezas se desordenaron. Elige una para volver.</p>
      </div>
      <div className={styles.tiles}>
        {chapters.map((chapter, index) => (
          <Link
            key={chapter.slug}
            href={`/${chapter.slug}`}
            className={styles.tile}
            style={{
              background: chapter.accent,
              color: chapter.onAccent,
              transform: `rotate(${(index % 2 === 0 ? -1 : 1) * (index + 2)}deg)`,
            }}
          >
            {chapter.navLabel}
          </Link>
        ))}
      </div>
      <Link href="/" className={styles.home}>
        Volver al inicio
      </Link>
    </main>
  );
}
