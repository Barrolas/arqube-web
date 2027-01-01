/** Tope de DPR: en pantallas 3x el fill extra no mejora trazos finos. */
export function canvasRatio() {
  return Math.min(window.devicePixelRatio || 1, 2);
}
