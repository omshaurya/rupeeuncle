import {
  BoxGeometry, CanvasTexture, Color, CylinderGeometry, DirectionalLight, DynamicDrawUsage, HemisphereLight,
  InstancedMesh, MathUtils, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, Object3D, PCFShadowMap,
  PerspectiveCamera, PlaneGeometry, Raycaster, RepeatWrapping, Scene, ShadowMaterial, SRGBColorSpace,
  Vector2, Vector3, WebGLRenderer,
} from "three";
import type { YearlyRow } from "../../types/calculator";

export const MAX_YEARS = 30;
const MAX_COINS = 5000;
const ROW_WIDTH = 10;
const THICKNESS = 0.34; // of a coin, relative to its radius

export interface CoinPalette {
  invested: string;
  growth: string;
}

export interface CoinScene {
  update(rows: YearlyRow[]): void;
  setPalette(palette: CoinPalette): void;
  dispose(): void;
}

interface Options {
  palette: CoinPalette;
  still: boolean;
  /** The year being pointed at (or the last one) and where its top coin sits, in CSS pixels. */
  onMark(index: number, x: number, y: number): void;
  /** Called once if this device takes too long to draw the scene. */
  onSlow: () => void;
}

// Repeatable per-coin wobble, so stacks look hand-placed but never flicker between frames.
const wobble = (n: number) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return (s - Math.floor(s)) * 2 - 1;
};

function faceTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  g.fillStyle = "#fff";
  g.fillRect(0, 0, 256, 256);
  g.strokeStyle = g.fillStyle = "rgba(0,0,0,.34)";
  g.lineWidth = 7;
  g.beginPath();
  g.arc(128, 128, 104, 0, Math.PI * 2);
  g.stroke();
  g.font = "700 138px 'Figtree Variable', sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("₹", 128, 136);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function edgeTexture() {
  const c = document.createElement("canvas");
  c.width = 8;
  c.height = 32;
  const g = c.getContext("2d")!;
  g.fillStyle = "#fff";
  g.fillRect(0, 0, 8, 32);
  g.fillStyle = "rgba(0,0,0,.2)";
  g.fillRect(0, 0, 3, 32);
  g.fillStyle = "rgba(0,0,0,.5)";
  g.fillRect(0, 28, 8, 4);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.wrapS = RepeatWrapping;
  t.repeat.set(56, 1);
  return t;
}

