import styles from "./Mark.module.css";

/** Margen para que el stroke (hasta ~22 en hub) no se recorte en el viewBox */
const MARK_VIEW_BOX = "-14 -14 433 486";

type MarkProps = {
  className?: string;
  title?: string;
  animated?: boolean;
  hub?: boolean;
  paused?: boolean;
};

export function Mark({
  className,
  title = "Arqube",
  animated = false,
  hub = false,
  paused = false,
}: MarkProps) {
  return (
    <svg
      className={`${styles.mark} ${animated ? styles.animated : ""} ${
        hub ? styles.hub : ""
      } ${hub && paused ? styles.hubPaused : ""} ${className ?? ""}`}
      viewBox={MARK_VIEW_BOX}
      role="img"
      aria-label={title}
    >
      <polygon
        className={styles.hex}
        pathLength={hub ? 1 : undefined}
        points="202.5,17 388.5,122.8 388.5,334.2 202.5,440 16.5,334.2 16.5,122.8"
      />
      <g className={styles.links}>
        <line
          x1="202.5"
          y1="17"
          x2="203"
          y2="116"
          pathLength={hub ? 1 : undefined}
        />
        <line
          x1="16.5"
          y1="334.2"
          x2="106"
          y2="287"
          pathLength={hub ? 1 : undefined}
        />
        <line
          x1="388.5"
          y1="334.2"
          x2="299"
          y2="287"
          pathLength={hub ? 1 : undefined}
        />
      </g>
      {hub ? (
        <g className={styles.hubCore}>
          <polygon
            className={styles.cyan}
            points="203,116 299,174 203,229 106,174"
          />
          <polygon
            className={styles.magenta}
            points="106,174 203,229 203,342 106,287"
          />
          <polygon
            className={styles.yellow}
            points="299,174 299,287 203,342 203,229"
          />
          <g className={styles.cube}>
            <polyline
              pathLength={1}
              points="203,116 299,174 299,287 203,342 106,287 106,174 203,116"
            />
            <polyline pathLength={1} points="106,174 203,229 299,174" />
            <line pathLength={1} x1="203" y1="229" x2="203" y2="342" />
          </g>
        </g>
      ) : (
        <>
          <polygon
            className={styles.cyan}
            points="203,116 299,174 203,229 106,174"
          />
          <polygon
            className={styles.magenta}
            points="106,174 203,229 203,342 106,287"
          />
          <polygon
            className={styles.yellow}
            points="299,174 299,287 203,342 203,229"
          />
          <g className={styles.cube}>
            <polyline points="203,116 299,174 299,287 203,342 106,287 106,174 203,116" />
            <polyline points="106,174 203,229 299,174" />
            <line x1="203" y1="229" x2="203" y2="342" />
          </g>
        </>
      )}
    </svg>
  );
}
