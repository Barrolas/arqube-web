import { Mark } from "./Mark";
import styles from "./BrandWait.module.css";

export function BrandWait() {
  return (
    <div
      className={`${styles.wait} paperSurface`}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <Mark className={styles.mark} />
      <span className={styles.label}>Cargando</span>
    </div>
  );
}
