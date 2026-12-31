import * as T from "three";
import { room } from "./room";
import { entries } from "./data";
const duration = 2.8;
export function start(canvas: HTMLCanvasElement, openPanel?: (id: string) => void) {
  const s = new T.Scene(),
    r = new T.WebGLRenderer({ canvas, antialias: true }),
    c = new T.PerspectiveCamera(44, 1, 0.035, 40);
  let petStart = -Infinity;
  const {cat, animate, screen} = room(s),
    v = T.Vector3,
    reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const markers = entries.map((p) => ({
    el: document.getElementById(p.id + "-pin")!,
    point: new v(...p.pos),
  }));
  const openingPan = innerWidth / innerHeight >= 1.4 ? -.043 : -.175;
  let shift = 0,
    startShift = 0,
    w = 0,
    h = 0,
    drag = openingPan,
    pan = openingPan,
    anchor = 0,
    last = "",
    since = 0,
    from = new v(),
    at = new v(),
    look = new v(),
    prev = 0,
    dirty = true;
  let origin = 0, originY = 0, dragged = false,
    held = false, // hovering the counter tablet keeps its slide still
    shown = ""; // the project on the tablet when a press began
  let activePointer: number | null = null;
  let pendingHover: MouseEvent | null = null;
  const surfaces = [canvas, ...markers.map(({el}) => el)];
  for (const surface of surfaces) {
    if (surface !== canvas) {
      surface.draggable = false;
      surface.style.touchAction = 'pinch-zoom';
      surface.style.userSelect = 'none';
    }
    surface.onpointerdown = e => {
      if (!e.isPrimary || e.button !== 0) { dragged = true; return; }
      pendingHover = null;
      activePointer = e.pointerId;
      dragged = shift > 0 || !!location.hash;
      origin = e.clientX;
      originY = e.clientY;
      shown = screen.current();
      anchor = origin - drag * w;
      surface.setPointerCapture(e.pointerId);
    };
    surface.onpointermove = e => {
      if (activePointer !== e.pointerId) return;
      if (!dragged && Math.hypot(e.clientX - origin, e.clientY - originY) < 6) return;
      if (!dragged) clearHover();
      dragged = true;
      if (surface !== canvas) canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = 'grabbing';
      drag = T.MathUtils.clamp((e.clientX - anchor) / w, -0.65, 0.65);
      dirty = true;
    };
    surface.onpointerup = e => {
      if (activePointer !== e.pointerId) return;
      activePointer = null;
      if (!dragged) return;
      clearHover();
      if (e.pointerType === 'mouse') pendingHover = e;
      dirty = true;
    };
    surface.onpointercancel = e => {
      if (activePointer !== e.pointerId) return;
      activePointer = null;
      dragged = true;
      pendingHover = null;
      clearHover();
    };
  }
  // A release can still target the original link before pointer capture transfers.
  window.addEventListener('click', e => {
    if (dragged && e.detail && e.target instanceof Element && e.target.closest('.pin')) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  }, true);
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
    if (fur && fur.distance < best) return "cat";
    const tap = ray.ray.intersectBox(tabletBox, new v());
    return tap && tap.distanceTo(c.position) < best ? "tablet" : id;
  }
  const sizes: Record<string, [number, number, number]> = {
    finance: [0.62, 0.09, 0.98],
    loominary: [0.96, 0.82, 0.42],
    halflife: [0.72, 0.42, 0.67],
    pokemon: [0.57, 0.56, 0.56],
    pairanoia: [0.56, 0.15, 0.54],
    chess: [1.14, 0.28, 1.14],
    rocket: [0.49, 1.85, 0.46],
    projects: [2.18, 1.55, 0.14],
    resume: [1.04, 1.35, 0.16],
  };
  const tabletBox = new T.Box3().setFromCenterAndSize(
    new v(1.23, 1.96, -1.5),
    new v(0.95, 0.7, 0.2),
  );
  canvas.onclick = (e) => {
    if (shift > 0 || location.hash) return;
    if (!dragged && Math.hypot(e.clientX - origin, e.clientY - originY) < 6) {
      let id = hit(e);
      if (id === "cat") {
        const now = performance.now();
        if (now - petStart < duration * 1000) return;
        petStart = now;
        dirty = true;
      } else if (id) {
        const target = id === "tablet" ? shown : id;
        if (openPanel) openPanel(target);
        else location.hash = target;
      }
    }
  };
  canvas.onmousemove = (e) => {
    if (e.buttons || activePointer !== null || shift > 0 || location.hash) return;
    if (pan !== drag) { pendingHover = e; clearHover(); return; }
    pendingHover = null;
    updateHover(e);
  };
  function updateHover(e: MouseEvent) {
    const id = hit(e);
    canvas.style.cursor = id ? "pointer" : "grab";
    held = id === "tablet" && matchMedia("(hover: hover)").matches;
    markers.forEach(({ el }) =>
      el.classList.toggle("hover", el.id === id + "-pin"),
    );
  }
  function clearHover() {
    held = false;
    markers.forEach(({ el }) => el.classList.remove("hover"));
    canvas.style.cursor = "grab";
  }
  canvas.onmouseleave = () => { pendingHover = null; clearHover(); };
  window.addEventListener("resize", () => (dirty = true));
  window.addEventListener("hashchange", () => {
    pendingHover = null;
    activePointer = null;
    clearHover();
    dirty = true;
  });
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
      r.setPixelRatio(Math.min(devicePixelRatio, w < 740 ? Math.min(3, Math.sqrt(3200000 / (w * h))) : 1.6));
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
          3.39,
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
        el.style.setProperty('--pin-x', x + 'px');
        el.style.top = y + "px";
        el.style.visibility =
          x < 21 ||
          x > w - 21 ||
          y < Math.min(65, h * 0.14) ||
          y > h - Math.min(54, h * 0.1)
            ? "hidden"
            : "visible";
      }
    if (pendingHover && pan === drag && !p && !shift) {
      const e = pendingHover;
      pendingHover = null;
      if (document.elementFromPoint(e.clientX, e.clientY) === canvas) updateHover(e);
    }
    const pet = T.MathUtils.clamp((t - petStart) / (1000 * duration), 0, 1);
    animate(reduced.matches ? 0 : t, reduced.matches ? 0 : pet);
    screen.update(t, held, !reduced.matches);
    r.render(s, c);
  }
  canvas.addEventListener("webglcontextlost", () =>
    document.body.classList.add("fallback"),
  );
  frame(performance.now());
}
