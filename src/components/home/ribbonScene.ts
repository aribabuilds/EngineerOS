/**
 * The hero "core": a glossy neon ribbon (pink, purple, royal blue, orange)
 * slowly rotating, with a soft additive halo standing in for bloom. Plain
 * three.js, imported lazily and only on desktop without reduced motion.
 */
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  DoubleSide,
  Group,
  Mesh,
  PerspectiveCamera,
  Scene,
  ShaderMaterial,
  Vector3,
  WebGLRenderer,
} from "three";

const SEG = 420;
const ACROSS = 14;
const WIDTH = 0.62;
const TWISTS = 3; // half twists: odd keeps it a single, Möbius-like surface

function centre(t: number, out: Vector3) {
  // A gently lobed loop with a vertical wave, so the ribbon reads in depth.
  const r = 1.55 + 0.22 * Math.cos(3 * t);
  return out.set(r * Math.cos(t), 0.42 * Math.sin(2 * t), r * Math.sin(t));
}

function buildGeometry() {
  const pos = new Float32Array((SEG + 1) * (ACROSS + 1) * 3);
  const uv = new Float32Array((SEG + 1) * (ACROSS + 1) * 2);
  const p = new Vector3();
  const p2 = new Vector3();
  const tan = new Vector3();
  const nrm = new Vector3();
  const bin = new Vector3();
  const w = new Vector3();
  const up = new Vector3(0, 1, 0);

  for (let i = 0; i <= SEG; i++) {
    const t = (i / SEG) * Math.PI * 2;
    centre(t, p);
    centre(t + 0.001, p2);
    tan.subVectors(p2, p).normalize();
    bin.crossVectors(tan, up).normalize();
    nrm.crossVectors(bin, tan).normalize();
    const a = (TWISTS / 2) * t;
    w.copy(nrm).multiplyScalar(Math.cos(a)).addScaledVector(bin, Math.sin(a));
    for (let j = 0; j <= ACROSS; j++) {
      const s = j / ACROSS - 0.5;
      const k = (i * (ACROSS + 1) + j) * 3;
      pos[k] = p.x + w.x * s * WIDTH;
      pos[k + 1] = p.y + w.y * s * WIDTH;
      pos[k + 2] = p.z + w.z * s * WIDTH;
      const q = (i * (ACROSS + 1) + j) * 2;
      uv[q] = i / SEG;
      uv[q + 1] = j / ACROSS;
    }
  }

  const idx: number[] = [];
  for (let i = 0; i < SEG; i++) {
    for (let j = 0; j < ACROSS; j++) {
      const a = i * (ACROSS + 1) + j;
      const b = a + ACROSS + 1;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(pos, 3));
  g.setAttribute("uv", new BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

const gradientGlsl = /* glsl */ `
  vec3 neon(float u) {
    vec3 pink = vec3(1.0, 0.31, 0.69);
    vec3 purple = vec3(0.66, 0.33, 0.97);
    vec3 blue = vec3(0.23, 0.42, 1.0);
    vec3 orange = vec3(1.0, 0.54, 0.0);
    float x = fract(u) * 4.0;
    if (x < 1.0) return mix(pink, purple, smoothstep(0.0, 1.0, x));
    if (x < 2.0) return mix(purple, blue, smoothstep(0.0, 1.0, x - 1.0));
    if (x < 3.0) return mix(blue, orange, smoothstep(0.0, 1.0, x - 2.0));
    return mix(orange, pink, smoothstep(0.0, 1.0, x - 3.0));
  }
`;

const ribbonVert = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vView;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vN = normalize(normalMatrix * normal);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;

const ribbonFrag = /* glsl */ `
  ${gradientGlsl}
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vView;
  void main() {
    vec3 n = normalize(gl_FrontFacing ? vN : -vN);
    vec3 base = neon(vUv.x);
    vec3 l1 = normalize(vec3(0.4, 0.8, 0.6));
    vec3 l2 = normalize(vec3(-0.7, -0.2, 0.5));
    float diff = 0.45 + 0.55 * max(dot(n, l1), 0.0);
    vec3 h = normalize(l1 + vView);
    float spec = pow(max(dot(n, h), 0.0), 48.0);
    float spec2 = pow(max(dot(n, normalize(l2 + vView)), 0.0), 24.0) * 0.35;
    float fres = pow(1.0 - abs(dot(n, vView)), 2.0);
    float edge = smoothstep(0.0, 0.12, vUv.y) * smoothstep(1.0, 0.88, vUv.y);
    vec3 col = base * diff * 1.05 + vec3(spec + spec2) * 0.9 + base * fres * 0.9;
    col += base * (1.0 - edge) * 0.6;
    gl_FragColor = vec4(col, 1.0);
  }
`;

const haloVert = /* glsl */ `
  uniform float uGrow;
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vView;
  void main() {
    vUv = uv;
    vec3 p = position + normal * uGrow;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vN = normalize(normalMatrix * normal);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;

const haloFrag = /* glsl */ `
  ${gradientGlsl}
  uniform float uAlpha;
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vView;
  void main() {
    float across = 1.0 - abs(vUv.y - 0.5) * 2.0;
    float a = uAlpha * (0.35 + 0.65 * across);
    gl_FragColor = vec4(neon(vUv.x) * a, a);
  }
`;

export function mountRibbon(canvas: HTMLCanvasElement, onReady: () => void): () => void {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const camera = new PerspectiveCamera(34, 1, 0.1, 50);
  camera.position.set(0, 1.4, 6.4);
  camera.lookAt(0, 0, 0);

  const geometry = buildGeometry();
  const group = new Group();
  group.rotation.set(0.32, 0, -0.22);

  const ribbon = new Mesh(
    geometry,
    new ShaderMaterial({ vertexShader: ribbonVert, fragmentShader: ribbonFrag, side: DoubleSide }),
  );
  group.add(ribbon);

  // Two inflated additive shells give the soft "bloom" around the ribbon.
  const halos = [
    { grow: 0.05, alpha: 0.22 },
    { grow: 0.13, alpha: 0.08 },
  ].map(
    ({ grow, alpha }) =>
      new Mesh(
        geometry,
        new ShaderMaterial({
          vertexShader: haloVert,
          fragmentShader: haloFrag,
          uniforms: { uGrow: { value: grow }, uAlpha: { value: alpha } },
          side: DoubleSide,
          transparent: true,
          depthWrite: false,
          blending: AdditiveBlending,
        }),
      ),
  );
  halos.forEach((h) => group.add(h));
  scene.add(group);

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  let raf = 0;
  let visible = true;
  let first = true;
  let last = performance.now();

  // Pointer tilt: the ribbon leans gently towards the mouse.
  const pointer = { x: 0, y: 0 };
  const tilt = { x: 0, y: 0 };
  const onPointer = (e: PointerEvent) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener("pointermove", onPointer, { passive: true });

  // One full turn about every 18 seconds.
  const SPIN = (Math.PI * 2) / 18000;
  let spin = 0;
  const frame = (t: number) => {
    const dt = Math.min(64, t - last);
    last = t;
    spin += dt * SPIN;
    tilt.x += (pointer.y * 0.18 - tilt.x) * 0.04;
    tilt.y += (pointer.x * 0.35 - tilt.y) * 0.04;
    group.rotation.y = spin + tilt.y;
    group.rotation.x = 0.32 + Math.sin(t * 0.0006) * 0.1 + tilt.x;
    // A slow float up and down.
    group.position.y = Math.sin(t * 0.0009) * 0.14;
    renderer.render(scene, camera);
    if (first) {
      first = false;
      onReady();
    }
    raf = requestAnimationFrame(frame);
  };
  const play = () => {
    cancelAnimationFrame(raf);
    if (!visible || document.hidden) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };

  // Only render while the hero is on screen and the tab is visible.
  const io = new IntersectionObserver((entries) => {
    visible = entries.some((e) => e.isIntersecting);
    play();
  });
  io.observe(canvas);
  document.addEventListener("visibilitychange", play);
  play();

  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    document.removeEventListener("visibilitychange", play);
    window.removeEventListener("pointermove", onPointer);
    geometry.dispose();
    ribbon.material.dispose();
    halos.forEach((h) => h.material.dispose());
    renderer.dispose();
  };
}
