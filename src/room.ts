import { resumeX } from "./data";
import { tablet } from "./tablet";
import { drawChalkboard } from "./chalkboard";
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
    navy = 0x284e82;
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
  const award = paint(c => {
    c.scale(1,1/1.34);
    c.fillStyle="#fff1ce";
    c.fillRect(0,0,1024,1373);
    const ink="#191e29", rust="#983d21";
    c.strokeStyle=c.fillStyle=ink;
    c.lineWidth=9;
    c.strokeRect(32,32,960,1308);
    c.lineWidth=3;
    c.strokeRect(48,48,928,1276);
    c.textAlign="center";
    function print(text:string,y:number,font:string,color=ink){
      c.fillStyle=color;
      c.font=font;
      c.fillText(text,512,y,860);
    }
    print("The Evening Post",171,"bold italic 111px Georgia");
    for(const y of [209,290,997,1206]) c.fillRect(78,y,868,7);
    print("★    R E A D E R S’   C H O I C E    ★",267,"bold 41px Georgia",rust);
    print("#1",610,"bold 366px Georgia",rust);
    print("COFFEE",818,"bold 207px Georgia");
    print("IN THE CITY",959,"bold 135px Georgia");
    print("Homebrewed Java",1136,"italic bold 104px Georgia");
    print("D A N I E L    G U L L E R",1282,"bold 43px Georgia",rust);
  });
  // Street and masonry
  s.background = new T.Color(0x112647);
  for (let i = 0; i < 25; i++)
    box(0.85, -0.06, i * 0.44 - 3.5, 11.95, 0.11, 0.434, oak);
  box(1.72, 2.9, -3.65, 10.04, 6, 0.22, 0x0e1c32);
  for (let j = 0; j < 22; j++)
    for (let i = 0; i < 21; i++)
      box(
        -2.98 + i * 0.69 + (j % 2) * 0.345,
        j * 0.27,
        -3.51,
        0.668,
        0.25,
        0.09,
        [0x2a4465, 0x213958, 0x263f62, 0x314e72][Math.floor(rand() * 4)],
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
  box(0.87, 5.52, 2.45, 12, 0.2, 12, 0x14223a);
  box(6.76, 2.7, 2.42, 0.18, 5.6, 12, 0x1b365c);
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
  function plant(x: number, y: number, z: number, k: number, radius: number) {
    cyl(x, y + 0.21 * k, z, 0.25 * k, 0.42 * k, 0xb35f39, 0.18 * k);
    cyl(x, y + 0.4 * k, z, 0.27 * k, 0.07 * k, 0xd08150);
    cyl(x, y + .436*k, z, .226*k, .008*k, 0x36221a);
    // Grow from the soil to a tip inside the available horizontal clearance.
    // Reserve the widest leaf cross section so edges also stay clear.
    for (let i = 0; i < 30; i++) {
      const a = i * 2.4, spread = Math.sqrt(rand());
      const base = .15*k*spread;
      const tip = base + (radius - .063*k - base)*spread;
      const rise = k*(1.18 - .62*spread*spread);
      const mid = (base + tip)/2;
      const leaf = oval(
        x + mid*Math.cos(a), y + .42*k + rise/2, z + mid*Math.sin(a),
        .045*k, Math.hypot(rise,tip-base)/2, .061*k,
        i % 2 ? 0x456031 : 0x75854a,
      );
      leaf.rotation.set(0,-a,-Math.atan2(tip-base,rise),"YXZ");
    }
  }
  plant(-4.03, 0, -2.05, 1.61, .71);
  plant(-4.19, 0, 2.42, 1.08, .53);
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
        navy,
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
        navy,
        0.082,
      ).rotation.x = -0.15;
  }
  bench(-3.41, -0.49, 2.62);
  bench(-0.05, 1.72, 2.68);
  // Black pullover draped halfway over the booth back.
  {
    const fleece=0x202127, rib=0x14151b;
    const path = new T.CatmullRomCurve3([
      [1.08,.925],[1.37,.908],[1.565,.96],[1.604,1.14],
      [1.598,1.265],[1.54,1.34],[1.34,1.4],[1.13,1.455]
    ].map(([y,z])=>new T.Vector3(0,y,z)));
    const fabric=new T.PlaneGeometry(1,1,64,50), v=fabric.attributes.position;
    for(let i=0;i<v.count;i++){
      const u=v.getX(i),t=.5-v.getY(i);
      const p=path.getPointAt(t), normal=path.getTangentAt(t);
      const fold=.018*Math.sin(24*u+5*t)+.012*Math.sin(43*u-4*t)
        +.016*Math.cos(15*u+3*t)+.007*Math.sin(65*u+7*t);
      const edge=Math.pow(2*u,8);
      const lift=fold+.035-.031*edge;
      v.setXYZ(i,-.15+.19*t+u*(.95+.085*Math.sin(t*8)),
        p.y+normal.z*lift+.142*u*Math.pow(t,3)+.022*Math.sin(8*u+3*t)*t*t+.018*Math.sin(10*u)*t,
        p.z-normal.y*lift+.035*u*t*t);
    }
    fabric.computeVertexNormals();
    s.add(new T.Mesh(fabric,new T.MeshStandardMaterial({color:fleece,side:T.DoubleSide,roughness:.96})));
    function foldLine(points:number[][],radius:number,color:number){
      const curve=new T.CatmullRomCurve3(points.map(([x,y,z])=>new T.Vector3(x,y,z)));
      s.add(new T.Mesh(new T.TubeGeometry(curve,24,radius,14,false),
        new T.MeshStandardMaterial({color,roughness:1})));
    }
    // The sleeves fold over the crest and fall to different heights.
    foldLine([[-.39,1.51,.96],[-.51,1.625,1.15],[-.56,1.53,1.35],[-.553,1.32,1.49],[-.575,1.2,1.517],[-.49,1.03,1.55]],.103,fleece);
    foldLine([[-.495,1.05,1.55],[-.445,.93,1.58]],.088,rib);
    foldLine([[.24,1.48,.95],[.37,1.626,1.14],[.48,1.56,1.34],[.463,1.38,1.465],[.386,1.30,1.511],[.255,1.235,1.539]],.11,fleece);
    foldLine([[.27,1.244,1.54],[.15,1.18,1.56]],.092,rib);
    const hem=[];
    for(let j=0;j<=64;j+=2){
      const i=50*65+j;
      hem.push([v.getX(i),v.getY(i),v.getZ(i)]);
    }
    foldLine(hem,.023,rib);
    // The hood and ties hang behind the backrest, below the fold.
    oval(-.18,1.207,.84,.252,.224,.108,fleece).rotation.z=.14;
    foldLine([[-.335,1.22,.754],[-.286,1.05,.732],[-.252,.865,.794]],.009,0x98928b);
    foldLine([[-.07,1.214,.755],[-.048,1.048,.729],[-.091,.929,.791]],.009,0x98928b);
  }
  // Pinched corners, gently gathered edges and a piped seam around each cushion.
  for(const side of [-1,1]){
    const cushion=new T.Group();
    s.add(cushion);
    cushion.position.set(side<0?-.959:.916,1.158,1.604);
    cushion.rotation.set(-.27,side*-.14,side<0?.145:-.109);
    const tone=side<0?0xad532e:0xbda374;
    function surface(u:number,v:number,face:number){
      const loft=Math.max(0,(1-u*u)*(1-v*v));
      const crease=.012*Math.sin(16*u+side*3*v)*v**8+.008*Math.sin(21*v+u)*u**8;
      const x=.342*u*(.94+.068*v*v-.049*u**12*v**12);
      const y=.337*v*(.94+.056*u*u-.049*u**12*v**12)-.026*Math.exp(-22*(u-.19*side)**2)*Math.max(0,v)**5;
      return new T.Vector3(x,Math.max(-.314,y),face*.172*loft**.47+crease+.042*u*u-.026*v*v);
    }
    for(const face of [1,-1]){
      const patch=new T.PlaneGeometry(2,2,40,40), pos=patch.attributes.position;
      for(let i=0;i<pos.count;i++){
        const p=surface(pos.getX(i)*face,pos.getY(i),face);
        pos.setXYZ(i,p.x,p.y,p.z);
      }
      patch.computeVertexNormals();
      cushion.add(new T.Mesh(patch,new T.MeshStandardMaterial({color:tone,roughness:1})));
    }
    const seam:T.Vector3[]=[];
    for(let k=0;k<4;k++)for(let j=0;j<32;j++){
      const u=j/16-1;
      seam.push(surface([u,1,-u,-1][k],[-1,u,1,-u][k],1));
    }
    cushion.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(seam,true),128,.008,6,true),
      new T.MeshStandardMaterial({color:side<0?0x8d4025:0x9a8356})));
  }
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
  plant(-2.89, 2.308, -2.97, .60, .32);
  // Sozin I: slightly widen the flight profile for visibility at shelf scale.
  const rx = -2.08, rz = -2.9, red = 0xa4231d, silver = 0xc5c7c5;
  cyl(rx, 2.35, rz, .288, .08, dark, .31);
  cyl(rx, 2.397, rz, .271, .02, brass);
  cyl(rx, 2.463, rz, .021, .114, iron);
  {
    const tail = 2.53, unit = (4.077-tail)/294, radius=13.78*unit;
    const graphite = new T.MeshStandardMaterial({color:0x151c29,roughness:.34,metalness:.14,emissive:0x05070c});
    const skyBlue = new T.MeshStandardMaterial({color:0x54bdff,roughness:.32,emissive:0x08355c});
    cyl(rx,tail-.009,rz,.042,.031,iron,.035);
    cyl(rx,tail+.006,rz,radius+.001,.012,silver);
    cyl(rx,tail+114*unit,rz,radius,226*unit,graphite);
    // Tangent ogive, flush against the unpainted dark airframe.
    const length=67*unit, rho=(length*length+radius*radius)/(2*radius);
    const profile=Array.from({length:33},(_,i)=>{
      const y=length*i/32;
      return new T.Vector2(Math.max(0,Math.sqrt(rho*rho-y*y)+radius-rho),y);
    });
    mesh(new T.LatheGeometry(profile,48),rx,tail+227*unit,rz,skyBlue);
    const outline=new T.Shape();
    outline.moveTo(radius-.004,0);
    outline.lineTo(39*unit,-7*unit);
    outline.lineTo(39*unit,21*unit);
    outline.lineTo(radius-.004,62*unit);
    outline.closePath();
    const colors=[0xd42c39,0x6bc3ed,0x203e76,0xeceff1];
    colors.forEach((color,i)=>{
      const panel=new T.ExtrudeGeometry(outline,{depth:.009,bevelSize:.0015,bevelThickness:.0015,bevelSegments:2});
      panel.translate(0,0,-.0045);
      mesh(panel,rx,tail,rz,color).rotation.y=.56+i*Math.PI/2;
    });
  }
  // Bar
  // Fluted walnut counter, brass rail and illuminated work surface
  box(1.81, 0.67, -1.53, 7.62, 1.34, 1.08, dark);
  for (let i = 0; i < 90; i++)
    box(-1.95 + i * 0.084, 0.68, -0.969, 0.048, 1.2, 0.073, oak);
  box(1.81, 1.36, -1.53, 7.82, 0.15, 1.24, oak, 0.047);
  box(1.81, 1.254, -0.916, 7.76, 0.027, 0.034, bulb);
  box(1.81, 0.23, -0.91, 7.73, 0.032, 0.042, brass);
  for (let x of [-1.9, -0.1, 1.75, 3.67, 5.53])
    box(x, 0.71, -0.917, 0.048, 1.14, 0.038, brass);
  // Glazed tile backsplash beneath the menu
  for (let i = 0; i < 13; i++)
    for (let j = 0; j < 4; j++)
      box(
        -0.46 + i * 0.39,
        1.44 + j * 0.228,
        -3.424,
        0.379,
        0.215,
        0.044,
        [0x183563, 0x244979, 0x203f6c][(i + 2 * j) % 3],
        0.012,
      );
  box(1.86, 2.283, -3.35, 5.06, 0.065, 0.22, oak);
  box(1.86, 2.249, -3.231, 5.06, 0.017, 0.023, bulb);
  const menu = [
    {name:"Celsius", cents:400},
    {name:"Black coffee", cents:300},
    {name:"Diet Coke", cents:250},
    {name:"Cinnamon roll", cents:450},
  ]
  const plaque=new T.Group();plaque.position.set(resumeX,3.41,-3.39);s.add(plaque);
  const money = (cents:number) => (cents/100).toFixed(2)
  for (let [x, y, w, h, t] of [
    [
      1.86,
      3.41,
      2.17,
      1.49,
      new T.MeshBasicMaterial({map:paint(c=>{
        c.scale(1,2.17/1.49)
        drawChalkboard(c,menu)
      })}),
    ],
    [
      resumeX,
      3.41,
      1,
      1.34,
      new T.MeshBasicMaterial({map:award,color:0xe2bd98}),
    ],
  ] as const) {
    const surround=box(x, y, -3.39, w + 0.16, h + 0.16, 0.19, oak, 0.04);
    const poster=box(x, y, -3.28, w, h, 0.04, t);
    if(x===resumeX){plaque.attach(surround);plaque.attach(poster);}
  }
  // Chalk ledge under the menu board, with two sticks and a felt eraser.
  box(1.86, 2.565, -3.22, 2.33, 0.045, 0.18, oak, 0.012);
  for (const [x, color, turn] of [[1.12, 0xf1f0e6, 0.12], [1.34, 0x6f98e0, -0.22]]) {
    const stick = cyl(x, 2.605, -3.18, 0.018, 0.16, color);
    stick.rotation.set(0, turn, Math.PI / 2);
  }
  box(2.55, 2.608, -3.2, 0.25, 0.04, 0.09, oak, 0.012);
  box(2.55, 2.64, -3.2, 0.25, 0.026, 0.092, 0x4a4a50, 0.008);
  // Coffee station and register
  const black = 0x14141a,
    skin = 0xf1b58e,
    hair = 0x100f15;
  box(-1.19, 1.83, -1.51, 1.27, 0.79, 0.68, 0x254974, 0.09);
  box(-1.19, 1.764, -1.153, 1.12, 0.485, 0.085, iron, 0.034);
  box(-1.19, 2.105, -1.14, 1.22, 0.043, 0.042, brass);
  box(-1.19, 1.479, -1.131, 1.22, 0.073, 0.302, silver, 0.024);
  for (let x of [-1.47, -0.92]) {
    cyl(x, 1.971, -1.091, 0.127, 0.11, brass);
    box(x + 0.126, 1.935, -1.032, 0.29, 0.04, 0.059, iron, 0.019);
    cyl(x, 1.61, -1.079, 0.115, 0.2, cream, 0.079);
    cyl(x, 2.32, -1.51, 0.125, 0.19, cream, 0.098);
    oval(x, 2.158, -1.164, 0.029, 0.029, 0.022, bulb);
  }
  box(1.23, 1.51, -1.49, 0.857, 0.151, 0.62, black, 0.045);
  box(1.23, 1.531, -1.163, 0.704, 0.021, 0.014, brass);
  cyl(1.23, 1.65, -1.52, 0.064, 0.19, iron);
  const display=new T.Group()
  s.add(display);display.position.set(1.23,1.96,-1.5);display.rotation.x=-.14
  const screen=tablet()
  display.scale.setScalar(1.15)
  display.add(box(0,0,0,.82,.60,.095,black,.045),
    mesh(new T.PlaneGeometry(.766,.533),0,0,.049,screen.material),
    box(0,0,-.056,.73,.51,.024,0x263751,.012))
  const taskLight = new T.PointLight(0xffd5a0, 3.8, 3.6);
  taskLight.position.set(-0.16, 3.64, -1.26);
  s.add(taskLight);
  const worker = new T.Group(),
    face = new T.Group();
  s.add(worker);
  worker.add(face);
  worker.position.set(0.18, 0, -2.42);
  const shoulders = 0x201f24, linen=0x274367, leather=0x975335
  // Elliptical cross sections from hem to collar and chin to crown.
  function sculpt(parent:T.Group, rows:number[][], finish:Finish){
    const points:number[]=[],indices:number[]=[]
    rows.forEach(([y,w,d,z],j)=>{
      for(let i=0;i<32;i++){
        const a=i*Math.PI/16,k=j*32+i,n=j*32+(i+1)%32
        points.push(w*Math.sin(a),y,z+d*Math.cos(a))
        if(j)indices.push(k-32,n-32,k,n-32,n,k)
      }
    })
    const g=new T.BufferGeometry()
    g.setAttribute("position",new T.Float32BufferAttribute(points,3));g.setIndex(indices);g.computeVertexNormals()
    parent.add(mesh(g,0,0,0,finish))
  }
  sculpt(worker,[[1.27,.33,.22,0],[1.79,.327,.219,0],[2.14,.418,.248,0],[2.29,.465,.215,0],[2.36,.395,.19,0],[2.45,.15,.14,0],[2.45,0,0,0]],black)
  worker.add(cyl(0,2.476,.012,.113,.236,skin,.139),cyl(0,2.44,0,.153,.078,shoulders,.176))
  worker.add(box(0,1.806,.23,.54,.825,.059,linen,.029),box(0,2.017,.264,.286,.126,.013,0x1e354e,.006))
  for(const side of [-1,1]){
    stroke(worker,[[side*.196,2.182,.258],[side*.222,2.31,.211],[side*.215,2.45,0],[side*.194,2.35,-.143]],.027,leather)
    tuft(worker,side*.196,2.18,.283,.019,.019,.009,brass)
  }
  face.position.set(0,2.744,.056)
  sculpt(face,[[-.232,.042,.036,.115],[-.214,.101,.085,.079],[-.161,.162,.14,.048],[-.07,.192,.19,.018],[.025,.203,.207,0],[.126,.2,.213,-.011],[.2,.172,.168,-.02],[.26,.086,.105,-.02],[.273,0,0,0]],skin)
  // A swept hairline, with a single continuous dark silhouette around the ears.
  tuft(face,0,.094,-.081,.211,.201,.182,hair)
  // Close sides and short waves brushed up from the forehead.
  tuft(face,0,.207,-.006,.211,.136,.198,hair)
  for(let i=0;i<9;i++){
    const x=(i-4)/4, arch=1-x*x
    const curl=tuft(face,x*.162,.166+.128*arch+.014*Math.sin(i*2),
      .067+.054*arch,.048,.072+.009*arch,.063,i%3===1?0x201b19:hair)
    curl.rotation.set(-.55,.14*x,-.51+.39*Math.sin(i*1.55))
    if(i%2===1) tuft(face,x*.159+.009,.192+.127*arch+.014*Math.sin(i*2),.106+.053*arch,.033,.032,.031,0x1b1818)
    tuft(face,x*.153,.206+.095*arch,.015,.057,.062,.077,hair)
  }
  tuft(face,0,-.037,.205,.0204,.0564,.0204,skin)
  tuft(face,0,-.076,.217,.0243,.0184,.0184,0xecab84)
  for(const side of [-1,1]){
    tuft(face,side*.195,-.044,-.006,.036,.062,.035,skin)
    tuft(face,side*.185,.076,.008,.024,.105,.082,hair)
    stroke(face,[[side*.03,.050,.205],[side*.086,.062,.19],[side*.115,.060,.17]],.0136,0x191314)
    stroke(face,[[side*.11,.060,.174],[side*.132,.054,.157],[side*.147,.044,.142]],.0087,0x191314)
    const eye=new T.Group()
    face.add(eye)
    eye.position.set(side*.085,.006,.19)
    eye.rotation.y=side*.43
    eye.scale.set(1.28,1.53,1.11)
    tuft(eye,0,0,0,.036,.014,.006,0xffe6cb)
    tuft(eye,-side*.003,-.001,.005,.015,.014,.006,0x432b22)
    tuft(eye,-side*.003,-.001,.01,.009,.01,.003,0x170f12)
    tuft(eye,-.006,.004,.014,.004,.004,.002,flat(0xfff5de))
    stroke(eye,[[-side*.035,-.002,.002],[0,.012,.006],[side*.039,.005,.001]],.005,0x3e2720)
  }
  // Fade a short beard into the cheeks along the sculpted jaw.
  const jaw=face.children[0] as T.Mesh<T.BufferGeometry,T.MeshStandardMaterial>
  const tint=[], vertices=jaw.geometry.attributes.position
  const beard=new T.Color(0x795341), complexion=new T.Color(skin)
  for(let i=0;i<vertices.count;i++){
    const x=Math.abs(vertices.getX(i)), y=vertices.getY(i)
    const edge=-.143+.096*T.MathUtils.smoothstep(x,.07,.19)
    const weight=.56*(1-T.MathUtils.smoothstep(y,edge-.078,edge+.03))
    tint.push(...complexion.clone().lerp(beard,weight).toArray())
  }
  jaw.geometry.setAttribute("color",new T.Float32BufferAttribute(tint,3))
  jaw.material=new T.MeshStandardMaterial({vertexColors:true,roughness:.84,emissive:0x361f17})
  stroke(face,[[-.063,-.115,.193],[-.025,-.128,.199],[.009,-.129,.2],[.038,-.125,.198],[.063,-.113,.193]],.0073,0x88483e)
  // The two wrists follow the pitcher and cup. Solve elbow positions from shoulder and wrist.
  const vec = T.Vector3,
    up = new vec(0, 1, 0);
  const motionRig = new T.Group();
  s.add(motionRig);
  function arm(side: number) {
    const upper = cyl(0, 0, 0, 0.116, 1, shoulders, 0.139),
      lower = cyl(0, 0, 0, 0.089, 1, black, 0.118);
    const joint = oval(0, 0, 0, 0.119, 0.121, 0.119, shoulders),
      hand = oval(0, 0, 0, 0.092, 0.088, 0.115, skin);
    const thumb = oval(0, 0, 0, 0.044, 0.048, 0.079, skin);
    const cuff = cyl(0, 0, 0, 0.095, 0.095, 0x2e2b2b);
    motionRig.add(upper, lower, joint, hand, thumb, cuff);
    const axis = new vec();
    function bone(m: T.Mesh, a: T.Vector3, b: T.Vector3) {
      m.position.lerpVectors(a, b, 0.5);
      axis.subVectors(b, a);
      m.scale.y = axis.length();
      m.quaternion.setFromUnitVectors(up, axis.normalize());
    }
    const start = new vec(),
      jointDir = new vec(),
      bend = new vec();
    return (target: T.Vector3) => {
      start
        .set(side * 0.377, 2.257, 0.008)
        .applyQuaternion(worker.quaternion)
        .add(worker.position);
      jointDir.subVectors(target, start);
      const flex = Math.sqrt(
        Math.max(0.003, 0.56 ** 2 - jointDir.lengthSq() * 0.25),
      );
      jointDir.normalize();
      bend.set(side * 0.62, -1, -0.28).applyQuaternion(worker.quaternion);
      bend.addScaledVector(jointDir, -bend.dot(jointDir)).normalize();
      joint.position
        .lerpVectors(start, target, 0.5)
        .addScaledVector(bend, flex);
      bone(upper, start, joint.position);
      bone(lower, joint.position, target);
      cuff.quaternion.copy(lower.quaternion);
      cuff.position.lerpVectors(joint.position, target, 0.83);
      hand.position.copy(target);
      thumb.position.copy(target);
      thumb.position.y += 0.059;
      thumb.position.x -= side * 0.048;
    };
  }
  const leftArm = arm(-1),
    rightArm = arm(1);
  const jug = new T.Group(),
    mug = new T.Group();
  s.add(jug, mug);
  jug.add(
    cyl(0, 0, 0, 0.115, 0.289, silver, 0.139),
    cyl(0, 0.146, 0, 0.105, 0.006, cream),
    box(0.111, 0.123, 0, 0.09, 0.052, 0.064, silver, 0.022),
  );
  jug.add(mesh(new T.TorusGeometry(0.094, 0.019, 8, 24), -0.139, 0, 0, silver));
  mug.position.set(0.33, 1.575, -1.69);
  mug.add(
    cyl(0, 0, 0, 0.153, 0.233, cream, 0.092),
    cyl(0, 0.117, 0, 0.144, 0.006, 0x833e17),
    mesh(new T.TorusGeometry(0.073, 0.019, 8, 24), 0.153, 0.018, 0, cream),
  );
  cyl(0.33, 1.451, -1.69, 0.243, 0.03, cream);
  const milk = cyl(0, 0, 0, 0.013, 1, cream);
  const foam = cyl(0.33, 1.7, -1.69, 0.107, 0.005, cream);
  motionRig.add(milk, foam);
  const mist = Array.from({ length: 7 }, () =>
    haze(0.33, 1.75, -1.69, 0.14, 0xfff6df, 0.13),
  );
  const lip = new vec(),
    wrist = new vec(),
    support = new vec(),
    end = new vec(0.33, 1.703, -1.69);
  // Take a break at the end of the first order. Keep drink and feeding clocks in sync.
  const shiftSeconds=64;
  const tapPoint=new vec(), plaqueHand=new vec(),restHand=new vec(),polishHand=new vec();
  const cloth=new T.Group(); motionRig.add(cloth);
  cloth.add(box(0,0,0,.194,.203,.053,0xffedc6,.024),
    box(.009,-.084,.013,.174,.122,.039,0xead6aa,.017),
    box(.009,-.112,.034,.171,.012,.005,0x447979));
  const glintMap=paint(c=>{
    c.clearRect(0,0,1024,1024);
    const glow=c.createRadialGradient(512,512,0,512,512,493);
    glow.addColorStop(0,'rgba(255,248,201,.95)');glow.addColorStop(1,'rgba(255,214,133,0)');
    c.fillStyle=glow;c.fillRect(0,0,1024,1024);
    c.fillStyle='#fffde3';c.beginPath();c.moveTo(512,16);
    c.quadraticCurveTo(550,476,960,512);c.quadraticCurveTo(550,548,512,1008);
    c.quadraticCurveTo(474,548,64,512);c.quadraticCurveTo(474,476,512,16);c.fill();
  });
  const glint=new T.Sprite(new T.SpriteMaterial({map:glintMap,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
  const spot=new vec(rx+.042,3.015,rz+.058);
  glint.position.copy(spot);glint.position.z+=.015;s.add(glint);
  function tendShelf(u:number){
    const ease=(a:number,b:number)=>T.MathUtils.smootherstep(u,a,b);
    const windowed=(a:number,b:number,c:number,d:number)=>ease(a,b)-ease(c,d);
    const away=windowed(0,.65,13.25,14);
    const arrive=ease(.42,2.65),across=ease(7.05,8.85),back=ease(11.95,13.65);
    const wipe=windowed(2.6,3.08,5.68,6.14),reach=windowed(1.96,2.98,6.14,6.96);
    const inspect=windowed(7.42,8.88,11.55,12.87);
    const straighten=windowed(8.52,9.39,11.09,11.86);
    const stride=(v:number)=>Math.sin(v*Math.PI)*Math.sin(4*Math.PI*v);
    const bob=stride(arrive)+stride(across)+stride(back);
    worker.position.x+=(-1.405-.163)*arrive+(resumeX+1.405)*across+(.163-resumeX)*back;
    worker.position.z=-2.42-.058*reach-.148*inspect;
    worker.position.y+=.031*bob+.055*reach+.061*straighten;
    worker.rotation.y=-1.47*ease(.16,1.1)-.89*ease(1.43,2.64)-(Math.PI-2.36)*ease(7.24,8.82)-Math.PI*ease(11.83,13.41);
    face.rotation.x-=.51*reach+.54*inspect;
    face.rotation.y+=.09*reach-.08*inspect;
    // A small nudge, a correction past level, then a gentle settle.
    plaque.rotation.z=.079*windowed(9.42,9.91,10.02,10.71)-.012*windowed(10.38,10.7,10.71,11.02);
    const phase=(u-3.08)*Math.PI*2/1.04;
    polishHand.copy(spot);
    polishHand.x+=.035+.035*Math.sin(phase)*wipe;
    polishHand.y+=.093*Math.sin(phase*2)*wipe;
    polishHand.z+=.099-.014*Math.sin(phase)*wipe;
    function hand(target:T.Vector3,side:number){
      restHand.set(.419*side,1.63+.034*side*bob,.245+.061*bob*side).applyQuaternion(worker.quaternion).add(worker.position);
      target.lerp(restHand,away);
      if(side===1)target.lerp(polishHand,reach);
      if(straighten>0){
        const a=plaque.rotation.z,x=-side*.545,y=-.477;
        plaqueHand.set(resumeX+x*Math.cos(a)-y*Math.sin(a),3.41+x*Math.sin(a)+y*Math.cos(a),-3.19);
        target.lerp(plaqueHand,straighten);
      }
    }
    hand(wrist,-1);hand(support,1);
    const fold=windowed(.14,.67,6.85,7.4);
    cloth.visible=fold>0;cloth.scale.setScalar(fold);
    cloth.position.copy(support);cloth.position.z-=.082*reach;cloth.position.y-=.083*(1-reach);
    cloth.rotation.z=.13*Math.sin(phase)*wipe-.28*(1-reach);
    const shine=windowed(6.58,6.84,6.85,7.39);
    glint.visible=shine>0;glint.scale.setScalar(.29*shine);glint.material.opacity=shine;
  }
  function serve(sec: number) {
    // Three orders per cycle, with a feeding break after the first sale.
    const clockTime=sec%shiftSeconds, shelfTime=clockTime-22;
    const cycle=clockTime-T.MathUtils.clamp(shelfTime,0,14), elapsed=cycle-12;
    const t = (cycle - T.MathUtils.clamp(elapsed,0,8)) % 14
    const step = (a:number,b:number)=>T.MathUtils.smootherstep(elapsed,a,b)
    const walk = step(0,2.15)-step(5.75,8)
    const reach = step(1.32,2.94)-step(4.35,5.58)
    const sprinkle = step(2.85,3.12)-step(4.12,4.35)
    const stride = Math.sin(walk*Math.PI)*Math.sin(4*Math.PI*walk)

    const ease = (a: number, b: number) => T.MathUtils.smootherstep(t, a, b);
    const lift = ease(1, 3) - ease(7, 9),
      pour = ease(3, 4) - ease(6, 7);
    const register = ease(9, 10.8) - ease(12.6, 14);
    worker.position.x = 0.163 + 0.471 * register + 1.33*walk;
    worker.rotation.y = 0.42 * register + 0.12 * lift - .28*walk;
    worker.position.y = 0.009 * Math.sin(sec * 2.1)+.032*stride;
    face.rotation.x = 0.12 + 0.17 * lift + 0.035 * Math.cos(sec * 2)+.29*walk;
    face.rotation.y = 0.24 * register + .23 * lift - .09 * Math.cos(sec * .8);
    jug.rotation.z = -1.06 * pour;
    jug.position.set(
      -0.239 + 0.287 * lift + 0.018 * Math.sin(sec * 7) * pour,
      1.585 + 0.46 * lift - 0.1 * pour,
      -1.68,
    );
    wrist.set(-0.184, 0, 0).applyQuaternion(jug.quaternion).add(jug.position);
    wrist.lerp(support.set(0.51, 1.55, -1.818), register);
    wrist.x += 1.28*walk
    wrist.y += .19*walk
    wrist.z -= .12*walk
    const tap = Math.sin(t * 10);
    support
      .set(0.551, 1.58 + 0.024 * lift, -1.686)
      .lerp(
        tapPoint.set(
          1.11 + 0.102 * Math.cos(t * 6),
          1.966 + 0.042 * tap,
          -1.696 + 0.052 * tap,
        ),
        register,
      );
    // Raise the hand clear of the till before crossing to the open tank.
    support.x += 1.22*walk + .16*Math.sin(Math.PI*walk)
    support.z -= .25*Math.sin(Math.PI*walk)
    support.y += .25*walk
    support.lerp(tapPoint.set(2.39+.042*Math.sin(elapsed*12)*sprinkle,
      2.535+.032*Math.cos(elapsed*12)*sprinkle,-1.476),reach)
    if(shelfTime>=0 && shelfTime<14) tendShelf(shelfTime);
    else {worker.position.z=-2.42;plaque.rotation.z=0;cloth.visible=false;glint.visible=false;}
    leftArm(wrist);
    rightArm(support);
    lip.set(0.149, 0.136, 0).applyQuaternion(jug.quaternion).add(jug.position);
    milk.visible = pour > 0.64;
    milk.position.lerpVectors(lip, end, 0.5);
    milk.scale.y = lip.distanceTo(end);
    milk.quaternion.setFromUnitVectors(up, lip.sub(end).normalize());
    foam.scale.setScalar(0.05 + 0.95 * (ease(3.7, 6.6) - ease(12, 14)));
    mist.forEach((m, i) => {
      let u = (i / 7 + sec * 0.5) % 1;
      m.position.y = 1.72 + u * 0.45;
      m.position.x = 0.33 + 0.057 * Math.sin(7 * u + sec);
      m.material.opacity = 0.17 * (1 - u);
    });
  }
  plant(4.94, 1.435, -1.55, .76, .43);
  // Bakelite rotary telephone with a pitched brass dial and a curved receiver.
  {
    const x=3.84, red=0x802521;
    box(x,1.462,-1.39,.79,.05,.52,iron,.024);
    box(x,1.49,-1.39,.798,.026,.522,brass,.012);
    box(x,1.574,-1.39,.82,.174,.545,red,.064);
    box(x,1.663,-1.455,.69,.165,.363,red,.07);
    const dial=new T.Group();s.add(dial);
    dial.position.set(x,1.735,-1.303);dial.rotation.x=.34;
    dial.add(cyl(0,-.047,0,.205,.104,red,.225),cyl(0,.011,0,.199,.018,iron),
      cyl(0,.024,0,.188,.014,brass),cyl(0,.033,0,.092,.009,iron),
      cyl(0,.04,0,.077,.008,brass),cyl(0,.046,0,.064,.006,cream));
    for(let i=0;i<10;i++){
      const angle=.95+i*.552;
      dial.add(cyl(.14*Math.cos(angle),.032,.14*Math.sin(angle),.026,.006,iron));
    }
    dial.add(box(.159,.046,.076,.087,.016,.022,brass,.007));
    for(const side of [-1,1]){
      const end=x+side*.334;
      box(x+side*.223,1.783,-1.55,.064,.18,.135,red,.027);
      cyl(end,1.842,-1.55,.085,.152,iron,.129);
      cyl(end,1.774,-1.55,.13,.018,brass);
      cyl(end,1.754,-1.55,.132,.026,iron,.123);
      oval(end,1.915,-1.55,.087,.058,.088,iron);
    }
    const handle=new T.CatmullRomCurve3([-.334,-.22,0,.22,.334].map(u=>new T.Vector3(x+u,1.99-.71*u*u,-1.55)));
    mesh(new T.TubeGeometry(handle,24,.061,12,false),0,0,0,iron);
    const cord=new T.CatmullRomCurve3([[.39,1.89,-1.55],[.52,1.78,-1.55],[.54,1.48,-1.45],[.48,1.455,-1.31],[.395,1.54,-1.31]].map(([u,y,z])=>new T.Vector3(x+u,y,z)));
    mesh(new T.TubeGeometry(cord,28,.014,8,false),0,0,0,iron);
  }
  // Pendant lights
  s.add(new T.HemisphereLight(0xffe3cf, 0xa97b86, 0.83));
  for (let [x, y, z] of [
    [-3.48, 3.52, 0.14],
    [-0.98, 4.08, 2.54],
    [3.69, 4.23, 1.22],
    [0.25, 4.69, -2.65],
  ]) {
    cyl(x, y + 1.56, z, 0.017, 3, iron);
    cyl(x, y + 0.24, z, 0.098, 0.26, brass);
    cyl(x, y, z, 0.13, 0.36, 0x142844, 0.47);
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
    [-0.04, 2.96, 2.62, 1.58, 1],
    [-3, 0.84, 1.68, 1.34, 1.08],
  ]) {
    shade(x, 0.006, z, w * 1.65, d * 1.8);
    box(x, y - 0.084, z, w, 0.16, d, oak, 0.068);
    box(x, y - 0.169, z, w - 0.12, 0.029, d - 0.12, brass);
    for (let a of [-1, 1]) {
      cyl(x + a * w * 0.32, y / 2 - 0.08, z, 0.067, y - 0.16, iron);
      cyl(x + a * w * 0.32, 0.046, z, 0.338, 0.09, iron, 0.42);
    }
  }
  // Window two-top. Diagonal seating keeps the aisle and view of the chessboard clear.
  {
    const x=-2.66, z=2.99;
    shade(x,.008,z,2.35,2.12);
    cyl(x,.043,z,.32,.086,iron,.39);
    cyl(x,.46,z,.076,.82,iron,.093);
    cyl(x,.137,z,.10,.05,brass);
    cyl(x,.85,z,.246,.076,iron,.115);
    cyl(x,.892,z,.675,.034,brass);
    cyl(x,.945,z,.694,.095,oak);
    cyl(x,.996,z,.675,.013,oak,.694);
    for(const sign of [-1,1]){
      const cx=x+sign*.55, cz=z+sign*.79;
      shade(cx,.009,cz,1.08,1.04);
      const a=Math.atan2(x-cx,z-cz);
      function chairPart(u:number,y:number,v:number,w:number,h:number,d:number,f:Finish,r=0){
        const part=box(cx+u*Math.cos(a)+v*Math.sin(a),y,cz-u*Math.sin(a)+v*Math.cos(a),w,h,d,f,r);
        part.rotation.y=a;
      }
      chairPart(0,.538,0,.647,.098,.62,oak,.036);
      chairPart(0,.626,0,.633,.127,.597,navy,.059);
      for(const side of [-1,1]){
        chairPart(side*.27,.259,.246,.054,.51,.054,oak,.012);
        chairPart(side*.27,.593,-.26,.053,1.173,.055,oak,.012);
        chairPart(side*.27,.213,0,.031,.034,.504,oak);
      }
      chairPart(0,1.075,-.27,.655,.27,.083,oak,.04);
      chairPart(0,1.075,-.222,.556,.199,.054,navy,.026);
    }
    // Two fanned cards beside the candle for Pairanoia.
    for (const side of [-1,1]) {
      const face = paint(c => {
        const gradient=c.createLinearGradient(0,0,900,1024);
        gradient.addColorStop(0,side<0?'#9762ed':'#eddbff');
        gradient.addColorStop(1,side<0?'#57249e':'#a27bfa');
        c.fillStyle=gradient;
        c.beginPath();c.roundRect(0,0,1024,1024,68);c.fill();
        c.strokeStyle=side<0?'#eddbff':'#522386';c.lineWidth=18;
        c.beginPath();c.roundRect(38,38,948,948,52);c.stroke();
        c.fillStyle=c.strokeStyle;c.font='bold 164px Georgia';
        for(let i=0;i<2;i++){
          c.fillText('P',90,210);c.fillText('✦',773,208);
          c.translate(1024,1024);c.rotate(Math.PI);
        }
        // A small tonal eye on each card.
        c.translate(512+side*48,512);
        c.strokeStyle=c.fillStyle=side<0?'#a37ae0':'#a880e4';
        c.lineWidth=27;c.lineJoin='round';
        c.beginPath();c.moveTo(-216,0);c.quadraticCurveTo(0,-186,216,0);
        c.quadraticCurveTo(0,186,-216,0);c.closePath();c.stroke();
        c.beginPath();c.arc(-side*26,0,60,0,Math.PI*2);c.fill();
      });
      const cx=x+.32+side*.085, cz=z+.15-side*.033;
      const thickness=.027;
      const top=1.0025+(side<0?1:2)*thickness;
      const edge=box(cx,top-thickness/2,cz,.244,.383,thickness,side<0?0x704aa0:0xc3a4ed,.009);
      const card=mesh(new T.PlaneGeometry(.245,.384),cx,top+.0005,cz,
        new T.MeshBasicMaterial({map:face,alphaTest:.5}));
      card.rotation.set(-Math.PI/2,.38,-side*.25,'YXZ');
      edge.rotation.copy(card.rotation);
    }
    // A low votive leaves the sightline above the table open.
    const vx=x-.105, vz=z-.065;
    shade(vx,1.005,vz,.57,.57);
    cyl(vx,1.018,vz,.124,.028,brass);
    cyl(vx,1.092,vz,.084,.125,0xf4cf93,.093);
    cyl(vx,1.157,vz,.079,.008,cream);
    cyl(vx,1.173,vz,.006,.028,iron);
    oval(vx,1.201,vz,.017,.037,.017,bulb);
    haze(vx,1.21,vz,.39,0xffb04e,.52);
    const votive=new T.PointLight(0xffaa55,.34,.95);votive.position.set(vx,1.236,vz);s.add(votive);
  }
  box(-0.59, 1.022, 3, 0.62, 0.044, 0.99, 0x50291c, 0.021);
  box(
    -0.59,
    1.048,
    3,
    0.507,
    0.01,
    0.89,
    paint(c=>{
      const subtotal=menu.reduce((sum,item)=>sum+item.cents,0)
      const tax=Math.round(subtotal*.10)
      c.scale(1,.507/.89)
      c.fillStyle="#fff4de";c.fillRect(0,0,1024,1800)
      c.fillStyle="#37231c";c.textAlign="center";c.font="italic 113px Georgia"
      c.fillText("Homebrewed Java",512,183)
      c.font="65px monospace";c.fillText("TABLE 04",512,308)
      const line=(name:string, value:string,y:number)=>{
        c.textAlign="left";c.fillText(name,58,y)
        c.textAlign="right";c.fillText(value,966,y)
      }
      for(const y of [380,975,1320])c.fillRect(58,y,908,4)
      c.font="74px Georgia"
      menu.forEach(({name,cents},i)=>line(name,money(cents),510+i*130))
      line("Subtotal",money(subtotal),1100)
      line("Tax",money(tax),1230)
      c.font="bold 96px Georgia";line("TOTAL","$"+money(subtotal+tax),1470)
      c.textAlign="center";c.font="italic 80px Georgia";c.fillText("Thank you!",512,1660)
    }),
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
  // Reading table and collectible
  shade(2.26, 0.01, 1.04, 2.45, 1.99);
  cyl(2.26, 0.07, 1.04, 0.39, 0.13, iron, 0.58);
  cyl(2.26, 0.61, 1.04, 0.081, 1.07, iron);
  cyl(2.26, 0.99, 1.04, 0.735, 0.048, brass);
  cyl(2.26, 1.06, 1.04, 0.76, 0.12, oak);
  for (let [y, a, f] of [
    [1.16, 0.06, 0x3b5146],
    [1.244, -0.11, 0x853829],
  ]) {
    for (let dy of [-0.035, 0.035])
      box(2.05, y + dy, 1.11, 0.73, 0.015, 0.57, f, 0.006).rotation.y = a;
    box(2.05, y, 1.11, 0.7, 0.06, 0.54, cream).rotation.y = a;
  }
  plant(2.73, 1.12, .86, .47, .222);
  const px = 2.04,
    py = 1.52,
    pz = 1.11;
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
  // Keep the open side of the table toward the camera. The ranks run along X.
  box(-3,1.103,.84,1.14,.045,1.14,dark,.015);
  box(-3,1.108,.84,1.145,.009,1.145,brass);
  const chessmen = [0xffe5bb,0x292333];
  const chessGame = new T.Group(); s.add(chessGame);
  const riders:T.Group[]=[];
  for(let rank=0;rank<8;rank++) for(let file=0;file<8;file++){
    const x=-3.455+rank*.13,z=.385+file*.13;
    box(x,1.133,z,.13,.017,.13,(rank+file)%2 ? 0xf1ce93 : 0x694331);
    if(rank>1 && rank<6) continue;
    const side=rank<2?0:1, f=chessmen[side], pawn=rank===1||rank===6;
    const horse=!pawn && (file===1||file===6);
    if(horse){
      const piece=new T.Group(); piece.position.set(x,1.142,z);piece.rotation.y=side?-Math.PI/2:Math.PI/2;
      piece.add(cyl(0,.014,0,.043,.028,f,.054),cyl(0,.062,-.009,.024,.078,f,.037));
      tuft(piece,0,.115,.003,.032,.043,.034,f);
      tuft(piece,0,.109,.032,.026,.023,.039,f).rotation.x=.25;
      for(const d of [-1,1])tuft(piece,d*.017,.154,-.009,.009,.019,.009,f);
      chessGame.add(piece);if(file===1) riders.push(piece);
    }else{
      const height=pawn ? .084:file===0||file===7 ? .112:file===3||file===4 ? .168:.132;
      cyl(x,1.154,z,.043,.024,f,.052);
      cyl(x,1.16+height*.49,z,.018,height,f,.036);
      if(!pawn&&(file===0||file===7))cyl(x,1.16+height,z,.044,.041,f);
      else oval(x,1.16+height,z,.032,.033,.032,f);
      if(!pawn && file===4){box(x,1.369,z,.014,.054,.014,f);box(x,1.38,z,.015,.013,.043,f);}
    }
  }
  // Each player faces local +Z. The far arm reaches across the board, leaving the near edge clear.
  function guest(index:number){
    const dir=index?-1:1, complexion=index?0xb97250:0xf0b28a, locks=index?0x241a21:0x652e20;
    const knit=index?0x39746d:0xbc5836, rib=index?0x214846:0x813a2c;
    const seatX=-3-dir*1.09;
    const root=new T.Group(), chest=new T.Group(),head=new T.Group();chessGame.add(root);
    root.position.set(seatX,0,.84);root.rotation.y=dir*Math.PI/2;root.add(chest);chest.add(head);
    shade(seatX,.008,.84,1.14,1.08);
    box(seatX,.566,.84,.72,.122,.78,oak,.044);
    box(seatX,.661,.84,.68,.12,.75,0x263c57,.055);
    box(seatX-dir*.359,1.075,.84,.088,.39,.774,oak,.04);
    for(const d of [-1,1]){
      box(seatX-dir*.323,.632,.84+d*.326,.061,1.25,.061,oak,.016);
      box(seatX+dir*.274,.27,.84+d*.326,.061,.54,.061,oak,.016);
      box(seatX-dir*.35,.828,.84+d*.113,.034,.322,.04,oak);
      const trouser=0x202638;
      tuft(root,d*.161,.788,.206,.147,.128,.371,trouser);
      tuft(root,d*.178,.456,.468,.116,.358,.114,trouser).rotation.x=.16;
      tuft(root,d*.178,.117,.491,.126,.093,.194,0x422b25);
      tuft(root,d*.178,.058,.491,.132,.037,.199,0xb69b78);
    }
    chest.position.y=.765;
    sculpt(chest,[[0,.26,.18,0],[.1,.302,.202,0],[.42,.266,.185,0],[.68,.325,.185,0],[.786,.284,.144,0],[.826,.125,.12,0],[.826,0,0,0]],knit);
    chest.add(cyl(0,.867,.01,.096,.17,complexion,.107),cyl(0,.818,0,.148,.072,rib,.17));
    head.position.set(0,1.079,.041);
    sculpt(head,[[-.221,.062,.071,.064],[-.153,.15,.156,.027],[-.045,.185,.188,.01],[.111,.19,.201,-.008],[.204,.133,.152,-.01],[.253,0,0,0]],complexion);
    tuft(head,0,-.065,.195,.027,.033,.033,complexion);
    stroke(head,[[-.054,-.124,.164],[0,-.132,.175],[.054,-.124,.164]],.006,0x723832);
    tuft(head,0,.082,-.085,.207,.217,.164,locks);
    tuft(head,0,.186,-.008,.216,.126,.225,locks);
    for(const d of [-1,1]){
      tuft(head,d*.181,-.038,-.008,.033,.054,.031,complexion);
      tuft(head,d*.08,0,.181,.031,.017,.009,0xffefce);
      tuft(head,d*.079,-.005,.189,.014,.014,.009,0x251a1d);
      stroke(head,[[d*.043,.044,.19],[d*.082,.057,.173],[d*.124,.048,.144]],.009,locks);
      if(index){
        const frame=mesh(new T.TorusGeometry(.064,.007,6,24),d*.079,-.004,.204,iron);head.add(frame);
        stroke(head,[[d*.143,0,.205],[d*.181,.011,.115],[d*.19,.012,0]],.006,iron);
      }else{
        tuft(head,d*.17,.043,.058,.038,.103,.081,locks);
        tuft(head,d*.19,-.091,.006,.015,.025,.016,brass);
      }
    }
    if(index){
      head.add(box(0,0,.208,.034,.011,.009,iron));
      for(let j=0;j<11;j++){const a=j*2*Math.PI/11;tuft(head,.154*Math.cos(a),.198+.021*Math.sin(j*5),.144*Math.sin(a),.083,.096,.085,locks);}
    }else{
      tuft(head,0,.214,-.231,.138,.144,.13,locks);
      tuft(head,0,.177,-.168,.113,.079,.105,brass);
      tuft(head,-.066,.14,.128,.149,.067,.092,locks).rotation.z=.4;
    }
    const arms=[-1,1].map(d=>{
      const upper=cyl(0,0,0,.09,1,knit,.117),lower=cyl(0,0,0,.066,1,knit,.091);
      const elbow=oval(0,0,0,.091,.091,.091,knit),cuff=cyl(0,0,0,.07,.078,rib);
      const palm=new T.Group();root.add(upper,lower,elbow,cuff,palm);
      tuft(chest,d*.286,.693,0,.122,.123,.124,knit);
      tuft(palm,0,0,0,.071,.048,.083,complexion);
      for(let j=-1;j<=1;j++)tuft(palm,j*.031,-.035,.054,.018,.046,.024,complexion);
      tuft(palm,-d*.058,-.032,-.006,.024,.042,.026,complexion);
      const a=new vec(),b=new vec(),line=new vec(),bend=new vec(),axis=new vec();
      function segment(m:T.Mesh,p:T.Vector3,q:T.Vector3){
        m.position.lerpVectors(p,q,.5);axis.subVectors(q,p);m.scale.y=axis.length();m.quaternion.setFromUnitVectors(up,axis.normalize());
      }
      return (reach:number,grip:number,lift:number,distance:number)=>{
        a.set(d*.286,.693,0).applyQuaternion(chest.quaternion).add(chest.position);
        b.set(d*.305,1.17,.426);
        if(d===dir)b.lerp(new vec(dir*(.325-.13*distance),1.35+lift+.16*(1-grip),.635+.26*distance),reach);
        line.subVectors(b,a);const flex=Math.sqrt(Math.max(.002,.372**2-line.lengthSq()/4));line.normalize();
        bend.set(d*.78,-1,-.24);bend.addScaledVector(line,-bend.dot(line)).normalize();
        elbow.position.lerpVectors(a,b,.5).addScaledVector(bend,flex);
        segment(upper,a,elbow.position);segment(lower,elbow.position,b);
        cuff.position.lerpVectors(elbow.position,b,.83);cuff.quaternion.copy(lower.quaternion);palm.position.copy(b);
      };
    });
    return (t:number)=>{
      const phase=(t+24-index*6)%24, u=phase%12;
      const ease=(a:number,b:number)=>T.MathUtils.smootherstep(u,a,b);
      const reach=ease(1,2.2)-ease(4,5.2),grip=ease(2,2.5)-ease(3.7,4.2);
      const lift=.165*(ease(2.5,2.89)-ease(3.31,3.7));
      const step=ease(2.81,3.39),distance=phase<12?step:1-step;
      riders[index].position.set(-3-dir*(.455-.26*distance),1.142+lift,.515+.13*distance);
      chest.rotation.x=.107+.204*reach+.012*Math.sin(t*1.56+index);
      head.rotation.x=.42-.12*reach-.24*(ease(6.1,6.8)-ease(7.3,8.2));
      head.rotation.y=.05*Math.sin(t*1.5)-dir*.16*reach;
      for(const pose of arms)pose(reach,grip,lift,distance);
    };
  }
  const players=[guest(0),guest(1)];
  const boardLight=new T.PointLight(0xffdeb2,2.6,3.8);boardLight.position.set(-3,3.12,1.52);s.add(boardLight);
  for (let x of [-1.2, 0.33, 1.91, 3.51, 4.96]) {
    cyl(x, 0.58, -0.45, 0.049, 1.12, iron);
    cyl(x, 0.04, -0.45, 0.24, 0.066, iron);
    cyl(x, 1.1, -0.45, 0.309, 0.146, navy);
    cyl(x, 0.51, -0.45, 0.19, 0.031, brass);
  }
  shade(-3, 1.084, 0.84, 2, 1.4);

  shade(-0.59, 1.006, 3, 1.33, 1.65);

  shade(3.84, 1.439, -1.39, 1.68, 0.92);
  shade(-1.18, 1.439, -1.5, 2.1, 1.33);
  shade(-2.9, 0.01, -0.33, 6.4, 3.2);
  shade(0, 0.01, 1.72, 6, 3);
  // Back bar: service cups, a hand mill, recipe books and a tabletop radio.
  for (let i=0;i<4;i++) box(5.75,2+i*.72,-3.1,1.78,.088,.6,oak);
  const ring = (x:number,y:number,z:number,r:number,t:number,f:Finish) =>
    mesh(new T.TorusGeometry(r,t,8,28),x,y,z,f);
  for (const [x,f] of [[5.09,cream],[5.53,navy],[5.97,0xb45332],[6.37,cream]]) {
    cyl(x,2.065,-3.055,.174,.04,cream);
    cyl(x,2.19,-3.055,.14,.21,f,.101);
    ring(x+.136,2.2,-3.055,.065,.019,f);
    ring(x,2.295,-3.055,.134,.009,brass).rotation.x=Math.PI/2;
    cyl(x,2.296,-3.055,.123,.004,dark);
  }
  box(5.26,2.897,-3.06,.44,.266,.36,oak,.025);
  box(5.26,2.89,-2.87,.35,.17,.022,dark,.01);
  oval(5.26,2.89,-2.84,.037,.037,.035,brass);
  cyl(5.26,3.108,-3.06,.198,.156,brass,.085);
  cyl(5.26,3.216,-3.06,.02,.085,iron);
  box(5.38,3.26,-3.06,.28,.024,.04,brass);
  oval(5.52,3.29,-3.06,.045,.054,.045,dark);
  for(const x of [5.92,6.29]){
    cyl(x,2.95,-3.06,.145,.37,navy);
    cyl(x,3.15,-3.06,.15,.045,brass);
    box(x,2.95,-2.92,.15,.14,.012,cream);
  }
  for(const [i,f] of [navy,0xb65039,cream,0x416374,oak].entries()){
    const h=[.48,.53,.42,.49,.44][i], x=5.04+i*.138;
    box(x,3.484+h/2,-3.06,.13,h,.37,f,.012);
    for(const y of [3.55,3.484+h-.075])box(x,y,-2.873,.115,.018,.01,brass);
  }
  plant(6.14,3.484,-3.09,.43,.24);
  box(5.51,4.436,-3.07,.99,.464,.38,oak,.062);
  box(5.51,4.436,-2.88,.91,.39,.025,dark,.025);
  for(let i=0;i<10;i++)box(5.12+.048*i,4.436,-2.86,.019,.31,.022,cream,.007);
  box(5.776,4.516,-2.856,.295,.086,.015,bulb);
  box(5.81,4.516,-2.844,.014,.08,.01,red);
  for(const x of [5.69,5.87])cyl(x,4.344,-2.84,.059,.05,brass).rotation.x=Math.PI/2;
  cyl(6.315,4.33,-3.08,.1,.25,cream,.16);
  cyl(6.315,4.53,-3.08,.066,.15,cream,.1);
  cyl(6.315,4.616,-3.08,.079,.025,brass);
  const cat = new T.Group(),
    head = new T.Group();
  s.add(cat);
  cat.position.set(4.15, 1.01, 1.94);
  cat.rotation.y = -0.42;
  cat.add(head);
  head.position.set(-0.32, 0.234, 0.196);
  head.rotation.z = -0.16;
  const fur = 0x89909e,
    tabby = 0x0d1017,
    bib = 0xd9dce0;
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
    box(0, -0.175, 0, 1.85, 0.35, 1.5, navy, 0.165),
    box(0, 0.134, -0.675, 1.91, 1.28, 0.32, navy, 0.15),
  );
  for (let a of [-1, 1]) {
    seat.add(box(a * 0.92, -0.03, 0, 0.23, 0.61, 1.53, navy, 0.108));
    for (let z of [-0.52, 0.52])
      seat.add(cyl(a * 0.74, -0.654, z, 0.083, 0.72, dark, 0.064));
  }
  for (let i = -2; i <= 2; i++)
    seat.add(oval(0.313 * i, 0.48, -0.516, 0.034, 0.034, 0.02, 0x122949));
  shade(4.15, 1.018, 1.94, 1.94, 1.47);
  shade(4.15, 0.006, 1.94, 3.6, 2.5);
  plant(5.52, 0, -.015, 1.65, .78);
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

  plant(-4.24, 0, 4.18, .81, .41);
  // Brass clock above the reading chair, set to local time.
  const clock = new T.Group();
  s.add(clock);
  clock.position.set(3.94, 3.45, -3.36);
  clock.scale.setScalar(.91);
  for (const [radius, depth, f] of [
    [0.79, 0, dark],
    [0.742, 0.069, brass],
    [0.69, 0.098, cream],
  ]) {
    const disk = cyl(0, 0, depth, radius, 0.086, f);
    disk.rotation.x = Math.PI / 2;
    clock.add(disk);
  }
  const dial=paint(c=>{
    c.fillStyle="#b89c76";c.fillRect(0,0,1024,1024);c.translate(512,512)
    c.fillStyle="#352720";c.textAlign="center";c.textBaseline="middle";c.font="bold 168px Georgia"
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6
      if(i%3===0)c.fillText(String(i||12),345*Math.sin(a),-345*Math.cos(a))
      c.save();c.rotate(a);c.fillRect(-12,-486,24,70);c.restore()
    }
  })
  clock.add(mesh(new T.CircleGeometry(.682,64),0,0,.146,new T.MeshBasicMaterial({map:dial})))
  const hands = [0.294, 0.486, 0.54].map((length, i) => {
    const pivot = new T.Group();
    clock.add(pivot);
    pivot.add(
      box(
        0,
        length * 0.4,
        0.16 + i * 0.014,
        i === 2 ? 0.014 : i===0?.061:.038,
        length * 1.2,
        0.014,
        i === 2 ? 0xba301a : dark,
      ),
    );
    return pivot;
  });
  clock.add(oval(0, 0, 0.204, 0.047, 0.047, 0.024, brass));
  const tank=new T.Group()
  tank.scale.setScalar(.81);tank.position.set(2.53,1.44,-1.48);s.add(tank)
  tank.add(box(0,0,0,1.66,.068,.67,dark,.022))
  for(const d of [-1,1]){
    tank.add(box(0,.87,d*.3,1.66,.068,.07,dark,.022),box(d*.79,.87,0,.08,.068,.56,dark,.016))
  }
  for(const y of [0,.87]) tank.add(box(0,y+.019,.34,1.61,.014,.01,brass))
  const flakes = Array.from({length:5},()=>oval(0,0,0,.021,.015,.017,flat(0xffda70)))
  flakes.forEach(m=>tank.add(m))
  tank.add(box(0,.43,-.3,1.6,.85,.02,flat(0x175059)),box(0,.815,-.27,1.57,.014,.04,flat(0x91dacf)))
  for(const d of [-1,1]){
    tank.add(box(d*.79,.43,.31,.025,.83,.025,brass))
    for(let j=0;j<6;j++)tank.add(oval(d*(.56+.037*j),.21,-.13,.045,.13+.16*rand(),.04,0x4a9865))
  }
  for(let j=0;j<35;j++)tank.add(oval(rand()*1.46-.73,.063,rand()*.47-.23,.08,.047,.064,j%2?0xcab18e:0x64797b))
  tank.add(box(0,.43,0,1.58,.81,.62,new T.MeshBasicMaterial({transparent:true,opacity:.08,color:0xa1ffff,depthWrite:false})))
  // Miniature Magikarp modeled from the supplied side view. Local +X is forward.
  const fish=new T.Group(), fan=new T.Group()
  fish.scale.setScalar(.94);tank.add(fish);fish.add(fan);fan.position.x=-.139
  const coral=new T.MeshStandardMaterial({color:0xf75936,emissive:0x9e2913,roughness:.55})
  const goldFin=flat(0xffcd62), silk=flat(0xfff6f3), ink=flat(0x311d23)
  const finShape=(parent:T.Group,points:number[][],finish:Finish)=>{
    const shape=new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)))
    const part=mesh(new T.ExtrudeGeometry(shape,{depth:.008,bevelThickness:.003,bevelSize:.002,bevelSegments:2}),0,0,-.004,finish)
    parent.add(part)
  }
  fish.add(oval(0,0,0,.166,.128,.099,coral),oval(.061,.006,0,.113,.121,.102,coral))
  finShape(fish,[[.017,.105],[.034,.216],[-.009,.168],[-.068,.253],[-.067,.165],[-.113,.17],[-.065,.098]],goldFin)
  finShape(fish,[[.067,-.092],[.081,-.167],[.046,-.151],[.013,-.202],[-.004,-.17],[-.071,-.187],[-.032,-.1]],goldFin)
  finShape(fan,[[0,.012],[-.052,.045],[-.11,.064],[-.155,.065],[-.132,.038],[-.115,-.014],[-.089,-.045],[-.077,-.11],[-.046,-.145],[-.018,-.097],[.005,-.028]],silk)
  stroke(fan,[[-.154,.067,0],[-.089,.064,0],[-.002,.019,0],[-.01,-.076,0],[-.046,-.145,0]],.007,coral)
  const lips=mesh(new T.TorusGeometry(.04,.01,8,28),.175,0,0,flat(0xfba599))
  lips.rotation.y=Math.PI/2;lips.scale.x=.72
  fish.add(lips,oval(.175,0,0,.004,.037,.027,ink))
  const fins:T.Group[]=[], barbels:T.Group[]=[]
  for(const d of [-1,1]){
    fish.add(oval(.089,.037,d*.091,.042,.042,.018,ink),
      oval(.089,.037,d*.095,.038,.038,.019,silk),
      oval(.092,.041,d*.114,.008,.009,.004,ink))
    const wing=new T.Group(),barbel=new T.Group()
    fish.add(wing,barbel);fins.push(wing);barbels.push(barbel)
    wing.position.set(.05,-.021,d*.103)
    finShape(wing,[[0,0],[-.041,.042],[-.162,.046],[-.098,-.008],[-.086,-.065]],silk)
    stroke(wing,[[0,0,0],[-.046,.044,0],[-.16,.047,0]],.006,coral)
    barbel.position.set(.127,-.019,d*.075)
    stroke(barbel,[[0,0,0],[-.026,-.032,d*.036],[-.038,-.13,d*.052],[-.072,-.205,d*.063],[-.12,-.228,d*.064]],.006,goldFin)
  }
  const pearls=Array.from({length:6},()=>{const m=oval(0,0,.16,.014,.014,.014,flat(0xb7e9e2));tank.add(m);return m})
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
  function animate(time: number, pet: number) {
    const sec = time * 0.001;
    const now = new Date();
    const seconds =
      (now.getHours() % 12) * 3600 +
      now.getMinutes() * 60 +
      now.getSeconds() +
      (time === 0 ? 0 : now.getMilliseconds() * 0.001);
    serve(sec);
    for(const play of players) play(sec);
    const feeding = sec%shiftSeconds-12
    const approach = T.MathUtils.smootherstep(feeding,1.85,3.6)-T.MathUtils.smootherstep(feeding,5,6.8)
    const phase=sec*Math.PI/5, beat=Math.sin(sec*5)
    const swim = 1-approach
    const nibble = Math.sin(feeding*13)*approach
    fish.position.set(.396*Math.sin(phase)*swim,.44+.056*Math.sin(2*phase)*swim+.137*approach+.013*nibble,.102*Math.cos(phase)*swim)
    fish.rotation.y=Math.atan2(.102*Math.sin(phase)*swim,.396*Math.cos(phase)*swim-approach)
    fish.rotation.z=.075*Math.cos(phase*2)*swim+.39*approach+.07*nibble
    flakes.forEach((flake,i)=>{
      const release=3.12+i*.235, age=feeding-release
      flake.visible=age>=0 && age<.86
      if(!flake.visible)return
      const drift=T.MathUtils.smoothstep(age,.24,.86)
      const x=(-.14+.042*Math.sin(release*12))/.81
      const y=(2.535+.032*Math.cos(release*12)-.088-1.44)/.81
      flake.position.set(T.MathUtils.lerp(x,-.16,drift),age<.24?y-(y-.81)*(age/.24)**2:.81-.175*drift,.025*Math.sin(i+age*6))
    })
    fan.rotation.y=.48*beat
    fins.forEach((wing,i)=>{
      wing.rotation.y=(i?1:-1)*(.29+.19*Math.sin(sec*4))
      barbels[i].rotation.z=.13*Math.sin(sec*3+i*.5)
    })
    pearls.forEach((p,i)=>p.position.set(-.57+.04*Math.sin(sec+i),.12+(i*.112+sec*.14)%.67,.16))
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
    const lift = Math.sin(Math.PI * pet) ** 2;
    head.rotation.y = .24 * lift;
    back.scale.y = 1 + .085 * lift + 0.034 * breath;
    head.position.y = 0.234 + .115 * lift + 0.006 * breath;
    head.rotation.z = -0.16 + .21 * lift + 0.011 * breath;
    tail.position.y = .045 * lift * Math.sin(12 * pet) +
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
  return {cat, animate, screen};
}
