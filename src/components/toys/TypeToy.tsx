"use client";

import { useState } from "react";
import styles from "./toys.module.css";

export function TypeToy() {
  const [weight, setWeight] = useState(700);
  const [width, setWidth] = useState(100);

  return (
    <div className={styles.toy}>
      <p
        className={styles.typeSample}
        style={{
          fontWeight: weight,
          transform: `scaleX(${width / 100})`,
        }}
      >
        Arqube
      </p>
      <label>
        Peso
        <input
          type="range"
          min={400}
          max={800}
          value={weight}
          onChange={(event) => setWeight(Number(event.target.value))}
        />
      </label>
      <label>
        Ancho
        <input
          type="range"
          min={70}
          max={130}
          value={width}
          onChange={(event) => setWidth(Number(event.target.value))}
        />
      </label>
    </div>
  );
}
