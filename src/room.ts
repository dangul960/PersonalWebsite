import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
export function room(s: T.Scene) {
  let seed = 81;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function paint(draw: (c: CanvasRenderingContext2D) => void) {
    const a = document.createElement("canvas");
    a.width = a.height = 1024;
    draw(a.getContext("2d")!);
    const t = new T.CanvasTexture(a);
    t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }
  const oak = paint((c) => {
    c.fillStyle = "#955338";
    c.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 4800; i++) {
      let y = rand() * 1024;
      c.strokeStyle = rand() < 0.5 ? "#ffbf791f" : "#21090526";
      c.lineWidth = rand() * 3;
      c.beginPath();
      for (let x = 0; x <= 1024; x += 16)
        c.lineTo(x, y + 5 * Math.sin(y * 0.04 + x * 0.009) + rand());
      c.stroke();
    }
  });
  const dark = 0x301d1c,
    brass = 0xca8845,
    iron = 0x191b21,
    cream = 0xffe5ba,
    olive = 0x596039;
  type Finish = number | T.Texture | T.Material;
  const mats = new Map<Finish, T.Material>();
  function mesh(
    g: T.BufferGeometry,
    x: number,
    y: number,
    z: number,
    f: Finish,
  ) {
    if (!mats.has(f))
      mats.set(
        f,
        f instanceof T.Material
          ? f
          : new T.MeshStandardMaterial({
              ...(typeof f === "number" ? { color: f } : { map: f }),
              roughness: f === brass ? 0.28 : 0.58,
              metalness: f === brass ? 0.48 : 0,
            }),
      );
    let m = new T.Mesh(g, mats.get(f)!);
    m.position.set(x, y, z);
    s.add(m);
    return m;
  }
  const box = (
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    f: Finish,
    r = 0,
  ) =>
    mesh(
      r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d),
      x,
      y,
      z,
      f,
    );
  const cyl = (
    x: number,
    y: number,
    z: number,
    r: number,
    h: number,
    f: Finish,
    b = r,
  ) => mesh(new T.CylinderGeometry(r, b, h, 32), x, y, z, f);
  function oval(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    f: Finish,
  ) {
    let m = mesh(new T.SphereGeometry(1, 18, 12), x, y, z, f);
    m.scale.set(w, h, d);
    return m;
  }
  const flat = (color: number) => new T.MeshBasicMaterial({ color });
  const bulb = flat(0xffe3a3);
  const glow = paint((c) => {
    let g = c.createRadialGradient(512, 512, 0, 512, 512, 510);
    g.addColorStop(0, "white");
    g.addColorStop(0.32, "#ffffff65");
    g.addColorStop(1, "#ffffff00");
    c.fillStyle = g;
    c.fillRect(0, 0, 1024, 1024);
  });
  function haze(
    x: number,
    y: number,
    z: number,
    size: number,
    color: number,
    opacity: number,
  ) {
    let a = new T.Sprite(
      new T.SpriteMaterial({
        map: glow,
        color,
        opacity,
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
    );
    a.position.set(x, y, z);
    a.scale.setScalar(size);
    s.add(a);
    return a;
  }
  function shade(x: number, y: number, z: number, w: number, d: number) {
    let a = mesh(
      new T.PlaneGeometry(w, d),
      x,
      y,
      z,
      new T.MeshBasicMaterial({
        color: 0x150903,
        map: glow,
        transparent: true,
        depthWrite: false,
        opacity: 0.85,
      }),
    );
    a.rotation.x = -Math.PI / 2;
  }
  function sign(lines: string[], paper = false) {
    return paint((c) => {
      c.fillStyle = paper ? "#fff4de" : "#142c2c";
      c.fillRect(0, 0, 1024, 1024);
      c.strokeStyle = c.fillStyle = paper ? "#37231c" : "#ffdfa1";
      c.lineWidth = 5;
      c.strokeRect(30, 30, 964, 964);
      c.textAlign = "center";
      lines.forEach((l, i) => {
        c.font = i ? "54px monospace" : "italic 104px Georgia";
        c.fillText(l, 512, 167 + (i * 800) / lines.length, 900);
      });
    });
  }
  // Street and masonry
  s.background = new T.Color(0x112647);
  for (let i = 0; i < 25; i++)
    box(0, -0.06, i * 0.44 - 3.5, 13, 0.11, 0.434, oak);
  box(0, 2.9, -3.65, 22, 6, 0.22, 0x442d2f);
  for (let j = 0; j < 22; j++)
    for (let i = 0; i < 21; i++)
      box(
        -2.98 + i * 0.69 + (j % 2) * 0.345,
        j * 0.27,
        -3.51,
        0.668,
        0.25,
        0.09,
        [0x904939, 0x754039, 0x814433, 0x9d5843][Math.floor(rand() * 4)],
        0.014,
      );
  box(-4.38, 2.8, -3.46, 3.05, 5.6, 0.22, iron).visible = false;
  const night = paint((c) => {
    c.fillStyle = "#132c54";
    c.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 9; i++) {
      let x = i * 124,
        y = rand() * 210;
      c.fillStyle = i % 2 ? "#101f38" : "#192845";
      c.fillRect(x, y, 120, 800);
      for (let k = 0; k < 5; k++)
        for (let j = 0; j < 3; j++) {
          c.fillStyle = rand() < 0.24 ? "#e6ac68" : "#254267";
          c.fillRect(x + 12 + j * 36, y + 45 + k * 104, 19, 48);
        }
    }
    c.fillStyle = "#223d59";
    c.fillRect(0, 776, 1024, 248);
    for (let x of [163, 551, 828]) {
      c.fillStyle = "#111c34";
      c.fillRect(x, 468, 10, 335);
      c.shadowBlur = 55;
      c.shadowColor = "#ffb152";
      c.fillStyle = "#ffdb93";
      c.fillRect(x - 9, 443, 28, 45);
      for (let j = 0; j < 55; j++) {
        c.fillStyle = "#ffc38258";
        c.fillRect(x - 26 + rand() * 45, 804 + rand() * 220, rand() * 44, 2);
      }
      c.shadowBlur = 0;
    }
    for (let i = 0; i < 2600; i++) {
      c.fillStyle = "#b5deff46";
      c.fillRect(
        rand() * 1024,
        rand() * 1024,
        1 + rand() * 2,
        rand() ** 5 * 26 + 2,
      );
    }
  });
  const street = new T.MeshBasicMaterial({ map: night });
  box(-4.86, 2.74, -3.39, 3.16, 5.5, 0.04, street);
  box(-5.15, 2.74, 1.1, 0.04, 5.5, 9, street);
  for (let i = 0; i < 7; i++)
    box(-5.05, 2.7, -3.23 + i * 1.42, 0.16, 5.6, 0.12, iron);
  for (let i = 0; i < 3; i++)
    box(-4.98 + i * 0.84, 2.7, -3.27, 0.11, 5.6, 0.16, iron);
  for (let y of [0.95, 3.74, 4.02]) {
    box(-4.18, y, -3.22, 1.94, 0.09, 0.14, iron);
    box(-5, y, 1, 0.18, 0.09, 8.5, iron);
  }
  function plant(x: number, y: number, z: number, k: number) {
    cyl(x, y + 0.21 * k, z, 0.25 * k, 0.42 * k, 0xb35f39, 0.18 * k);
    cyl(x, y + 0.4 * k, z, 0.27 * k, 0.07 * k, 0xd08150);
    for (let i = 0; i < 30; i++) {
      let a = i * 2.4,
        r = rand() * 0.34;
      let l = oval(
        x + k * r * Math.cos(a),
        y + k * (0.95 - r),
        z + k * r * Math.sin(a),
        0.068 * k,
        (0.65 - r * 0.64) * k,
        0.048 * k,
        i % 2 ? 0x456031 : 0x75854a,
      );
      l.rotation.order = "YXZ";
      l.rotation.y = -a;
      l.rotation.z = -r * 3.7;
    }
  }
  plant(-4.24, 0, -2, 1.76);
  plant(-4.38, 0, 3.12, 1.9);
  function bench(x: number, z: number, w: number) {
    box(x, 0.34, z, w, 0.58, 1.06, dark, 0.05);
    for (let i = 0; i < 4; i++)
      box(
        x - w * 0.375 + (i * w) / 4,
        0.698,
        z,
        w / 4 - 0.018,
        0.27,
        1.04,
        olive,
        0.115,
      );
    for (let i = 0; i < 10; i++)
      box(
        x - w / 2 + ((i + 0.5) * w) / 10,
        1.08,
        z - 0.51,
        w / 10,
        0.99,
        0.32,
        olive,
        0.082,
      ).rotation.x = -0.15;
  }
  bench(-2.9, -0.42, 3.68);
  bench(-0.15, 1.72, 3.21);
  for (let x of [-1.28, 0.97])
    box(
      x,
      1.14,
      1.52,
      0.64,
      0.66,
      0.26,
      x < 0 ? 0xa34e26 : 0xb19b68,
      0.125,
    ).rotation.z = 0.2;
  // Library
  box(-1.94, 1.14, -3.17, 2.5, 2.26, 0.55, dark);
  for (let j = 0; j < 3; j++) {
    let y = 0.18 + j * 0.68;
    box(-1.94, y, -2.91, 2.6, 0.08, 0.46, oak);
    for (let i = 0; i < 17; i++) {
      let h = 0.31 + 0.29 * rand(),
        x = -3.06 + i * 0.139;
      box(
        x,
        y + h / 2 + 0.043,
        -2.84,
        0.126,
        h,
        0.25,
        [0x93392d, 0x2d4949, 0xba7a40, 0x657042, 0x483044][
          Math.floor(rand() * 5)
        ],
      );
      box(x, y + 0.16, -2.71, 0.123, 0.018, 0.01, brass);
    }
  }
  box(-1.94, 2.25, -3, 2.65, 0.115, 0.73, oak);
  plant(-2.76, 2.31, -3, 0.8);
  // Turned nose and swept, bevelled fins on a brass museum stand
  const rx = -1.45,
    rz = -2.9,
    red = 0xa4231d,
    silver = 0xc5c7c5;
  cyl(rx, 2.35, rz, 0.335, 0.08, dark, 0.36);
  cyl(rx, 2.397, rz, 0.313, 0.02, brass);
  cyl(rx, 2.47, rz, 0.036, 0.16, iron);
  cyl(rx, 2.56, rz, 0.056, 0.132, iron, 0.086);
  cyl(rx, 3.102, rz, 0.096, 1.055, 0xfff7e4);
  for (let [y, h, f] of [
    [2.65, 0.14, red],
    [2.755, 0.025, iron],
    [3.28, 0.04, red],
    [3.36, 0.073, iron],
    [3.594, 0.061, silver],
  ])
    cyl(rx, y, rz, 0.098, h, f);
  mesh(
    new T.LatheGeometry(
      Array.from(
        { length: 22 },
        (_, i) =>
          new T.Vector2(0.097 * (1 - (i / 21) ** 1.85), (0.452 * i) / 21),
      ),
      48,
    ),
    rx,
    3.625,
    rz,
    red,
  );
  const fin = new T.Shape();
  fin.moveTo(0.084, 0);
  fin.lineTo(0.277, -0.049);
  fin.lineTo(0.26, 0.08);
  fin.lineTo(0.084, 0.39);
  fin.closePath();
  for (let i = 0; i < 4; i++)
    mesh(
      new T.ExtrudeGeometry(fin, {
        depth: 0.018,
        bevelSize: 0.005,
        bevelThickness: 0.005,
        bevelSegments: 2,
      }),
      rx,
      2.59,
      rz,
      red,
    ).rotation.y = 0.47 + (i * Math.PI) / 2;
  for (let i = 0; i < 4; i++)
    box(
      rx + (i - 1.5) * 0.025,
      3.05,
      rz + 0.096,
      0.013,
      0.19 - i * 0.03,
      0.004,
      iron,
    );
  // Bar
  box(3.08, 0.68, -1.68, 5, 1.34, 1, oak);
  for (let i = 0; i < 60; i++)
    box(0.65 + i * 0.082, 0.67, -1.15, 0.045, 1.3, 0.076, dark);
  box(3.08, 1.36, -1.66, 5.24, 0.15, 1.28, oak, 0.05);
  box(3.08, 1.23, -1.09, 5, 0.032, 0.034, bulb);
  for (let [x, y, w, h, t] of [
    [
      1.32,
      2.94,
      2.55,
      1.57,
      sign([
        "Evening Café",
        "—   HOUSE MENU   —",
        "Espresso     3.00",
        "Flat white   4.50",
        "Cortado      4.00",
        "Croissant    3.50",
      ]),
    ],
    [
      4.08,
      2.84,
      1,
      1.34,
      sign(
        [
          "D. Guller",
          "ENGINEERING",
          "────────────",
          "Experience",
          "───────",
          "Education",
          "───────",
        ],
        true,
      ),
    ],
  ] as const) {
    box(x, y, -3.39, w + 0.16, h + 0.16, 0.19, oak, 0.04);
    box(x, y, -3.28, w, h, 0.04, t);
  }
  box(1.6, 1.86, -1.66, 1.36, 0.81, 0.72, 0x697072, 0.1);
  box(1.6, 1.79, -1.29, 1.21, 0.5, 0.1, iron);
  for (let x of [1.28, 1.91]) {
    cyl(x, 1.97, -1.19, 0.136, 0.13, brass);
    box(x + 0.15, 1.91, -1.14, 0.34, 0.05, 0.06, iron);
    cyl(x, 1.61, -1.2, 0.134, 0.2, cream, 0.084);
    cyl(x, 2.36, -1.56, 0.12, 0.2, cream);
  }
  plant(4.94, 1.44, -1.55, 0.82);
  box(3.68, 1.56, -1.39, 0.82, 0.23, 0.51, 0x802521, 0.095);
  cyl(3.68, 1.68, -1.32, 0.177, 0.03, brass);
  for (let i = 0; i < 10; i++)
    cyl(
      3.68 + 0.131 * Math.cos(i * 0.628),
      1.698,
      -1.32 + 0.131 * Math.sin(i * 0.628),
      0.023,
      0.01,
      iron,
    );
  box(3.68, 1.91, -1.53, 0.83, 0.132, 0.15, iron, 0.066);
  for (let x of [3.34, 4.02]) cyl(x, 1.84, -1.53, 0.106, 0.21, iron, 0.141);
  // Pendant lights
  s.add(new T.HemisphereLight(0xffe3cf, 0xa97b86, 0.83));
  for (let [x, y, z] of [
    [-3.48, 3.52, 0.14],
    [-0.15, 3.99, 2.54],
    [3.18, 3.88, 1.22],
    [1.44, 5.65, -2.3],
  ]) {
    cyl(x, y + 1.56, z, 0.017, 3, iron);
    cyl(x, y + 0.24, z, 0.098, 0.26, brass);
    cyl(x, y, z, 0.13, 0.36, 0x35403a, 0.47);
    cyl(x, y - 0.18, z, 0.476, 0.047, brass);
    oval(x, y - 0.202, z, 0.438, 0.079, 0.438, bulb);
    haze(x, y - 0.31, z, 2.2, 0xffa243, 0.44);
    let l = new T.PointLight(0xffbc78, 10, 6);
    l.position.set(x, y - 0.48, z);
    s.add(l);
  }
  let sky = new T.DirectionalLight(0x97bcff, 1.12);
  sky.position.set(-5, 4, 2);
  s.add(sky);
  for (let [x, z, w, d, y] of [
    [-0.31, 2.96, 3.35, 1.58, 1],
    [-3, 0.84, 2, 1.26, 1.08],
  ]) {
    shade(x, 0.006, z, w * 1.65, d * 1.8);
    box(x, y - 0.084, z, w, 0.16, d, oak, 0.068);
    box(x, y - 0.169, z, w - 0.12, 0.029, d - 0.12, brass);
    for (let a of [-1, 1]) {
      cyl(x + a * w * 0.32, y / 2 - 0.08, z, 0.067, y - 0.16, iron);
      cyl(x + a * w * 0.32, 0.046, z, 0.338, 0.09, iron, 0.42);
    }
  }
  box(-0.59, 1.022, 3, 0.62, 0.044, 0.99, 0x50291c, 0.021);
  box(
    -0.59,
    1.048,
    3,
    0.507,
    0.01,
    0.89,
    sign(
      [
        "Evening Café",
        "TABLE  04",
        "Flat white   4.50",
        "Croissant    3.50",
        "────────────────",
        "Subtotal     8.00",
        "Tax          0.80",
        "TOTAL       $8.80",
        "Thank you!",
      ],
      true,
    ),
  ).rotation.y = -0.06;
  shade(0.53, 1.004, 2.8, 1.26, 1);
  cyl(0.53, 1.032, 2.8, 0.372, 0.057, cream, 0.28);
  cyl(0.53, 1.21, 2.8, 0.242, 0.317, cream, 0.152);
  cyl(0.53, 1.37, 2.8, 0.225, 0.009, 0x99451d);
  mesh(new T.TorusGeometry(0.127, 0.032, 12, 32), 0.765, 1.232, 2.8, cream);
  for (let i = 0; i < 5; i++)
    oval(0.53, 1.378, 2.72 + i * 0.034, 0.11 - i * 0.016, 0.005, 0.029, cream);
  const steam = Array.from({ length: 12 }, () =>
    haze(0.53, 1.44, 2.8, 0.2, 0xffedda, 0.12),
  );
  box(-1.48, 1.045, 2.68, 0.63, 0.083, 0.79, 0x214141, 0.035).rotation.y = 0.15;
  box(
    -1.48,
    1.09,
    2.68,
    0.57,
    0.01,
    0.73,
    sign(["Field notes", "✦", "D. GULLER"]),
  ).rotation.y = 0.15;
  cyl(-1.9, 1.022, 2.75, 0.023, 0.67, brass).rotation.x = 1.57;
  // Reading table and collectible
  shade(2.88, 0.01, 1.43, 2.45, 1.99);
  cyl(2.88, 0.07, 1.43, 0.39, 0.13, iron, 0.58);
  cyl(2.88, 0.61, 1.43, 0.081, 1.07, iron);
  cyl(2.88, 0.99, 1.43, 0.94, 0.048, brass);
  cyl(2.88, 1.06, 1.43, 0.965, 0.12, oak);
  for (let [y, a, f] of [
    [1.16, 0.06, 0x3b5146],
    [1.244, -0.11, 0x853829],
  ]) {
    for (let dy of [-0.035, 0.035])
      box(2.57, y + dy, 1.5, 0.73, 0.015, 0.57, f, 0.006).rotation.y = a;
    box(2.57, y, 1.5, 0.7, 0.06, 0.54, cream).rotation.y = a;
  }
  plant(3.27, 1.12, 1.19, 0.73);
  const px = 2.56,
    py = 1.52,
    pz = 1.5;
  shade(px, 1.292, pz, 0.65, 0.54);
  const shell = new T.MeshStandardMaterial({
    color: 0xdb1e21,
    roughness: 0.22,
  });
  for (let i = 0; i < 2; i++)
    mesh(
      new T.SphereGeometry(
        0.238,
        48,
        24,
        0,
        Math.PI * 2,
        i ? Math.PI / 2 + 0.085 : 0,
        Math.PI / 2 - 0.085,
      ),
      px,
      py,
      pz,
      i ? 0xfff8ee : shell,
    );
  cyl(px, py, pz, 0.238, 0.043, iron);
  for (let [size, z, f] of [
    [0.084, 0.23, iron],
    [0.059, 0.249, 0xffffff],
    [0.043, 0.258, cream],
  ])
    cyl(px, py, pz + z, size, 0.022, f).rotation.x = Math.PI / 2;
  box(-3, 1.103, 0.84, 1.14, 0.045, 1.14, dark);
  for (let i = 0; i < 8; i++)
    for (let j = 0; j < 8; j++) {
      let x = -3.455 + i * 0.13,
        z = 0.385 + j * 0.13;
      box(x, 1.133, z, 0.13, 0.017, 0.13, (i + j) % 2 ? cream : dark);
      if (j < 2 || j > 5) {
        let f = j < 2 ? iron : cream,
          h = j === 1 || j === 6 ? 0.104 : 0.168;
        cyl(x, 1.15 + h / 2, z, 0.023, h, f, 0.051);
        oval(x, 1.15 + h, z, 0.041, 0.041, 0.041, f);
      }
    }
  for (let x of [1, 2.42, 3.84]) {
    cyl(x, 0.58, -0.45, 0.049, 1.12, iron);
    cyl(x, 0.04, -0.45, 0.24, 0.066, iron);
    cyl(x, 1.1, -0.45, 0.309, 0.146, olive);
    cyl(x, 0.51, -0.45, 0.19, 0.031, brass);
  }
  shade(-3, 1.084, 0.84, 2, 1.4);
  shade(-1.5, 1.006, 2.68, 1.23, 1.43);
  shade(-0.59, 1.006, 3, 1.33, 1.65);

  shade(3.68, 1.439, -1.39, 1.68, 0.92);
  shade(1.6, 1.439, -1.68, 2.5, 1.5);
  shade(-2.9, 0.01, -0.33, 6.4, 3.2);
  shade(0, 0.01, 1.72, 6, 3);
  for (let i = 0; i < 4; i++) {
    box(5.91, 2 + i * 0.72, -3.1, 2.1, 0.088, 0.6, oak);
    for (let j = 0; j < 6; j++) {
      let x = 5.14 + j * 0.29,
        y = 2.26 + i * 0.72;
      cyl(x, y, -3.06, 0.124, 0.41, j % 2 ? olive : dark);
      cyl(x, y + 0.218, -3.06, 0.13, 0.05, brass);
      box(x, y, -2.94, 0.122, 0.141, 0.01, cream);
    }
  }
  plant(4.67, 0, 2.55, 1.8);
  plant(-3.66, 0, 3.9, 1.7);
  // Batch static surfaces by finish
  for (const mat of mats.values()) {
    const list = s.children.filter(
      (a): a is T.Mesh =>
        a instanceof T.Mesh && a.material === mat && a.visible,
    );
    if (list.length < 2) continue;
    const geo = list.map((a) => {
      a.updateMatrix();
      let g = a.geometry.index ? a.geometry.toNonIndexed() : a.geometry;
      return g.applyMatrix4(a.matrix);
    });
    s.remove(...list);
    s.add(new T.Mesh(mergeGeometries(geo), mat));
  }
  return (time: number) =>
    steam.forEach((a, i) => {
      let t = (i / 12 + time * 0.00032) % 1;
      a.position.y = 1.4 + t * 0.68;
      a.position.x = 0.53 + Math.sin(t * 8 + time * 0.001) * 0.072;
      a.material.opacity = 0.16 * (1 - t);
      a.scale.setScalar(0.14 + t * 0.24);
    });
}
