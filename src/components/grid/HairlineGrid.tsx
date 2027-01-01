"use client";

import { useEffect, useRef } from "react";
import { canvasRatio } from "@/lib/canvas";
import styles from "./HairlineGrid.module.css";

type HairlineGridProps = {
  dimmed?: boolean;
};

type Cell = {
  row: number;
  col: number;
  x: number;
  y: number;
  corners: Array<[number, number]>;
};

function hexCorners(cx: number, cy: number, r: number) {
  const points: Array<[number, number]> = [];
  for (let i = 0; i < 6; i += 1) {
    const angle = (Math.PI / 3) * i - Math.PI / 6;
    points.push([cx + r * Math.cos(angle), cy + r * Math.sin(angle)]);
  }
  return points;
}

function buildCells(width: number, height: number, radius: number) {
  const stepX = Math.sqrt(3) * radius;
  const stepY = 1.5 * radius;
  const cols = Math.ceil(width / stepX) + 3;
  const rows = Math.ceil(height / stepY) + 3;
  const cells: Cell[] = [];
  const cornerRadius = radius * 0.98;

  for (let row = -1; row < rows; row += 1) {
    for (let col = -1; col < cols; col += 1) {
      const x = col * stepX + (row % 2 ? stepX / 2 : 0);
      const y = row * stepY;
      cells.push({
        row,
        col,
        x,
        y,
        corners: hexCorners(x, y, cornerRadius),
      });
    }
  }

  return cells;
}

function cellKey(row: number, col: number) {
  return `${row},${col}`;
}

/** Vecinos en grilla offset (filas impares desplazadas). */
function hexNeighborCoords(row: number, col: number): Array<[number, number]> {
  if (row % 2 === 0) {
    return [
      [row - 1, col - 1],
      [row - 1, col],
      [row, col - 1],
      [row, col + 1],
      [row + 1, col - 1],
      [row + 1, col],
    ];
  }
  return [
    [row - 1, col],
    [row - 1, col + 1],
    [row, col - 1],
    [row, col + 1],
    [row + 1, col],
    [row + 1, col + 1],
  ];
}

/** Alineados a --cyan / --magenta / --yellow (hover más luminoso que la tinta de papel). */
const CMY = [
  { r: 2, g: 175, b: 240 },
  { r: 247, g: 3, b: 138 },
  { r: 255, g: 228, b: 8 },
] as const;

function cmyForCell(row: number, col: number) {
  const tone = ((row * 2 + col) % 3 + 3) % 3;
  return CMY[tone];
}

function clusterWeight(
  cell: Cell,
  hoverCell: Cell | null,
  isCenter: boolean,
  pointerX: number,
  pointerY: number,
  radius: number,
) {
  if (!hoverCell) return 0;
  if (isCenter) return 1;

  const hubDist = Math.hypot(cell.x - hoverCell.x, cell.y - hoverCell.y);
  const ringT = Math.min(1, hubDist / (radius * 1.9));
  const ringFade = 1 - ringT * 0.62;

  const pointerDist = Math.hypot(cell.x - pointerX, cell.y - pointerY);
  const hubPointer = Math.hypot(hoverCell.x - pointerX, hoverCell.y - pointerY);
  const outer = Math.max(0, pointerDist - hubPointer - radius * 0.15);
  const outerT = Math.min(1, outer / (radius * 1.65));
  const outerFade = 1 - outerT * 0.225;

  return Math.max(0.344, ringFade * outerFade);
}

function buildHoverCluster(hoverCell: Cell | null) {
  if (!hoverCell) {
    return { centerKey: null as string | null, cluster: new Set<string>() };
  }
  const centerKey = cellKey(hoverCell.row, hoverCell.col);
  const cluster = new Set<string>([centerKey]);
  hexNeighborCoords(hoverCell.row, hoverCell.col).forEach(([row, col]) => {
    cluster.add(cellKey(row, col));
  });
  return { centerKey, cluster };
}

