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

export function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

export function lerp(from: number, to: number, t: number) {
  return from + (to - from) * t;
}

function smoothstep(t: number) {
  const x = clamp(t);
  return x * x * (3 - 2 * x);
}

// Velocidad relativa: arranque más vivo, medio más lento, cierre aún más lento.
const INTRO_SCROLL_SPEEDS: Array<[number, number]> = [
  [0, 1.32],
  [0.25, 1.06],
  [0.5, 0.76],
  [0.75, 0.54],
  [1, 0.32],
];

function introScrollSpeed(t: number) {
  if (t <= 0) return INTRO_SCROLL_SPEEDS[0][1];
  if (t >= 1) return INTRO_SCROLL_SPEEDS[INTRO_SCROLL_SPEEDS.length - 1][1];

  for (let i = 0; i < INTRO_SCROLL_SPEEDS.length - 1; i += 1) {
    const [t0, s0] = INTRO_SCROLL_SPEEDS[i];
    const [t1, s1] = INTRO_SCROLL_SPEEDS[i + 1];
    if (t <= t1) {
      return lerp(s0, s1, smoothstep((t - t0) / (t1 - t0)));
    }
  }

  return INTRO_SCROLL_SPEEDS[INTRO_SCROLL_SPEEDS.length - 1][1];
}

function buildIntroScrollTable(samples = 64) {
  const speeds = Array.from({ length: samples + 1 }, (_, index) =>
    introScrollSpeed(index / samples),
  );
  const progress = [0];
  let total = 0;

  for (let i = 1; i <= samples; i += 1) {
    total += (speeds[i - 1] + speeds[i]) * 0.5;
    progress.push(total);
  }

  return progress.map((value) => value / total);
}

const INTRO_SCROLL_TABLE = buildIntroScrollTable();

export function introScroll(progress: number) {
  const t = clamp(progress);
  if (t === 0 || t === 1) return t;

  const last = INTRO_SCROLL_TABLE.length - 1;
  const pos = t * last;
  const index = Math.floor(pos);
  return lerp(
    INTRO_SCROLL_TABLE[index],
    INTRO_SCROLL_TABLE[index + 1],
    pos - index,
  );
}
