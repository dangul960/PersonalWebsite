// Hand-lettered chalkboard art. The alphabet is drawn as strokes so it looks
// the same on every device, with no web font to load.
// Keep the chalk menu in the same order as the Projects directory.
const projects = [
  ["Personal Finance", "Platform"],
  ["Remote Chess", "Hardware"],
  ["Pairanoia", "Party Game"],
  ["Pokémon Collection", "Analytics"],
  ["HalfLife", "Caffeine"],
  ["Loominary", "Wardrobe"],
  ["Sozin I", "Rocketry"],
] as const;

// Each glyph sits on a grid 4 units wide and 6 tall. "|" separates strokes.
const glyphs: Record<string, string> = {
  A: "0 6 2 0 4 6|.8 4 3.2 4",
  B: "0 0 0 6|0 0 2.8 0 3.7 .8 3.7 2.1 2.8 2.9 0 3|2.8 2.9 4 3.8 4 5.1 3 6 0 6",
  C: "4 1 3 0 1 0 0 1.3 0 4.7 1 6 3 6 4 5",
  D: "0 0 0 6|0 0 2.4 0 4 1.6 4 4.4 2.4 6 0 6",
  É: "4 0 0 0 0 6 4 6|0 3 3 3|1.6 -1.1 3 -2.1",
  E: "4 0 0 0 0 6 4 6|0 3 3 3",
  F: "4 0 0 0 0 6|0 3 3 3",
  G: "4 1 3 0 1 0 0 1.3 0 4.7 1 6 3 6 4 5 4 3.3 2.2 3.3",
  H: "0 0 0 6|4 0 4 6|0 3 4 3",
  I: "1 0 3 0|2 0 2 6|1 6 3 6",
  J: "4 0 4 4.7 3 6 1 6 0 4.8",
  K: "0 0 0 6|4 0 0 3.6|1.4 2.6 4 6",
  L: "0 0 0 6 4 6",
  M: "0 6 0 0 2 3.2 4 0 4 6",
  N: "0 6 0 0 4 6 4 0",
  O: "1 0 3 0 4 1.3 4 4.7 3 6 1 6 0 4.7 0 1.3 1 0",
  P: "0 6 0 0 3 0 4 .9 4 2.4 3 3.3 0 3.3",
  Q: "1 0 3 0 4 1.3 4 4.7 3 6 1 6 0 4.7 0 1.3 1 0|2.5 4.3 4.3 6.3",
  R: "0 6 0 0 3 0 4 .9 4 2.2 3 3.1 0 3.1|2 3.1 4 6",
  S: "4 .9 3 0 1 0 0 .9 0 2.1 1 2.9 3 3.1 4 4 4 5.1 3 6 1 6 0 5.1",
  T: "0 0 4 0|2 0 2 6",
  U: "0 0 0 4.7 1 6 3 6 4 4.7 4 0",
  V: "0 0 2 6 4 0",
  W: "0 0 1 6 2 2.4 3 6 4 0",
  X: "0 0 4 6|4 0 0 6",
  Y: "0 0 2 3 4 0|2 3 2 6",
  Z: "0 0 4 0 0 6 4 6",
  "0": "1 0 3 0 4 1.3 4 4.7 3 6 1 6 0 4.7 0 1.3 1 0",
  "1": ".8 1.2 2.2 0 2.2 6|.8 6 3.5 6",
  "2": "0 1.2 1 0 3 0 4 1 4 2.2 0 6 4 6",
  "3": "0 .7 1 0 3 0 4 .9 4 2.1 3 3 1.4 3|3 3 4 3.9 4 5.1 3 6 1 6 0 5.3",
  "4": "3 6 3 0 0 4.2 4 4.2",
  "5": "3.8 0 .3 0 0 2.8 2.8 2.6 4 3.7 4 5 3 6 1 6 0 5.2",
  "6": "3.6 .3 2.2 0 .8 1.2 0 3.2 0 4.8 1 6 3 6 4 5 4 3.9 3 2.9 1.2 2.9 0 3.9",
  "7": "0 0 4 0 1.4 6",
  "8": "1 0 3 0 4 .9 4 2.1 3 3 1 3 0 2.1 0 .9 1 0|1 3 0 3.9 0 5.1 1 6 3 6 4 5.1 4 3.9 3 3",
  "9": "4 2.1 2.8 3.1 1 3.1 0 2.1 0 1 1 0 3 0 4 1.2 4 2.8 3.2 4.8 1.8 6 .4 5.7",
  ".": "1.8 5.7 2.1 6",
};

