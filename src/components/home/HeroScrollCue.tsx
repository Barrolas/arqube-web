"use client";

import { useEffect, useState } from "react";
import { CHEVRON_DOWN_SQUARE_FILL_D } from "./ChevronDownSquareFill";
import styles from "./HeroScrollCue.module.css";

type HeroScrollCueProps = {
  className?: string;
  animated?: boolean;
};

type HintMode = "touch" | "pointer";

const FLOW_CYCLE_S = 3.2;
const FLOW_STEP_S = FLOW_CYCLE_S * 0.13;

const DESKTOP_SLOTS = [0.14, 0.28, 0.42, 0.56, 0.7] as const;
const TOUCH_CHEV_SLOTS = [0.52, 0.66, 0.8] as const;

function useScrollHintMode() {
  const [mode, setMode] = useState<HintMode>("pointer");

  useEffect(() => {
    const query = window.matchMedia("(max-width: 991px), (pointer: coarse)");
    const sync = () => setMode(query.matches ? "touch" : "pointer");
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  return mode;
}

type FlowSegmentProps = {
  index: number;
  anchorY: number;
  direction: "down" | "up";
};

function FlowSegment({ index, anchorY, direction }: FlowSegmentProps) {
  const y = anchorY * 400;
  const delay = `${(index * FLOW_STEP_S).toFixed(3)}s`;
  const flip =
    direction === "up" ? "rotate(180 25.8 25.2)" : "";

  return (
    <g
      className={styles.segment}
      style={{ animationDelay: delay }}
      transform={`translate(-1 ${y}) scale(0.46)`}
    >
      <g transform={flip}>
        <g
          fillRule="nonzero"
          transform="scale(1,-1) translate(0,-50.359375)"
        >
          <path className={styles.glyph} d={CHEVRON_DOWN_SQUARE_FILL_D} />
        </g>
      </g>
    </g>
  );
}

function ScrollRailSvg({
  animated,
  slots,
  direction,
  leadSwipe,
}: {
  animated: boolean;
  slots: readonly number[];
  direction: "down" | "up";
  leadSwipe: boolean;
}) {
  return (
    <svg
      className={`${styles.railSvg} ${animated ? styles.railAnimated : ""}`}
      viewBox="0 0 24 400"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      {leadSwipe ? (
        <FlowSegment index={0} anchorY={0.2} direction="up" />
      ) : null}
      {slots.map((slot, index) => (
        <FlowSegment
          key={`${slot}-${index}`}
          index={leadSwipe ? index + 1 : index}
          anchorY={slot}
          direction={direction}
        />
      ))}
    </svg>
  );
}

export function HeroScrollCue({ className, animated = true }: HeroScrollCueProps) {
  const mode = useScrollHintMode();
  const isTouch = mode === "touch";

  const scrollHint = () => {
    const step = Math.max(window.innerHeight * 0.14, 120);
    window.scrollBy({ top: step, behavior: "smooth" });
  };

  const label = isTouch
    ? "Desliza hacia arriba para abrir el estudio"
    : "Baja para abrir el estudio";

  return (
    <button
      type="button"
      className={`${styles.rail} ${className ?? ""}`}
      onClick={scrollHint}
      aria-label={label}
      title={label}
    >
      <ScrollRailSvg
        animated={animated}
        slots={isTouch ? TOUCH_CHEV_SLOTS : DESKTOP_SLOTS}
        direction={isTouch ? "up" : "down"}
        leadSwipe={isTouch}
      />
    </button>
  );
}