function cellHoverTarget(
  cell: Cell,
  cluster: Set<string>,
  centerKey: string | null,
  hoverCell: Cell | null,
  pointerX: number,
  pointerY: number,
  radius: number,
) {
  const key = cellKey(cell.row, cell.col);
  if (!hoverCell || !cluster.has(key)) return 0;
  return clusterWeight(
    cell,
    hoverCell,
    centerKey === key,
    pointerX,
    pointerY,
    radius,
  );
}

const HOVER_ENTER_RATE = 18;
const HOVER_EXIT_RATE = 11;
const HOVER_STRENGTH_EPS = 0.001;
/** Pulso sinusoidal del hover (solo animación; no escala la opacidad base). */
const HOVER_PULSE_PERIOD_S = 2;
const HOVER_PULSE_AMOUNT = 0.25;
/** Opacidad base del cluster hover (+20 % sobre valores de diseño). */
const HOVER_OPACITY_GAIN = 1.2;

function hoverPulseScale(time: number, motionOk: boolean) {
  if (!motionOk) return 1;
  return (
    1 +
    HOVER_PULSE_AMOUNT *
      Math.sin((Math.PI * 2 * time) / HOVER_PULSE_PERIOD_S)
  );
}

function nearestCell(cells: Cell[], x: number, y: number, radius: number) {
  let winner: Cell | null = null;
  let best = radius * 1.15;

  cells.forEach((cell) => {
    const distance = Math.hypot(cell.x - x, cell.y - y);
    if (distance < best) {
      best = distance;
      winner = cell;
    }
  });

  return winner;
}

