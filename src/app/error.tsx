"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Mark } from "@/components/brand/Mark";
import { Wordmark } from "@/components/brand/Wordmark";
import { HOME_INTRO_HREF, HOME_MENU_HREF } from "@/lib/homeView";
import styles from "./error.module.css";

export default function ErrorPage({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className={`${styles.page} paperSurface`}>
      <Mark className={styles.mark} />
      <Wordmark as="p" className={styles.brand} />
      <p className={styles.kicker}>Error</p>
      <h1>Esta vista no pudo armarse.</h1>
      <p className={styles.copy}>
        El sistema se detuvo un momento. Puedes reintentar o volver al estudio.
      </p>
      <div className={styles.actions}>
        <button type="button" className={styles.retry} onClick={() => retry()}>
          Reintentar
        </button>
        <Link href={HOME_MENU_HREF} className={styles.menu}>
          Volver al menú
        </Link>
        <Link href={HOME_INTRO_HREF} className={styles.home}>
          Volver al inicio
        </Link>
      </div>
    </main>
  );
}
