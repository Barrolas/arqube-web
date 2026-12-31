import Link from "next/link";
import styles from "./HeroContactTab.module.css";

type HeroContactTabProps = {
  className?: string;
};

export function HeroContactTab({ className }: HeroContactTabProps) {
  return (
    <aside
      className={[styles.rail, className].filter(Boolean).join(" ")}
      aria-label="Contacto"
    >
      <Link href="/contacto" className={styles.tab}>
        Contacto
      </Link>
    </aside>
  );
}