export function HairlineGrid({ dimmed = false }: HairlineGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cellsRef = useRef<Cell[]>([]);
  const pointer = useRef({ x: -9999, y: -9999 });
  const dimmedRef = useRef(dimmed);
  const redrawRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    dimmedRef.current = dimmed;
    redrawRef.current?.();
  }, [dimmed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = motion.matches;
    let frame = 0;
    let radius = 26;
    let lastDrawTime = performance.now();
    let rect = canvas.getBoundingClientRect();
    const hoverStrength = new Map<string, number>();

    const syncRect = () => {
      rect = canvas.getBoundingClientRect();
    };

    const resize = () => {
      syncRect();
      const ratio = canvasRatio();
      canvas.width = Math.round(rect.width * ratio);
      canvas.height = Math.round(rect.height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      radius = Math.max(20, Math.min(rect.width, rect.height) / 28);
      cellsRef.current = buildCells(rect.width, rect.height, radius);
    };

    const drawCell = (
      cell: Cell,
      time: number,
      hoverBlend: number,
      isCenter: boolean,
      width: number,
      height: number,
    ) => {
      const { x, y, corners } = cell;
      if (x < -radius * 2 || y < -radius * 2 || x > width + radius * 2 || y > height + radius * 2) {
        return;
      }

      const inCluster = hoverBlend > HOVER_STRENGTH_EPS;
      const wave =
        0.78 +
        0.22 *
          Math.sin(time * 0.45 + cell.row * 0.55 + cell.col * 0.35);
      const base = dimmedRef.current ? 0.035 : 0.07;
      const alpha = base * wave;

      context.beginPath();
      context.moveTo(corners[0][0], corners[0][1]);
      for (let i = 1; i < corners.length; i += 1) {
        context.lineTo(corners[i][0], corners[i][1]);
      }
      context.closePath();

      const pulse = inCluster ? hoverPulseScale(time, !reduced) : 1;
      const weight = hoverBlend * pulse;
      const cmy = cmyForCell(cell.row, cell.col);

      const hoverOpacity = inCluster ? HOVER_OPACITY_GAIN : 1;

      if (inCluster) {
        context.save();
        context.shadowColor = `rgba(${cmy.r}, ${cmy.g}, ${cmy.b}, ${
          (isCenter ? 0.48 : 0.28) * hoverOpacity * weight
        })`;
        context.shadowBlur = (isCenter ? 14 : 8) * weight;
        const fillAlpha = (isCenter ? 0.16 : 0.095) * hoverOpacity * weight;
        context.fillStyle = `rgba(${cmy.r}, ${cmy.g}, ${cmy.b}, ${fillAlpha})`;
        context.fill();
        context.restore();
      }

      const hexStroke = inCluster
        ? Math.min(
            alpha * 0.65 +
              (isCenter ? 0.22 : 0.14) * hoverOpacity * weight,
            0.36 * HOVER_OPACITY_GAIN,
          )
        : Math.min(alpha, 0.14);
      context.strokeStyle = inCluster
        ? `rgba(${cmy.r}, ${cmy.g}, ${cmy.b}, ${hexStroke})`
        : `rgba(0, 0, 0, ${hexStroke})`;
      context.lineWidth = inCluster
        ? 0.9 + (isCenter ? 0.28 : 0.14) * weight
        : 0.85;
      context.lineJoin = "round";
      context.stroke();

      const spokeAlpha = inCluster
        ? Math.min(
            alpha * 0.85 +
              (isCenter ? 0.16 : 0.1) * hoverOpacity * weight,
            0.28 * HOVER_OPACITY_GAIN,
          )
        : Math.min(alpha * 0.75, 0.1);
      context.lineWidth = inCluster
        ? 0.6 + (isCenter ? 0.2 : 0.12) * weight
        : 0.55;
      context.strokeStyle = inCluster
        ? `rgba(${cmy.r}, ${cmy.g}, ${cmy.b}, ${spokeAlpha})`
        : `rgba(0, 0, 0, ${spokeAlpha})`;

      [0, 2, 4].forEach((index) => {
        context.beginPath();
        context.moveTo(x, y);
        context.lineTo(corners[index][0], corners[index][1]);
        context.stroke();
      });
    };

    const draw = (now: number) => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const time = reduced ? 0 : now / 1000;
      const dt = reduced ? 1 : Math.min(0.04, (now - lastDrawTime) / 1000);
      lastDrawTime = now;

      context.clearRect(0, 0, width, height);
      const hoverCell = nearestCell(
        cellsRef.current,
        pointer.current.x,
        pointer.current.y,
        radius,
      );
      const { centerKey, cluster } = buildHoverCluster(hoverCell);

      const pointerX = pointer.current.x;
      const pointerY = pointer.current.y;

      cellsRef.current.forEach((cell) => {
        const key = cellKey(cell.row, cell.col);
        const target = cellHoverTarget(
          cell,
          cluster,
          centerKey,
          hoverCell,
          pointerX,
          pointerY,
          radius,
        );
        const had = hoverStrength.has(key);
        let blend = hoverStrength.get(key) ?? 0;

        if (reduced) {
          blend = target;
        } else {
          const rate = target > blend ? HOVER_ENTER_RATE : HOVER_EXIT_RATE;
          const factor = 1 - Math.exp(-rate * dt);
          blend += (target - blend) * factor;
        }

        if (blend < HOVER_STRENGTH_EPS && target === 0) {
          if (had) hoverStrength.delete(key);
        } else {
          hoverStrength.set(key, blend);
        }

        drawCell(
          cell,
          time,
          blend,
          centerKey === key,
          width,
          height,
        );
      });

      if (!reduced && !document.hidden) {
        frame = requestAnimationFrame(draw);
      }
    };

    const stopLoop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const paint = () => {
      stopLoop();
      draw(performance.now());
    };

    redrawRef.current = () => {
      if (reduced || document.hidden) {
        draw(performance.now());
      }
    };

    const onPointer = (event: PointerEvent) => {
      pointer.current = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      };
      if (reduced) draw(performance.now());
    };

    const onLeave = () => {
      pointer.current = { x: -9999, y: -9999 };
      if (reduced) draw(performance.now());
    };

    const onVisibility = () => {
      if (document.hidden) {
        stopLoop();
        return;
      }
      paint();
    };

    const onMotionChange = () => {
      reduced = motion.matches;
      paint();
    };

    const onResize = () => {
      resize();
      paint();
    };

    resize();
    paint();
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", syncRect, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    motion.addEventListener("change", onMotionChange);

    return () => {
      redrawRef.current = null;
      stopLoop();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", syncRect);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      motion.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`${styles.grid} ${dimmed ? styles.dimmed : ""}`}
      aria-hidden="true"
    />
  );
}
