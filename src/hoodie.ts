// The Loominary pullover, worn by the booth back. Plain geometry data, so the
// shape can be checked without a renderer.
export type Part = { positions: number[]; indices: number[]; color: number };
type V = [number, number, number];

const add = (a: V, b: V, k = 1): V => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const unit = (a: V): V => {
  const l = Math.hypot(...a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
const cross = (a: V, b: V): V => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// Catmull-Rom through the control points, t from 0 to 1.
function spline(points: V[], t: number): V {
  const n = points.length - 1,
    i = Math.min(n - 1, Math.floor(t * n)),
    u = t * n - i;
  const p = [points[Math.max(0, i - 1)], points[i], points[i + 1], points[Math.min(n, i + 2)]];
  return [0, 1, 2].map((k) => {
    const [a, b, c, d] = p.map((q) => q[k]);
    return 0.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u ** 3);
  }) as V;
}

function grid(across: number, along: number, color: number, at: (i: number, j: number) => V): Part {
  const positions: number[] = [],
    indices: number[] = [];
  for (let j = 0; j <= along; j++)
    for (let i = 0; i <= across; i++) {
      positions.push(...at(i / across, j / along));
      if (i && j) {
        const k = j * (across + 1) + i,
          up = k - across - 1;
        indices.push(up - 1, k - 1, up, up, k - 1, k);
      }
    }
  return { positions, indices, color };
}
const tube = (points: V[], radius: number, color: number, steps = 40) =>
  grid(10, steps, color, (i, j) => {
    const p = spline(points, j),
      d = unit(add(spline(points, Math.min(1, j + 0.01)), spline(points, Math.max(0, j - 0.01)), -1));
    const a = unit(cross(d, Math.abs(d[2]) > 0.9 ? [0, 1, 0] : [0, 0, 1])),
      b = cross(d, a),
      q = i * Math.PI * 2;
    return add(add(p, a, radius * Math.cos(q)), b, radius * Math.sin(q));
  });

// Cross-section of the backrest: a rounded rectangle leaning back by 0.15 rad,
// matching the boxes built by bench(-0.05, 1.72, 2.68).
const lean = -0.15,
  round = 0.082,
  halfHeight = 0.495,
  halfDepth = 0.16;
function backrest(s: number, lift: number): { p: V; n: V } {
  // s measures distance from the top centre: negative is behind, positive in front.
  const flat = halfDepth - round,
    r = round + lift,
    arc = (Math.PI / 2) * (round + 0.02),
    d = Math.abs(s),
    side = s < 0 ? -1 : 1;
  let y: number, z: number, ny: number, nz: number;
  if (d <= flat) [y, z, ny, nz] = [halfHeight + lift, s, 1, 0];
  else if (d <= flat + arc) {
    const a = ((d - flat) / arc) * (Math.PI / 2);
    [ny, nz] = [Math.cos(a), side * Math.sin(a)];
    [y, z] = [halfHeight - round + ny * r, side * flat + nz * r];
  } else [y, z, ny, nz] = [halfHeight - round - (d - flat - arc), side * (halfDepth + lift), 0, side];
  const c = Math.cos(lean),
    q = Math.sin(lean);
  return {
    p: [0, 1.08 + y * c - z * q, 1.72 - 0.51 + y * q + z * c],
    n: [0, ny * c - nz * q, ny * q + nz * c],
  };
}

export function hoodie(): Part[] {
  const fleece = 0x25262d,
    pocket = 0x2b2c34,
    rib = 0x17181e,
    cord = 0xc9c3b8;
  const cx = -0.08,
    back = -0.42,
    hem = 0.82; // distances along the backrest

  // A point on the cloth: u runs -1..1 across, s runs from the back, over the top, to the hem.
  function cloth(u: number, s: number, extra = 0): V {
    const edge = Math.abs(u),
      front = smooth(0.12, 0.75, s);
    // Shoulders slope down toward the sleeves.
    const slid = s + 0.11 * edge ** 2.6 * smooth(-0.1, 0.12, s) * (1 - smooth(0.2, 0.65, s));
    // Soft upright folds that deepen as the fabric hangs.
    const folds =
      front * (0.014 * (1 + Math.cos(3 * Math.PI * u + 0.5)) + 0.005 * (1 + Math.cos(7 * Math.PI * u - 1)));
    const band = smooth(hem - 0.075, hem - 0.055, s);
    const ribs = band * 0.0035 * (1 + Math.cos(60 * Math.PI * u));
    const { p, n } = backrest(slid, 0.022 + folds * (1 - 0.8 * band) + ribs - 0.016 * edge ** 10 + extra);
    const width = mix(0.33, 0.355, front) - 0.022 * band;
    return [cx + u * width, p[1] - 0.012 * front * Math.cos(2 * Math.PI * u), p[2]];
  }
  const s = (t: number) => mix(back, hem, t);
  const split = (hem - 0.065 - back) / (hem - back);
  const parts: Part[] = [
    grid(120, 90, fleece, (i, j) => cloth(i * 2 - 1, s(j * split))),
    grid(120, 8, rib, (i, j) => cloth(i * 2 - 1, s(mix(split, 1, j)))),
    tube(Array.from({ length: 25 }, (_, i) => cloth(i / 12 - 1, hem)), 0.012, rib, 80),
    tube(Array.from({ length: 25 }, (_, i) => cloth(i / 12 - 1, hem - 0.068, 0.003)), 0.0045, fleece, 80),
  ];
  for (const u of [-1, 1])
    parts.push(tube(Array.from({ length: 25 }, (_, i) => cloth(u, s(i / 24))), 0.008, fleece, 70));

  // Kangaroo pocket with slanted openings.
  const pocketAt = (i: number, j: number, extra: number) =>
    cloth((i * 2 - 1) * mix(0.4, 0.68, smooth(0, 0.65, j)), mix(0.46, hem - 0.078, j), extra);
  parts.push(grid(48, 24, pocket, (i, j) => pocketAt(i, j, 0.009)));
  const trim = (from: [number, number], to: [number, number]) =>
    tube(
      Array.from({ length: 9 }, (_, i) => pocketAt(mix(from[0], to[0], i / 8), mix(from[1], to[1], i / 8), 0.012)),
      0.0045,
      rib,
    );
  parts.push(trim([0, 0], [1, 0]), trim([0, 0], [0, 0.65]), trim([1, 0], [1, 0.65]), trim([0, 0.65], [0, 1]), trim([1, 0.65], [1, 1]));

  // Sleeves start inside the shoulders and hang straight down, cuffs at the bottom.
  for (const side of [-1, 1]) {
    const at = (x: number, d: number, lift: number): V => {
      const { p } = backrest(d, lift);
      return [cx + side * x, p[1], p[2]];
    };
    const spine = [
      at(0.21, 0.12, -0.01),
      at(0.29, 0.19, 0.01),
      at(0.348, 0.3, 0.03),
      at(0.372, 0.45, 0.034),
      at(0.38, 0.61, 0.033),
      at(0.374, 0.77, 0.032),
    ];
    const sleeve = (from: number, to: number, color: number, cuff: boolean) =>
      grid(32, cuff ? 12 : 60, color, (i, j) => {
        const t = mix(from, to, j),
          p = spline(spine, t),
          d = unit(add(spline(spine, Math.min(1, t + 0.01)), spline(spine, Math.max(0, t - 0.01)), -1));
        // The wide axis always stays in the plane of the backrest, never edge on.
        const wide = unit(cross(d, [0, 0.15, 0.989])),
          deep = cross(wide, d),
          a = i * Math.PI * 2 - Math.PI / 2; // the seam faces the cushion
        const set = mix(0.3, 1, smooth(0, 0.34, t)); // narrow where it joins the shoulder
        // Flat, evenly tapered cloth that gathers gently into the ribbed cuff.
        const gather = smooth(0.82, 0.93, t);
        const rib = cuff ? 0.0012 * Math.cos(24 * a) : 0;
        const w = mix(mix(0.076, 0.062, t) * set, 0.047, gather) + rib;
        const h = mix(0.026 * set, 0.02, gather) + rib;
        return add(add(p, wide, w * Math.cos(a)), deep, h * Math.sin(a));
      });
    parts.push(sleeve(0, 0.9, fleece, false), sleeve(0.9, 1, rib, true));
    // Close the cuff opening.
    const end = spline(spine, 1),
      lip = sleeve(0.9, 1, rib, true).positions.slice(-33 * 3);
    parts.push(grid(32, 1, 0x0c0d11, (i, j) => {
      const k = Math.round(i * 32) * 3;
      return j ? [lip[k], lip[k + 1], lip[k + 2]] : end;
    }));
  }

  // Neck opening, the hood resting behind the backrest and two drawstrings.
  const neck = [-1, -0.75, -0.4, 0, 0.4, 0.75, 1].map((v) => cloth(v * 0.42, mix(0.165, -0.02, v * v), 0.012));
  parts.push(tube(neck, 0.022, fleece), tube(neck.map((p) => add(p, [0, -0.012, 0.014])), 0.007, rib));
  parts.push(
    grid(32, 24, fleece, (i, j) => {
      const a = i * Math.PI * 2,
        b = j * Math.PI;
      return [cx + 0.23 * Math.sin(b) * Math.cos(a), 1.31 + 0.23 * Math.cos(b), 0.91 + 0.09 * Math.sin(b) * Math.sin(a)];
    }),
  );
  for (const side of [-1, 1]) {
    const string = [
      cloth(side * 0.12, 0.155, 0.02),
      cloth(side * 0.15, 0.27, 0.024),
      cloth(side * 0.14, 0.36, 0.026),
      cloth(side * 0.16, side < 0 ? 0.46 : 0.43, 0.022),
    ];
    parts.push(tube(string, 0.006, cord));
    parts.push(tube([string[3], add(string[3], [side * 0.002, -0.035, 0.005])], 0.009, cord, 4));
  }
  return parts;
}
