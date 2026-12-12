const rnd = () => Math.random() * 2 - 1;
type V3 = [number, number, number];

function fill(n: number, point: (i: number) => V3) {
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const p = point(i);
    for (let j = 0; j < 3; j++) out[i * 3 + j] = p[j] + rnd() * 0.01;
  }
  return out;
}

function sphere(radius: number): V3 {
  const u = rnd();
  const a = Math.random() * Math.PI * 2;
  const s = Math.sqrt(1 - u * u);
  const r = radius * Math.cbrt(Math.random());
  return [r * s * Math.cos(a), r * u, r * s * Math.sin(a)];
}

/** Scenes the point cloud morphs between, one per page. */
export const shapes: Record<string, (n: number) => Float32Array> = {
  // spiral arms with a loose halo: the vortex on the home page
  galaxy: (n) =>
    fill(n, () => {
      if (Math.random() < 0.1) return sphere(2.3);
      if (Math.random() < 0.12) return sphere(0.45);
      const r = Math.pow(Math.random(), 1.05) * 1.7;
      const arm = Math.floor(Math.random() * 3);
      const th = r * 3.2 + arm * ((Math.PI * 2) / 3) + rnd() * 0.35 * (1.2 - r * 0.4);
      return [Math.cos(th) * r, rnd() * 0.12 * (1.5 - r * 0.6), Math.sin(th) * r];
    }),

  // sparse drifting dust with a small dense core
  dust: (n) => fill(n, (i) => (i % 8 === 0 ? sphere(0.6) : sphere(2.8))),

  // a soft irregular cloud
  cloud: (n) => {
    const g = () => (rnd() + rnd() + rnd()) / 3;
    return fill(n, () => [g() * 3.2, g() * 1.8, g() * 2.4]);
  },

  // streaks flying out of the centre, plus one ring
  burst: (n) =>
    fill(n, (i) => {
      if (i % 6 === 0) {
        const a = Math.random() * Math.PI * 2;
        return [Math.cos(a) * 1.1, Math.sin(a) * 1.1, 0];
      }
      const d = sphere(1);
      const len = Math.hypot(d[0], d[1], d[2]) || 1;
      const r = Math.pow(Math.random(), 2.2) * 2.4;
      return [(d[0] / len) * r, (d[1] / len) * r, (d[2] / len) * r];
    }),
};

/** Fixed colours per point: mostly warm white, with green, amber and blue flecks. */
export function colors(n: number) {
  const palette: [number, number, number, number][] = [
    [0.93, 0.9, 0.82, 0.6],
    [0.55, 0.92, 0.62, 0.2],
    [1, 0.72, 0.32, 0.1],
    [0.45, 0.72, 1, 0.1],
  ];
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    let r = Math.random();
    const c = palette.find((p) => (r -= p[3]) < 0) ?? palette[0];
    out.set([c[0], c[1], c[2]], i * 3);
  }
  return out;
}
