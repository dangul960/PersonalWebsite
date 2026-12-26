import * as T from "three";
import { room } from "./room";
import { entries } from "./data";
const duration = 2.8;
let context: AudioContext | undefined;
let rumble: AudioBuffer | undefined;

// Irregular pulses through two damped resonances, with a softer inhale.
async function purr() {
  const ctx = context ??= new AudioContext();
  await ctx.resume();
  if (!rumble) {
    const rate = ctx.sampleRate;
    rumble = ctx.createBuffer(1, Math.floor(duration * rate), rate);
    const samples = rumble.getChannelData(0);
    let phase = 0, air = 0;
    for (let i = 0; i < samples.length; i++) {
      const t = i / rate;
      const breath = Math.sin(t * 2 * Math.PI / duration);
      phase += (24 + 1.6 * breath + .4 * Math.sin(16 * t)) / rate;
      const pulse = (phase % 1) / 25;
      air += .072 * (Math.random() * 2 - 1 - air);
      const voice = Math.sin(2*Math.PI*126*pulse) + .45*Math.sin(2*Math.PI*238*pulse);
      const envelope = Math.min(1,t*5,(duration-t)*3) * (.38+.62*Math.abs(breath));
      samples[i] = envelope * (.15 * (voice + air*3) * Math.exp(-95*pulse) + .035*air);
    }
  }
  const source = ctx.createBufferSource();
  source.buffer = rumble;
  source.connect(ctx.destination);
  source.start();
}
export function start(canvas: HTMLCanvasElement) {
  const s = new T.Scene(),
    r = new T.WebGLRenderer({ canvas, antialias: true }),
    c = new T.PerspectiveCamera(44, 1, 0.035, 40);
  let petStart = -Infinity;
  const {cat, animate} = room(s),
    v = T.Vector3,
    reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const markers = entries.map((p) => ({
    el: document.getElementById(p.id + "-pin")!,
    point: new v(...p.pos),
  }));
  let shift = 0,
    startShift = 0,
    w = 0,
    h = 0,
    drag = -0.14,
    pan = -0.14,
    anchor = 0,
    last = "",
    since = 0,
    from = new v(),
    at = new v(),
    look = new v(),
    prev = 0,
    dirty = true;
  let origin = 0;
  canvas.onpointerdown = (e) => {
    origin = e.clientX;
    anchor = e.clientX - drag * w;
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    if (canvas.hasPointerCapture(e.pointerId)) {
      drag = T.MathUtils.clamp((e.clientX - anchor) / w, -0.65, 0.65);
      dirty = true;
    }
  };
  // Pick the nearest object volume outside the central keyboard link.
  const ray = new T.Raycaster();
  function hit(e: MouseEvent) {
    ray.setFromCamera(
      new T.Vector2((e.clientX / w) * 2 - 1, 1 - (e.clientY / h) * 2),
      c,
    );
    let best = Infinity,
      id = "";
    for (const p of entries) {
      const bounds = new v(...(sizes[p.id] || ([0.65, 0.45, 0.64] as const)));
      const b = new T.Box3().setFromCenterAndSize(new v(...p.pos), bounds);
      const point = ray.ray.intersectBox(b, new v());
      if (point && point.distanceTo(c.position) < best) {
        best = point.distanceTo(c.position);
        id = p.id;
      }
    }
    const fur = ray.intersectObject(cat, true)[0];
    return fur && fur.distance < best ? "cat" : id;
  }
  const sizes: Record<string, [number, number, number]> = {
    finance: [0.62, 0.09, 0.98],
    halflife: [0.72, 0.42, 0.67],
    pokemon: [0.57, 0.56, 0.56],
    chess: [1.14, 0.28, 1.14],
    rocket: [0.49, 1.85, 0.46],
    projects: [2.18, 1.55, 0.14],
    resume: [1.04, 1.35, 0.16],
  };
  canvas.onclick = (e) => {
    if (Math.abs(e.clientX - origin) < 6) {
      let id = hit(e);
      if (id === "cat") {
        const now = performance.now();
        if (now - petStart < duration * 1000) return;
        petStart = now;
        dirty = true;
        void purr().catch(() => {});
      } else if (id) location.hash = id;
    }
  };
  canvas.onmousemove = (e) => {
    if (e.buttons) return;
    const id = hit(e);
    canvas.style.cursor = id ? "pointer" : "grab";
    markers.forEach(({ el }) =>
      el.classList.toggle("hover", el.id === id + "-pin"),
    );
  };
  canvas.onmouseleave = () =>
    markers.forEach(({ el }) => el.classList.remove("hover"));
  window.addEventListener("resize", () => (dirty = true));
  window.addEventListener("hashchange", () => (dirty = true));
  function frame(t: number) {
    requestAnimationFrame(frame);
    if (
      !dirty &&
      t - since > 1100 &&
      (reduced.matches ? t - prev < 1000 : t - prev < (pan === drag ? 32 : 15))
    )
      return;
    const dt = Math.min(0.1, (t - prev) / 1000);
    pan = reduced.matches ? drag : T.MathUtils.damp(pan, drag, 16, dt);
    if (Math.abs(pan - drag) < 0.0001) pan = drag;
    prev = t;
    dirty = false;
    if (w !== innerWidth || h !== innerHeight) {
      w = innerWidth;
      h = innerHeight;
      r.setPixelRatio(Math.min(devicePixelRatio, 1.6));
      r.setSize(w, h);
      c.aspect = w / h;
      c.updateProjectionMatrix();
    }
    let p = entries.find((a) => a.id === location.hash.slice(1)),
      id = p?.id || "home",
      mobile = w < 740;
    if (id !== last) {
      startShift = shift;
      since = last && !reduced.matches ? t : -2000;
      from.copy(c.position);
      at.copy(look);
      last = id;
    }
    const narrow = w / h < 1.4;
    const sweep = narrow ? (pan < 0 ? 6.84 : 7.12) : pan < 0 ? 3.52 : 2.78;
    let focus = p ? new v(...p.pos) : new v(-pan * sweep, 1.95, 0);
    let dest = p
      ? focus.clone().add(new v(...p.view))
      : new v(
          narrow ? -pan * (pan > 0 ? 3.55 : sweep) : pan * 1.35,
          3.03,
          narrow ? 9.24 : 8.45,
        );
    c.clearViewOffset();
    let u = T.MathUtils.smootherstep(t - since, 0, 900);
    shift = T.MathUtils.lerp(startShift, p ? 1 : 0, u);
    c.zoom = T.MathUtils.lerp(
      T.MathUtils.clamp(c.aspect / 1.93, 1, 1.065),
      mobile ? 0.68 : 1,
      shift,
    );
    c.setViewOffset(
      w,
      h,
      mobile ? 0 : w * 0.19 * shift,
      mobile ? h * 0.236 * shift : 0,
      w,
      h,
    );
    c.position.lerpVectors(from, dest, u);
    look.lerpVectors(at, focus, u);
    c.lookAt(look);
    c.updateMatrixWorld();
    if (!p)
      for (let { el, point } of markers) {
        let a = point.clone().project(c);
        let x = ((1 + a.x) * w) / 2,
          y = ((1 - a.y) * h) / 2;
        el.style.left = x + "px";
        el.style.top = y + "px";
        el.style.visibility =
          x < 21 ||
          x > w - 21 ||
          y < Math.min(65, h * 0.14) ||
          y > h - Math.min(54, h * 0.1)
            ? "hidden"
            : "visible";
      }
    const pet = T.MathUtils.clamp((t - petStart) / (1000 * duration), 0, 1);
    animate(reduced.matches ? 0 : t, reduced.matches ? 0 : pet);
    r.render(s, c);
  }
  canvas.addEventListener("webglcontextlost", () =>
    document.body.classList.add("fallback"),
  );
  frame(performance.now());
}
