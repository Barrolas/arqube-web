import { HairlineGrid } from "@/components/grid/HairlineGrid";
import styles from "./StageBackdrop.module.css";

type StageBackdropProps = {
  dimmed?: boolean;
};

/** Capa de fondo aislada: grilla y futuros efectos no compiten con la UI. */
export function StageBackdrop({ dimmed = false }: StageBackdropProps) {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      <HairlineGrid dimmed={dimmed} />
    </div>
  );
}