"use client";

import { useEffect, useRef } from "react";
import { canvasRatio } from "@/lib/canvas";
import {
  CUBE_EDGES,
  CUBE_FACES,
  cubeVertices,
  faceNormal,
  projectPoint,
} from "@/lib/hypercube";
import styles from "./Hypercube3D.module.css";

const FACE_COLOR: Record<0 | 1 | 2, string> = {
  0: "#fff102",
  1: "#01adef",
  2: "#f50089",
};

type Hypercube3DProps = {
  className?: string;
};

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export function Hypercube3D({ className }: Hypercube3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = motion.matches;
    let frame = 0;
    let rect = canvas.getBoundingClientRect();
    const start = performance.now();

    const syncRect = () => {
      rect = canvas.getBoundingClientRect();
    };

    const resize = () => {
      syncRect();
      const size = Math.max(canvas.clientWidth, 1);
      const ratio = canvasRatio();
      canvas.width = Math.round(size * ratio);
      canvas.height = Math.round(size * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const drawCube = (
      scale: number,
      yaw: number,
      pitch: number,
      size: number,
      filled: boolean,
    ) => {
      const projected = cubeVertices(scale).map((vertex) =>
        projectPoint(vertex, yaw, pitch),
      );
      const unit = size * 0.17;
      const cx = size / 2;
      const cy = size / 2;
      const toScreen = (index: number) => {
        const { point } = projected[index];
        return [cx + point[0] * unit, cy + point[1] * unit] as const;
      };

      if (filled) {
        CUBE_FACES.map((face) => {
          const normal = faceNormal(face.axis, face.sign, yaw, pitch);
          const depth =
            face.ids.reduce((sum, id) => sum + projected[id].depth, 0) /
            face.ids.length;
          return { face, normal, depth };
        })
          .filter((item) => item.normal[2] > 0.02)
          .sort((a, b) => a.depth - b.depth)
          .forEach(({ face }) => {
            context.beginPath();
            face.ids.forEach((id, index) => {
              const [x, y] = toScreen(id);
              if (index === 0) context.moveTo(x, y);
              else context.lineTo(x, y);
            });
            context.closePath();
            context.fillStyle = FACE_COLOR[face.axis];
            context.fill();
          });
      }

      context.strokeStyle = "#000";
      context.lineJoin = "round";
      context.lineCap = "round";
      context.lineWidth = Math.max(filled ? 3.2 : 4.2, size * (filled ? 0.012 : 0.016));
      CUBE_EDGES.forEach(([a, b]) => {
        const [x1, y1] = toScreen(a);
        const [x2, y2] = toScreen(b);
        context.beginPath();
        context.moveTo(x1, y1);
        context.lineTo(x2, y2);
        context.stroke();
      });

      return projected.map((_, index) => toScreen(index));
    };

    const draw = (now: number) => {
      const size = canvas.clientWidth;
      const time = reduced ? 0 : (now - start) / 1000;
      context.clearRect(0, 0, size, size);

      const yaw = Math.PI / 4 + time * 0.28 + pointer.current.x;
      const pitch = -0.52 + Math.sin(time * 0.45) * 0.08 + pointer.current.y;
      const morph = reduced ? 0 : (Math.sin(time * 0.55) + 1) / 2;
      const outer = lerp(1.18, 0.58, morph);
      const inner = lerp(0.58, 1.18, morph);
      const outerFilled = outer < inner;
      const innerFilled = inner <= outer;

      const first = drawCube(outer, yaw, pitch, size, outerFilled);
      const second = drawCube(inner, yaw, pitch, size, innerFilled);

      context.strokeStyle = "#000";
      context.lineWidth = Math.max(2.4, size * 0.01);
      for (let i = 0; i < 8; i += 1) {
        context.beginPath();
        context.moveTo(first[i][0], first[i][1]);
        context.lineTo(second[i][0], second[i][1]);
        context.stroke();
      }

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

    const onPointer = (event: PointerEvent) => {
      pointer.current = {
        x: ((event.clientX - rect.left) / rect.width - 0.5) * 0.55,
        y: ((event.clientY - rect.top) / rect.height - 0.5) * 0.35,
      };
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
    canvas.addEventListener("pointermove", onPointer);
    document.addEventListener("visibilitychange", onVisibility);
    motion.addEventListener("change", onMotionChange);

    return () => {
      stopLoop();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", syncRect);
      canvas.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
      motion.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`${styles.canvas} ${className ?? ""}`}
      aria-hidden="true"
    />
  );
}