export function createCoinScene(canvas: HTMLCanvasElement, { palette, still, onMark, onSlow }: Options): CoinScene {
  // Without a graphics chip the browser draws 3D on the processor, which freezes the page. The bars stay instead.
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, failIfMajorPerformanceCaveat: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  const scene = new Scene();
  const camera = new PerspectiveCamera(26, 1, 0.1, 100);

  scene.add(new HemisphereLight(0xffffff, 0xd9a06a, 2));
  const sun = new DirectionalLight(0xffffff, 2.3);
  sun.position.set(-5, 11, 7);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 12, bottom: -8, near: 1, far: 30 });
  sun.shadow.radius = 3;
  sun.shadow.bias = -0.0015;
  scene.add(sun);

  const face = faceTexture();
  const edge = edgeTexture();
  const cap = new MeshStandardMaterial({ map: face, roughness: 0.5, metalness: 0.15 });
  const side = new MeshStandardMaterial({ map: edge, roughness: 0.55, metalness: 0.15 });
  const coin = new CylinderGeometry(1, 1, 1, 40, 1);
  const coins = new InstancedMesh(coin, [side, cap, cap], MAX_COINS);
  coins.instanceMatrix.setUsage(DynamicDrawUsage);
  coins.castShadow = coins.receiveShadow = true;
  coins.frustumCulled = false;
  coins.count = 0;
  scene.add(coins);

  const floor = new Mesh(new PlaneGeometry(60, 40), new ShadowMaterial({ color: 0x4a1f00, opacity: 0.3 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Invisible columns make each year easy to point at, however thin its stack is.
  const hitMaterial = new MeshBasicMaterial();
  const hitGeometry = new BoxGeometry(1, 1, 1);
  const hits = Array.from({ length: MAX_YEARS }, () => new Mesh(hitGeometry, hitMaterial));

  // Heights are shares of the largest balance.
  const stacks = Array.from({ length: MAX_YEARS }, () => ({ invested: 0, total: 0, toInvested: 0, toTotal: 0, delay: 0 }));
  let years = 0;
  let spread = 0; // animated year count, so stacks slide apart when the period changes
  let marked = -1;
  let frame = 0;
  let last = 0;
  let clock = 0;
  let slowFrames = 0;
  let onScreen = true;
  const tilt = new Vector2();
  const toTilt = new Vector2();
  const colors = { invested: new Color(palette.invested), growth: new Color(palette.growth) };
  const dummy = new Object3D();
  const point = new Vector3();
  const matrix = new Matrix4();

  // Tall canvases get taller stacks, so the row fills the space on phones and desktops alike.
  let peakHeight = 6;
  const radius = () => Math.min(0.5, (ROW_WIDTH / Math.max(spread, 1)) * 0.46);
  function place(i: number, out: Vector3) {
    const t = spread > 1 ? i / (spread - 1) : 0.5;
    const span = ROW_WIDTH - radius() * 2;
    // A shallow arc: early years sit back, the final ones come towards the viewer.
    return out.set((t - 0.5) * span, 0, t * t * 4.2 - 2.4);
  }

  function layout() {
    const r = radius();
    const h = r * THICKNESS;
    let n = 0;
    for (let i = 0; i < MAX_YEARS; i++) {
      const s = stacks[i];
      const count = Math.round(s.total * peakHeight / h);
      if (!count) continue;
      const own = Math.round(s.invested * peakHeight / h);
      place(i, point);
      for (let k = 0; k < count && n < MAX_COINS; k++) {
        const seed = i * 211 + k;
        dummy.position.set(point.x + wobble(seed) * r * 0.045, (k + 0.5) * h, point.z + wobble(seed + 0.5) * r * 0.045);
        dummy.rotation.y = wobble(seed + 0.25) * 0.5 + Math.PI / 2;
        dummy.scale.set(r, h * 0.97, r);
        dummy.updateMatrix();
        coins.setMatrixAt(n, dummy.matrix);
        coins.setColorAt(n, k < own ? colors.invested : colors.growth);
        n++;
      }
    }
    coins.count = n;
    coins.instanceMatrix.needsUpdate = true;
    if (coins.instanceColor) coins.instanceColor.needsUpdate = true;
  }

  function aim() {
    const aspect = camera.aspect;
    const half = MathUtils.degToRad(camera.fov / 2);
    // Fit the whole row by width on phones and by height on wide canvases.
    const distance = Math.max((peakHeight + 2.2) / 2 / Math.tan(half), (ROW_WIDTH + 1.6) / 2 / Math.tan(half) / aspect) + 2;
    const middle = peakHeight * 0.46;
    const yaw = -0.34 + tilt.x * 0.16;
    const pitch = 0.3 + tilt.y * 0.08;
    camera.position.set(Math.sin(yaw) * Math.cos(pitch) * distance, middle + Math.sin(pitch) * distance, Math.cos(yaw) * Math.cos(pitch) * distance);
    camera.lookAt(0, middle, 0);
    camera.updateMatrixWorld();
  }

  function mark() {
    const i = marked >= 0 && marked < years ? marked : years - 1;
    if (i < 0) return;
    place(i, point);
    point.y = stacks[i].total * peakHeight + 0.12;
    point.project(camera);
    onMark(i, (point.x + 1) / 2 * canvas.clientWidth, (1 - point.y) / 2 * canvas.clientHeight);
  }

  function step(dt: number) {
    let moving = false;
    const ease = (from: number, to: number, rate: number) => {
      if (Math.abs(to - from) < 0.0004) return to;
      moving = true;
      return from + (to - from) * (1 - Math.exp(-rate * dt));
    };
    clock += dt;
    spread = ease(spread, years, 9);
    for (const s of stacks) {
      if (clock < s.delay) { moving = true; continue; }
      s.invested = ease(s.invested, s.toInvested, 7);
      s.total = ease(s.total, s.toTotal, 7);
    }
    tilt.x = ease(tilt.x, toTilt.x, 5);
    tilt.y = ease(tilt.y, toTilt.y, 5);
    return moving;
  }

  // Draw only while something is changing; an idle page costs nothing.
  function tick(now: number) {
    frame = 0;
    slowFrames = last && now - last > 180 ? slowFrames + 1 : 0;
    if (slowFrames === 3) return onSlow(); // three in a row, so a busy moment or a hidden tab doesn't count
    const dt = still ? 10 : Math.min((now - last) / 1000 || 0.016, 0.05);
    last = now;
    const moving = step(dt);
    layout();
    aim();
    renderer.render(scene, camera);
    mark();
    if (moving) wake();
    else last = 0;
  }
  function wake() {
    if (!frame && onScreen) frame = requestAnimationFrame(tick);
  }

  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    peakHeight = MathUtils.clamp((ROW_WIDTH + 1.6) / camera.aspect - 2.6, 5.4, 9);
    camera.updateProjectionMatrix();
    wake();
  }
  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  const visibility = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    if (onScreen) wake();
    else { cancelAnimationFrame(frame); frame = last = 0; }
  });
  visibility.observe(canvas);

  const raycaster = new Raycaster();
  const pointer = new Vector2();
  function move(event: PointerEvent) {
    const box = canvas.getBoundingClientRect();
    pointer.set(((event.clientX - box.left) / box.width) * 2 - 1, 1 - ((event.clientY - box.top) / box.height) * 2);
    if (!still && event.pointerType === "mouse") toTilt.copy(pointer);
    raycaster.setFromCamera(pointer, camera);
    const width = (ROW_WIDTH / Math.max(years, 1));
    for (let i = 0; i < years; i++) {
      place(i, point);
      hits[i].matrixWorld.copy(matrix.makeScale(width, peakHeight + 1, radius() * 2).setPosition(point.x, peakHeight / 2, point.z));
    }
    const hit = raycaster.intersectObjects(hits.slice(0, years), false)[0];
    marked = hit ? hits.indexOf(hit.object as Mesh<BoxGeometry, MeshBasicMaterial>) : -1;
    wake();
  }
  function leave() {
    marked = -1;
    toTilt.set(0, 0);
    wake();
  }
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerdown", move);
  canvas.addEventListener("pointerleave", leave);

  return {
    update(rows) {
      const first = years === 0;
      years = Math.min(rows.length, MAX_YEARS);
      if (first) spread = years;
      const peak = Math.max(...rows.map(row => row.balance), 1);
      stacks.forEach((s, i) => {
        const row = i < years ? rows[i] : undefined;
        s.toTotal = row ? Math.max(row.balance / peak, 0.008) : 0;
        s.toInvested = row ? row.invested / peak : 0;
        s.delay = first && !still ? 0.15 + i * 0.045 : 0;
      });
      if (marked >= years) marked = -1;
      wake();
    },
    setPalette(next) {
      colors.invested.set(next.invested);
      colors.growth.set(next.growth);
      wake();
    },
    dispose() {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      visibility.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerdown", move);
      canvas.removeEventListener("pointerleave", leave);
      for (const item of [coin, coins, cap, side, face, edge, floor.geometry, floor.material, hitGeometry, hitMaterial, sun.shadow]) item.dispose();
      renderer.dispose();
    },
  };
}
