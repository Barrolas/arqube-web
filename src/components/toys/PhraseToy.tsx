"use client";

import { useState } from "react";
import styles from "./toys.module.css";

const PHRASES = [
  "Diseñamos lo que después se puede construir.",
  "Una marca clara se reconoce incluso en movimiento.",
  "El software también necesita dirección creativa.",
  "Menos ruido, más sistema.",
];

export function PhraseToy() {
  const [index, setIndex] = useState(0);

  return (
    <div className={styles.toy}>
      <p className={styles.phrase}>{PHRASES[index]}</p>
      <button
        type="button"
        onClick={() => setIndex((current) => (current + 1) % PHRASES.length)}
      >
        Generar otra línea
      </button>
    </div>
  );
}
