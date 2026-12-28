// Одна геометрия жил для 3D-сцены и для SVG под ней. В CSS те же формулы: --pad, --g, --d.
export function loom(width: number) {
  const pad = Math.min(72, Math.max(20, width * 0.045));
  const gap = Math.min(46, Math.max(14, width * 0.031));
  const d = gap * 0.6;
  return { pad, gap, d, x: (slot: number) => pad + d / 2 + slot * gap };
}
