"use client";

import { useMemo, useState, type PointerEvent as ReactPointerEvent } from "react";
import styles from "./toys.module.css";

export function BezierToy() {
  const [p1, setP1] = useState({ x: 40, y: 150 });
  const [p2, setP2] = useState({ x: 260, y: 30 });

  const path = useMemo(
    () => `M 20 170 C ${p1.x} ${p1.y}, ${p2.x} ${p2.y}, 300 20`,
    [p1, p2],
  );

  return (
    <div className={styles.toy}>
      <svg viewBox="0 0 320 190" className={styles.bezier}>
        <path d={path} />
        <circle
          cx={p1.x}
          cy={p1.y}
          r="8"
          onPointerDown={(event) => drag(event, setP1)}
        />
        <circle
          cx={p2.x}
          cy={p2.y}
          r="8"
          onPointerDown={(event) => drag(event, setP2)}
        />
      </svg>
      <p className={styles.code}>
        cubic-bezier({(p1.x / 320).toFixed(2)}, {(1 - p1.y / 190).toFixed(2)},{" "}
        {(p2.x / 320).toFixed(2)}, {(1 - p2.y / 190).toFixed(2)})
      </p>
    </div>
  );
}

function drag(
  event: ReactPointerEvent<SVGCircleElement>,
  setter: (point: { x: number; y: number }) => void,
) {
  const svg = event.currentTarget.ownerSVGElement;
  if (!svg) return;
  const move = (next: PointerEvent) => {
    const rect = svg.getBoundingClientRect();
    setter({
      x: Math.min(300, Math.max(20, ((next.clientX - rect.left) / rect.width) * 320)),
      y: Math.min(170, Math.max(20, ((next.clientY - rect.top) / rect.height) * 190)),
    });
  };
  const stop = () => {
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", stop);
  };
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", stop);
}
