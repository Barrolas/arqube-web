export type Vec3 = [number, number, number];
export type Vec2 = [number, number];

export const CUBE_EDGES: Array<[number, number]> = [];
for (let i = 0; i < 8; i += 1) {
  for (let bit = 0; bit < 3; bit += 1) {
    const j = i ^ (1 << bit);
    if (i < j) CUBE_EDGES.push([i, j]);
  }
}

export const CUBE_FACES: Array<{
  ids: [number, number, number, number];
  axis: 0 | 1 | 2;
  sign: 1 | -1;
}> = [
  { ids: [1, 3, 7, 5], axis: 0, sign: 1 },
  { ids: [0, 2, 6, 4], axis: 0, sign: -1 },
  { ids: [2, 3, 7, 6], axis: 1, sign: 1 },
  { ids: [0, 1, 5, 4], axis: 1, sign: -1 },
  { ids: [4, 5, 7, 6], axis: 2, sign: 1 },
  { ids: [0, 1, 3, 2], axis: 2, sign: -1 },
];

export function cubeVertices(scale: number): Vec3[] {
  return Array.from({ length: 8 }, (_, i) => [
    (i & 1 ? 1 : -1) * scale,
    (i & 2 ? 1 : -1) * scale,
    (i & 4 ? 1 : -1) * scale,
  ]);
}

export function rotateX(v: Vec3, angle: number): Vec3 {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return [v[0], v[1] * c - v[2] * s, v[1] * s + v[2] * c];
}

export function rotateY(v: Vec3, angle: number): Vec3 {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return [v[0] * c + v[2] * s, v[1], -v[0] * s + v[2] * c];
}

export function projectPoint(
  vertex: Vec3,
  yaw: number,
  pitch: number,
): { point: Vec2; depth: number; rotated: Vec3 } {
  let p = rotateY(vertex, yaw);
  p = rotateX(p, pitch);
  const distance = 5.4;
  const scale = 3.15 / (distance - p[2]);
  return {
    point: [p[0] * scale, -p[1] * scale],
    depth: p[2],
    rotated: p,
  };
}

export function faceNormal(axis: 0 | 1 | 2, sign: 1 | -1, yaw: number, pitch: number): Vec3 {
  const normal: Vec3 = [0, 0, 0];
  normal[axis] = sign;
  return rotateX(rotateY(normal, yaw), pitch);
}
