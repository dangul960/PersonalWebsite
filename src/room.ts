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
    box(0.85, -0.06, i * 0.44 - 3.5, 11.95, 0.11, 0.434, oak);
  box(1.72, 2.9, -3.65, 10.04, 6, 0.22, 0x442d2f);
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
  // The street sits beyond the glass so lamps and windows move at different rates.
  const blue = flat(0x101c32),
    roof = flat(0x10182a),
    sill = flat(0x304362);
  const panes = [
    0x30456b, 0x162843, 0x253859, 0x536c91, 0xd39964, 0xffcb87,
  ].map(flat);
  box(-9, -0.14, -5, 25, 0.2, 32, flat(0x1b3251));
  function townhouse(x: number, z: number, side: boolean) {
    const face = (
      u: number,
      y: number,
      d: number,
      w: number,
      h: number,
      b: number,
      f: Finish,
    ) =>
      side
        ? box(x + d, y, z + u, b, h, w, f)
        : box(x + u, y, z + d, w, h, b, f);
    face(0, 4, 0, 3.96, 9, 0.48, rand() > 0.5 ? blue : flat(0x1d2c48));
    for (let k = 0; k < 4; k++) {
      const y = 1.27 + k * 2.1;
      face(0, y + 0.91, 0.3, 4, 0.078, 0.23, roof);
      for (let u of [-1.24, 0, 1.24]) {
        face(u, y, 0.29, 0.9, 1.5, 0.08, roof);
        const glass =
          panes[
            rand() < 0.28 ? 4 + Math.floor(rand() * 2) : Math.floor(rand() * 4)
          ];
        face(u, y, 0.35, 0.72, 1.31, 0.04, glass);
        face(u, y + 0.26, 0.39, 0.79, 0.052, 0.04, blue);
        face(u, y, 0.39, 0.045, 1.33, 0.04, blue);
        face(u, y - 0.76, 0.39, 1.02, 0.085, 0.3, sill);
        if (glass === panes[5])
          face(u, y + 0.48, 0.41, 0.73, 0.39, 0.04, panes[4]);
      }
    }
    face(0, 2.14, 0.66, 3.85, 0.12, 0.91, blue).rotation[side ? "z" : "x"] =
      side ? -0.25 : 0.25;
  }
  for (let i = 0; i < 6; i++) townhouse(-11, -12 + 4 * i, true);
  for (let i = 0; i < 5; i++) townhouse(-9 + i * 4, -13, false);
  const reflections = paint((c) => {
    for (let i = 0; i < 1600; i++) {
      c.fillStyle = "rgba(255,186,103," + rand() * 0.38 + ")";
      const y = rand() * 1024,
        w = rand() * Math.max(0, 490 - y * 0.44);
      c.fillRect(512 - w * 0.5 + (rand() - 0.5) * 170, y, w, 1 + rand() * 5);
    }
  });
  for (const [x, z] of [
    [-6.2, 2.3],
    [-6.7, -2.35],
    [-6.31, -6.28],
    [-4.25, -9.1],
  ]) {
    cyl(x, 1.39, z, 0.045, 2.9, roof, 0.087);
    cyl(x, 0.28, z, 0.12, 0.67, roof, 0.17);
    cyl(x, 2.92, z, 0.161, 0.46, bulb, 0.107);
    cyl(x, 3.24, z, 0.026, 0.21, roof, 0.224);
    cyl(x, 2.69, z, 0.16, 0.073, roof);
    haze(x, 2.91, z, 2.55, 0xffac57, 0.72);
    haze(x, 2.91, z, 0.9, 0xffffc7, 0.64);
    mesh(
      new T.PlaneGeometry(2.2, 5.5),
      x,
      -0.025,
      z + 2,
      new T.MeshBasicMaterial({
        map: reflections,
        transparent: true,
        depthWrite: false,
      }),
    ).rotation.x = -Math.PI / 2;
  }
  const rainMap = paint((c) => {
    for (let i = 0; i < 1550; i++) {
      let x = rand() * 1024,
        y = rand() * 1024;
      c.fillStyle = "rgba(185,215,255," + (0.08 + rand() * 0.26) + ")";
      c.fillRect(x, y, 1.2 + rand(), rand() ** 8 * 40 + 2);
    }
  });
  rainMap.wrapT = T.RepeatWrapping;
  const glass = new T.MeshBasicMaterial({
    map: rainMap,
    transparent: true,
    depthWrite: false,
    opacity: 0.66,
    side: T.DoubleSide,
  });
  mesh(new T.PlaneGeometry(1.85, 5.75), -4.21, 2.74, -3.38, glass);
  mesh(new T.PlaneGeometry(12, 5.75), -5.13, 2.74, 2.5, glass).rotation.y =
    Math.PI / 2;
  const drops = new Float32Array(420 * 6);
  for (let i = 0; i < drops.length; i += 6) {
    const x = -5.3 - rand() * 4,
      y = rand() * 6,
      z = -10 + rand() * 17;
    drops.set([x, y, z, x + 0.013, y - 0.11 - rand() * 0.13, z], i);
  }
  const rainfall = new T.LineSegments(
    new T.BufferGeometry().setAttribute(
      "position",
      new T.BufferAttribute(drops, 3),
    ),
    new T.LineBasicMaterial({
      color: 0xb7dfff,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
    }),
  );
  s.add(rainfall);
  // Ceiling, window ledges and the paneled return wall close the edges of the set.
  box(0.87, 5.52, 2.45, 12, 0.2, 12, 0x372324);
  box(6.76, 2.7, 2.42, 0.18, 5.6, 12, 0x384333);
  for (let i = 0; i < 14; i++) {
    box(6.62, 2.7, -3.4 + i * 0.87, 0.09, 5.4, 0.056, dark);
    box(0.86, 5.34, -3.4 + i * 0.87, 11.94, 0.17, 0.13, dark);
  }
  for (let y of [0.12, 1.25, 4.55]) box(6.58, y, 2.42, 0.16, 0.13, 12, oak);
  box(-5.07, 0.46, 2.43, 0.18, 0.96, 12, dark);
  box(-5, 0.975, 2.43, 0.42, 0.085, 12, oak);
  box(-4.17, 0.46, -3.31, 1.88, 0.96, 0.17, dark);
  box(-4.17, 0.975, -3.23, 1.88, 0.085, 0.42, oak);
  for (let i = 0; i < 9; i++)
    box(-5.05, 2.7, -3.23 + i * 1.42, 0.16, 5.6, 0.12, iron);
  for (let i = 0; i < 3; i++)
    box(-4.98 + i * 0.84, 2.7, -3.27, 0.11, 5.6, 0.16, iron);
  for (let y of [0.95, 3.74, 4.02]) {
    box(-4.18, y, -3.22, 1.94, 0.09, 0.14, iron);
    box(-5, y, 2.43, 0.18, 0.09, 12, iron);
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
  plant(-4.51, 0, 2.29, 1.18);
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
  // A curled ginger cat on the reading chair. Keep moving parts out of the static batch.
  const cat = new T.Group(),
    head = new T.Group();
  s.add(cat);
  cat.position.set(4.58, 1.01, 3.13);
  cat.rotation.y = -0.42;
  cat.add(head);
  head.position.set(-0.32, 0.234, 0.196);
  head.rotation.z = -0.16;
  const fur = 0xda813e,
    tabby = 0x8b421f,
    bib = 0xffdfaf;
  function tuft(
    parent: T.Group,
    x: number,
    y: number,
    z: number,
    a: number,
    b: number,
    d: number,
    f: Finish,
  ) {
    const part = oval(x, y, z, a, b, d, f);
    parent.add(part);
    return part;
  }
  function stroke(parent: T.Group, pts: number[][], width: number, f: Finish) {
    const curve = new T.CatmullRomCurve3(
      pts.map(([x, y, z]) => new T.Vector3(x, y, z)),
    );
    const m = mesh(new T.TubeGeometry(curve, 20, width, 8, false), 0, 0, 0, f);
    parent.add(m);
    return m;
  }
  const back = new T.Group();
  cat.add(back);
  tuft(back, 0.12, 0.25, -0.076, 0.57, 0.333, 0.417, fur);
  for (let i = 0; i < 3; i++) {
    const x = 0.08 + i * 0.133;
    stroke(
      back,
      [
        [x - 0.08, 0.484, -0.28],
        [x, 0.58 - i * i * 0.006, -0.075],
        [x + 0.062, 0.532 - i * i * 0.012, 0.12],
        [x + 0.08, 0.46 - i * i * 0.012, 0.215],
      ],
      0.024,
      tabby,
    );
  }
  tuft(head, 0, 0, 0, 0.308, 0.246, 0.25, fur);
  for (let a of [-1, 1]) {
    const ear = new T.Group();
    head.add(ear);
    ear.position.set(0.192 * a, 0.219, 0);
    ear.rotation.z = -a * 0.31;
    const tip = mesh(new T.ConeGeometry(0.134, 0.292, 12), 0, 0, 0, fur);
    tip.scale.z = 0.68;
    ear.add(tip);
    const inner = mesh(
      new T.ConeGeometry(0.084, 0.192, 12),
      0,
      0.004,
      0.045,
      0xd58074,
    );
    inner.scale.z = 0.43;
    ear.add(inner);
    tuft(head, a * 0.067, -0.071, 0.228, 0.092, 0.069, 0.047, bib);
    stroke(
      head,
      [
        [a * 0.05, 0.02, 0.245],
        [a * 0.112, 0.001, 0.236],
        [a * 0.179, 0.035, 0.203],
      ],
      0.011,
      0x341e21,
    );
    tuft(cat, -0.37 + a * 0.109, 0.065, 0.396, 0.128, 0.072, 0.129, bib);
    for (let i = 0; i < 3; i++)
      stroke(
        head,
        [
          [a * 0.1, -0.068 - i * 0.018, 0.262],
          [a * 0.22, -0.058 - i * 0.026, 0.26],
          [a * 0.36, -0.04 - i * 0.045, 0.222],
        ],
        0.0028,
        bib,
      );
  }
  tuft(head, 0, -0.044, 0.277, 0.032, 0.022, 0.019, 0x763c37);
  for (let i = -1; i <= 1; i++)
    tuft(head, 0.064 * i, 0.165, 0.181, 0.017, 0.081, 0.017, tabby).rotation.x =
      -0.76;
  stroke(
    cat,
    [
      [0.53, 0.22, -0.12],
      [0.636, 0.19, 0.17],
      [0.49, 0.118, 0.394],
      [0.207, 0.108, 0.475],
      [-0.012, 0.12, 0.432],
    ],
    0.102,
    fur,
  );
  const tail = tuft(cat, -0.05, 0.12, 0.43, 0.139, 0.104, 0.106, bib);
  const seat = new T.Group();
  s.add(seat);
  seat.position.copy(cat.position);
  seat.rotation.y = cat.rotation.y;
  seat.add(
    box(0, -0.175, 0, 1.85, 0.35, 1.5, olive, 0.165),
    box(0, 0.134, -0.675, 1.91, 1.28, 0.32, olive, 0.15),
  );
  for (let a of [-1, 1]) {
    seat.add(box(a * 0.92, -0.03, 0, 0.23, 0.61, 1.53, olive, 0.108));
    for (let z of [-0.52, 0.52])
      seat.add(cyl(a * 0.74, -0.654, z, 0.083, 0.72, dark, 0.064));
  }
  for (let i = -2; i <= 2; i++)
    seat.add(oval(0.313 * i, 0.48, -0.516, 0.034, 0.034, 0.02, 0x353c24));
  shade(4.58, 1.018, 3.13, 1.94, 1.47);
  shade(4.58, 0.006, 3.13, 3.6, 2.5);
  plant(5.95, 0, 0.18, 2.07);
  cyl(5.62, 1.51, 2.1, 0.035, 2.99, brass);
  cyl(5.62, 0.069, 2.1, 0.341, 0.12, dark);
  cyl(
    5.62,
    2.93,
    2.1,
    0.31,
    0.62,
    new T.MeshStandardMaterial({ color: 0xe5984e, emissive: 0xae5a22 }),
    0.474,
  );
  cyl(5.62, 2.62, 2.1, 0.477, 0.043, bulb);
  const lamp = new T.PointLight(0xffbd74, 7, 5);
  lamp.position.set(5.55, 2.49, 2.21);
  s.add(lamp);
  haze(5.62, 2.53, 2.1, 1.62, 0xffb862, 0.35);
  // Occasional passing headlights and their reflection in the wet street.
  const passing = new T.Group();
  s.add(passing);
  for (let dx of [-0.48, 0.48]) {
    passing.add(
      oval(dx, 0.58, 0.01, 0.14, 0.075, 0.067, flat(0xffdfb3)),
      haze(dx, 0.58, 0, 1.36, 0xffdfbd, 0.87),
    );
    passing.add(
      mesh(
        new T.PlaneGeometry(1.31, 3.2),
        dx,
        -0.012,
        1.48,
        new T.MeshBasicMaterial({
          map: reflections,
          transparent: true,
          depthWrite: false,
          opacity: 0.84,
        }),
      ),
    );
    passing.children.at(-1)!.rotation.x = -Math.PI / 2;
  }
  passing.add(
    box(0, 0.61, -1.49, 1.58, 0.54, 2.96, roof, 0.18),
    box(0, 1, -1.75, 1.42, 0.48, 1.54, blue, 0.21),
  );

  plant(-4.56, 0, 4.02, 0.89);
  // Brass clock above the reading chair, set to café time.
  const clock = new T.Group();
  s.add(clock);
  clock.position.set(6.49, 3.35, 2.26);
  clock.rotation.y = -Math.PI / 2;
  for (const [radius, depth, f] of [
    [0.79, 0, dark],
    [0.742, 0.069, brass],
    [0.69, 0.098, cream],
  ]) {
    const disk = cyl(0, 0, depth, radius, 0.086, f);
    disk.rotation.x = Math.PI / 2;
    clock.add(disk);
  }
  for (let i = 0; i < 60; i++) {
    let angle = (i * Math.PI) / 30;
    const tick = box(
      0.588 * Math.sin(angle),
      0.588 * Math.cos(angle),
      0.148,
      i % 5 ? 0.009 : 0.031,
      i % 5 ? 0.046 : 0.117,
      0.008,
      iron,
    );
    tick.rotation.z = -angle;
    clock.add(tick);
  }
  const hands = [0.33, 0.5, 0.55].map((length, i) => {
    const pivot = new T.Group();
    clock.add(pivot);
    pivot.add(
      box(
        0,
        length * 0.4,
        0.16 + i * 0.014,
        i === 2 ? 0.012 : 0.036,
        length * 1.2,
        0.014,
        i === 2 ? 0xba301a : dark,
      ),
    );
    return pivot;
  });
  clock.add(oval(0, 0, 0.204, 0.047, 0.047, 0.024, brass));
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
  return (time: number) => {
    const sec = time * 0.001;
    const seconds = 9 * 3600 + 38 * 60 + sec;
    hands.forEach(
      (hand, i) =>
        (hand.rotation.z = (-Math.PI * 2 * seconds) / [43200, 3600, 60][i]),
    );
    rainMap.offset.y = sec * 0.025;
    for (let i = 1; i < drops.length; i += 6) {
      const y = 6 - ((sec * (2.6 + (i % 17) * 0.112) + i * 0.754) % 6);
      drops[i] = y;
      drops[i + 3] = y - 0.137;
    }
    rainfall.geometry.attributes.position.needsUpdate = true;
    passing.position.set(-8.23, 0, -12 + ((sec + 2) % 26) * 2.75);
    passing.visible = passing.position.z < 11;
    const breath = Math.sin(sec * 1.69);
    back.scale.y = 1 + 0.034 * breath;
    head.position.y = 0.234 + 0.006 * breath;
    head.rotation.z = -0.16 + 0.011 * breath;
    tail.position.y =
      0.12 +
      0.042 *
        Math.pow(Math.max(0, Math.cos(sec * 0.72)), 12) *
        (0.5 + 0.5 * Math.sin(sec * 9));
    lamp.intensity = 7 + 0.07 * Math.sin(sec * 1.38);

    steam.forEach((a, i) => {
      let t = (i / 12 + time * 0.00032) % 1;
      a.position.y = 1.4 + t * 0.68;
      a.position.x = 0.53 + Math.sin(t * 8 + time * 0.001) * 0.072;
      a.material.opacity = 0.25 * (1 - t);
      a.scale.setScalar(0.14 + t * 0.24);
    });
  };
}
