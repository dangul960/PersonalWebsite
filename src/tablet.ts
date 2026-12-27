// The counter tablet: a slow slideshow of the projects, drawn on a canvas.
import * as T from "three";
import { entries } from "./data";
import cardsLogo from "./cards-logo.png";

const HOLD = 5000; // time each project stays up, in ms
const FADE = 600;
const W = 1024, H = 712;

// One look for every project: gold line art on a charcoal tile, taken from HalfLife's app icon.
const GOLD = "#e7b67b", CREAM = "#fff1d8", INK = "#141714", RULE = "#343d34";

// Line logos in a 100 x 100 box. The cup is HalfLife's own; the others are drawn to match it.
const logos: Record<string, string> = {
  // a large dollar sign above a balance climbing over time
  finance: "M16 84L42 66L54 74L84 42 M66 42H84V60 M42 19C38 12 22 13 22 23C22 32 42 28 42 38C42 48 26 49 22 42 M32 7V54",
  halflife: "M24 42H66V56C66 68 58 76 45 76C32 76 24 68 24 56Z M66 46H72C85 46 84 63 66 64 M21 83H79 M33 33C26 26 40 23 34 16 M46 32C38 24 54 20 47 11 M59 33C52 26 66 23 60 16",
};

type C = CanvasRenderingContext2D;

function shape(c: C, path: string, fill: string, stroke = GOLD, width = 3) {
  const p = new Path2D(path);
  c.fillStyle = fill;
  c.fill(p);
  c.strokeStyle = stroke;
  c.lineWidth = width;
  c.stroke(p);
}

// Two-tone marks that need more than a single gold line, in the same 100 x 100 box.
const marks: Record<string, (c: C) => void> = {
  // A king sending a Wi-Fi signal.
  chess: (c) => {
    c.strokeStyle = c.fillStyle = "#54bdff";
    c.lineWidth = 5;
    c.lineCap = "round";
    for (const radius of [12, 23]) {
      c.beginPath();
      c.arc(50, 33, radius, -Math.PI * 0.75, -Math.PI * 0.25);
      c.stroke();
    }
    c.beginPath();
    c.arc(50, 33, 3.5, 0, Math.PI * 2);
    c.fill();
    c.translate(12.5, 14);
    c.fillStyle = CREAM;
    c.fill(new Path2D("M34.5 24H39.5V29H44V34H39.5V38C47 38 50 46 43 53L45 66H29L31 53C24 46 27 38 34.5 38V34H30V29H34.5Z M28 68H46L49 76H25Z"));
  },
  // Sozin I, flat and tilted as if climbing, in the colors of the cafe model.
  rocket: (c) => {
    const fill = (path: string, color: string) => {
      c.fillStyle = color;
      c.fill(new Path2D(path));
    };
    c.translate(50, 50);
    c.rotate(Math.PI / 4);
    fill("M-6 20L-20 37V47L-6 41Z", "#d42c39"); // swept fins
    fill("M6 20L20 37V47L6 41Z", "#eceff1");
    fill("M-6-22H6V42H-6Z", "#46557a"); // airframe, lifted from graphite to show on the tile
    fill("M-6-22C-6-33-3-42 0-47C3-42 6-33 6-22Z", "#54bdff"); // ogive nose
    fill("M-1.7 23L1.7 26V47L-1.7 43Z", "#6bc3ed"); // fin facing the viewer
    fill("M-4 42H4L3 46H-3Z", "#c5c7c5"); // nozzle
  },
};

function block(c: C, x: number, y: number, w: number, h: number, r: number, color: string) {
  c.fillStyle = color;
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
}
function logo(c: C, id: string, x: number, y: number, size: number, art?: HTMLImageElement) {
  block(c, x, y, size, size, size * 0.24, INK);
  c.save();
  if (art) { // supplied artwork fills the tile
    c.clip();
    const pad = size * 0.05;
    if (art.naturalWidth) c.drawImage(art, x + pad, y + pad, size - 2 * pad, size - 2 * pad);
    c.restore();
    return;
  }
  c.translate(x, y);
  c.scale(size / 100, size / 100);
  c.strokeStyle = GOLD;
  c.lineWidth = 5.5;
  c.lineCap = c.lineJoin = "round";
  if (marks[id]) marks[id](c);
  else c.stroke(new Path2D(logos[id]));
  c.restore();
}
// Names too long for one line are split here by hand.
const names: Record<string, string[]> = {
  finance: ["Personal Finance"],
  halflife: ["HalfLife"],
  chess: ["Remote Chess"],
  rocket: ["Sozin I"],
  pokemon: ["Pokémon Card", "Analytics"],
};

export function tablet() {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const c = canvas.getContext("2d")!;
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 4;
  let index = 0, age = 0, previous = -1, mix = 1, dirty = true;
  const slides = Object.keys(names).filter((id) => entries.some((e) => e.id === id));

  const cards = new Image();
  cards.onload = () => { dirty = true; };
  cards.src = cardsLogo;

  // A big logo with the short name underneath.
  function paint(i: number) {
    const id = slides[i];
    block(c, 0, 0, W, H, 0, "#0b1d36");
    logo(c, id, (W - 360) / 2, 44, 360, id === "pokemon" ? cards : undefined);
    c.fillStyle = CREAM;
    c.font = "bold 92px system-ui, sans-serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    const rows = names[id];
    rows.forEach((row, j) => c.fillText(row, W / 2, (rows.length > 1 ? 478 : 522) + j * 100, W - 80));
    slides.forEach((_, j) =>
      block(c, W / 2 + (j - (slides.length - 1) / 2) * 42 - 9, H - 40, 18, 18, 9, j === i ? GOLD : "#ffffff40"));
  }

  let last = performance.now();
  function update(now: number, held: boolean, animated: boolean) {
    const step = Math.min(1100, Math.max(0, now - last));
    last = now;
    if (!slides.length) return;
    if (!held) age += step;
    if (age >= HOLD) {
      previous = index;
      index = (index + 1) % slides.length;
      age = 0;
      mix = 0;
      dirty = true;
    }
    if (mix < 1) {
      mix = animated ? Math.min(1, mix + step / FADE) : 1;
      dirty = true;
    }
    if (!dirty) return;
    dirty = false;
    if (mix < 1 && previous >= 0) {
      paint(previous);
      c.globalAlpha = mix;
      // draw the incoming slide on top of the outgoing one
      paint(index);
      c.globalAlpha = 1;
    } else paint(index);
    texture.needsUpdate = true;
  }
  update(last, true, false);
  return { texture, update, current: () => slides[index] ?? "" };
}
