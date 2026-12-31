export function cubicBezier(
  mX1: number,
  mY1: number,
  mX2: number,
  mY2: number,
): (t: number) => number {
  if (mX1 === mY1 && mX2 === mY2) {
    return (t) => t;
  }

  const calcBezier = (t: number, a1: number, a2: number) =>
    (((1 - 3 * a2 + 3 * a1) * t + (3 * a2 - 6 * a1)) * t + 3 * a1) * t;

  const getTForX = (x: number) => {
    let lower = 0;
    let upper = 1;
    let currentT = 0;
    let currentX = 0;
    let i = 0;

    do {
      currentT = lower + (upper - lower) / 2;
      currentX = calcBezier(currentT, mX1, mX2) - x;
      if (currentX > 0) {
        upper = currentT;
      } else {
        lower = currentT;
      }
    } while (Math.abs(currentX) > 1e-7 && ++i < 12);

    return currentT;
  };

  return (t) => {
    if (t === 0 || t === 1) return t;
    return calcBezier(getTForX(t), mY1, mY2);
  };
}

export const introEase = cubicBezier(1, 0.25, 0.85, 1);

export function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

export function lerp(from: number, to: number, t: number) {
  return from + (to - from) * t;
}