export function drawChalkboard(c: CanvasRenderingContext2D) {
  const W = 1024, H = (1024 * 1.49) / 2.17;
  // A private random sequence keeps the rest of the room unchanged.
  let seed = 37;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const jitter = (n: number) => (rand() - 0.5) * n;

  // Slate, with uneven tone and the hazy swipes left by an eraser.
  c.fillStyle = "#121314";
  c.fillRect(0, 0, W, H);
  function smudge(x: number, y: number, rx: number, ry: number, a: number) {
    c.save();
    c.translate(x, y);
    c.rotate(jitter(0.3));
    c.scale(rx, ry);
    const g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, `rgba(215,218,222,${a})`);
    g.addColorStop(1, "rgba(215,218,222,0)");
    c.fillStyle = g;
    c.fillRect(-1, -1, 2, 2);
    c.restore();
  }
  for (let i = 0; i < 60; i++)
    smudge(rand() * W, rand() * H, 60 + rand() * 220, 15 + rand() * 60, 0.015 + rand() * 0.045);
  for (let i = 0; i < 9000; i++) {
    c.fillStyle = rand() < 0.6 ? `rgba(225,228,232,${rand() * 0.16})` : `rgba(0,0,0,${rand() * 0.25})`;
    c.fillRect(rand() * W, rand() * H, 1 + rand() * 2, 1 + rand() * 1.5);
  }

  // Chalk goes on its own layer so grain can be rubbed out of the strokes only.
  const layer = document.createElement("canvas");
  layer.width = c.canvas.width;
  layer.height = c.canvas.height;
  const k = layer.getContext("2d")!;
  k.setTransform(c.getTransform());
  k.lineCap = k.lineJoin = "round";

  function line(x1: number, y1: number, x2: number, y2: number, width: number, color: string) {
    const steps = Math.max(1, Math.ceil(Math.hypot(x2 - x1, y2 - y1) / 18));
    for (const [alpha, size, spread] of [[0.9, 0.8, 1.6], [0.5, 1, 4], [0.3, 0.35, 8]]) {
      k.globalAlpha = alpha;
      k.strokeStyle = color;
      k.lineWidth = width * size;
      k.beginPath();
      k.moveTo(x1 + jitter(spread), y1 + jitter(spread));
      for (let i = 1; i <= steps; i++)
        k.lineTo(x1 + ((x2 - x1) * i) / steps + jitter(spread), y1 + ((y2 - y1) * i) / steps + jitter(spread));
      k.stroke();
    }
  }
  function path(points: number[], width: number, color: string) {
    for (let i = 0; i + 3 < points.length; i += 2)
      line(points[i], points[i + 1], points[i + 2], points[i + 3], width, color);
  }

  const advance = (ch: string) => (ch === " " ? 3.4 : ch === "." ? 2.6 : ch === "I" ? 4.4 : 5.5);
  const measure = (text: string, size: number) =>
    ([...text.toUpperCase()].reduce((sum, ch) => sum + advance(ch), 0) - 1.5) * (size / 6);
  function write(text: string, x: number, y: number, size: number, width: number, color: string) {
    const unit = size / 6;
    for (const ch of text.toUpperCase()) {
      // Small differences in baseline and tilt give the lettering a human hand.
      const dy = jitter(size * 0.07), tilt = jitter(0.06);
      const shift = ch === "." ? -0.7 : ch === "I" ? -0.5 : 0;
      for (const stroke of glyphs[ch]?.split("|") ?? []) {
        const n = stroke.split(" ").map(Number);
        path(n.map((v, i) => i % 2 ? y + dy + v * unit : x + (v + shift + (3 - n[i + 1]) * tilt) * unit), width, color);
      }
      x += advance(ch) * unit;
    }
  }

  const white = "#f4f4f1", blue = "#6f98e0";
  const title = "Homebrewed Java";
  const titleSize = 820 / measure(title, 1);
  write(title, (W - measure(title, titleSize)) / 2, 68, titleSize, 9, white);
  path([102, 166, 310, 158, 520, 163, 720, 156, 922, 162], 5, blue);

  const sub = "Project Menu";
  const subWidth = measure(sub, 40);
  write(sub, (W - subWidth) / 2, 198, 40, 6, blue);
  for (const side of [-1, 1]) {
    const x = W / 2 + side * (subWidth / 2 + 28);
    path([x, 219, x + side * 92, 217], 5, blue);
  }

  projects.forEach(([name, category], i) => {
    const y = 266 + i * 57, size = 32;
    const right = 952 - measure(category, size);
    write(name, 72, y, size, 5, white);
    write(category, right, y, size, 5, blue);
    for (let x = 72 + measure(name, size) + 25; x < right - 19; x += 24)
      line(x, y + size - 3, x + 3, y + size - 3, 5, blue);
  });

  // Grain: the slate shows through wherever the chalk skipped.
  k.globalCompositeOperation = "destination-out";
  for (let i = 0; i < 70000; i++) {
    k.globalAlpha = 0.25 + rand() * 0.65;
    k.fillRect(rand() * W, rand() * H, 1 + rand() * 1.8, 1 + rand() * 1.4);
  }
  c.save();
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.drawImage(layer, 0, 0);
  c.restore();

  // Dust settled along the bottom edge, and a soft shadow inside the frame.
  for (let i = 0; i < 1400; i++) {
    c.fillStyle = `rgba(235,236,225,${rand() * 0.3})`;
    c.fillRect(rand() * W, H - rand() ** 3 * 34, 1 + rand() * 3, 1 + rand() * 2);
  }
  c.strokeStyle = "rgba(0,0,0,.22)";
  for (const width of [34, 20, 8]) {
    c.lineWidth = width;
    c.strokeRect(0, 0, W, H);
  }
}
