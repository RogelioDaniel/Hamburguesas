"use client";

import * as React from "react";
import * as THREE from "three";

const TIMELINE = {
  assembleEnd: 2400,
  admireEnd: 2950,
  impact: 3500,
  splatEnd: 4400,
  ketchupHoldEnd: 5900,
  drainEnd: 8500,
  hardStop: 10800,
};

const BRAND = {
  bun: 0xe5a64a,
  bunTop: 0xf0b85a,
  bunCrumb: 0xffdc8a,
  bunToast: 0xb8662a,
  bunDarkToast: 0x87421f,
  patty: 0x5a2e1b,
  veggiePatty: 0x713d25,
  cheese: 0xffd750,
  oaxaca: 0xffefbd,
  lettuce: 0x72aa35,
  tomato: 0xe83a25,
  avocado: 0x9fc84a,
  pickle: 0x557d27,
  jalapeno: 0x3f7f2b,
  onion: 0xa95c91,
  bacon: 0xb83b27,
  cream: 0xf5e3cd,
  ink: 0x1b1b1b,
  white: 0xffffff,
};

type IngredientKind =
  | "bottomBun"
  | "beefPatty"
  | "veggiePatty"
  | "cheddar"
  | "oaxaca"
  | "lettuce"
  | "tomato"
  | "avocado"
  | "pickle"
  | "jalapeno"
  | "onion"
  | "bacon"
  | "topBun";

interface RecipeLayer {
  kind: IngredientKind;
  status: string;
}

interface BurgerRecipe {
  name: string;
  layers: RecipeLayer[];
}

interface MaterialProfile {
  mass: number;
  restitution: number;
  linearDamping: number;
  angularDamping: number;
  stiffness: number;
  compressionDamping: number;
  maxCompression: number;
  poisson: number;
  wobble: number;
  clearance: number;
}

interface LayerBody {
  kind: IngredientKind;
  root: THREE.Group;
  visual: THREE.Object3D;
  minY: number;
  maxY: number;
  targetY: number;
  velocity: THREE.Vector3;
  compactVelocity: THREE.Vector3;
  spin: number;
  vy: number;
  angle: number;
  angularVelocity: number;
  compression: number;
  compressionVelocity: number;
  active: boolean;
  sleeping: boolean;
  sleepFrames: number;
  inContact: boolean;
  startTime: number;
  profile: MaterialProfile;
}

interface BurgerAssembly {
  recipe: BurgerRecipe;
  root: THREE.Group;
  stack: LayerBody[];
  bottomY: number;
  position: THREE.Vector3;
  scale: number;
}

interface AssemblyBlueprint {
  recipe: BurgerRecipe;
  position: THREE.Vector3;
  scale: number;
  startDelay: number;
  cadence: number;
}

const BURGER_RECIPES: BurgerRecipe[] = [
  {
    name: "La Clásica",
    layers: [
      { kind: "bottomBun", status: "Tostando el pan" },
      { kind: "beefPatty", status: "Carne Angus al fuego" },
      { kind: "cheddar", status: "Cheddar fundido" },
      { kind: "lettuce", status: "Lechuga crujiente" },
      { kind: "tomato", status: "Jitomate de la casa" },
      { kind: "topBun", status: "Cerrando la burger" },
    ],
  },
  {
    name: "La Oaxaca",
    layers: [
      { kind: "bottomBun", status: "Tostando el pan" },
      { kind: "beefPatty", status: "Carne Angus al fuego" },
      { kind: "oaxaca", status: "Queso Oaxaca" },
      { kind: "lettuce", status: "Lechuga crujiente" },
      { kind: "tomato", status: "Jitomate de la casa" },
      { kind: "avocado", status: "Aguacate Hass" },
      { kind: "topBun", status: "Cerrando la burger" },
    ],
  },
  {
    name: "Doble Fuego",
    layers: [
      { kind: "bottomBun", status: "Tostando el pan" },
      { kind: "beefPatty", status: "Primera carne al fuego" },
      { kind: "cheddar", status: "Cheddar fundido" },
      { kind: "beefPatty", status: "Va la doble carne" },
      { kind: "oaxaca", status: "Queso Oaxaca" },
      { kind: "jalapeno", status: "Jalapeño tatemado" },
      { kind: "topBun", status: "Cerrando la burger" },
    ],
  },
  {
    name: "La Norteña",
    layers: [
      { kind: "bottomBun", status: "Tostando el pan" },
      { kind: "beefPatty", status: "Carne Angus al fuego" },
      { kind: "cheddar", status: "Cheddar fundido" },
      { kind: "bacon", status: "Tocino bien crujiente" },
      { kind: "onion", status: "Cebolla morada" },
      { kind: "pickle", status: "Pepinillos de la casa" },
      { kind: "topBun", status: "Cerrando la burger" },
    ],
  },
  {
    name: "La Verde",
    layers: [
      { kind: "bottomBun", status: "Tostando el pan" },
      { kind: "veggiePatty", status: "Medallón a la plancha" },
      { kind: "avocado", status: "Aguacate Hass" },
      { kind: "tomato", status: "Jitomate de la casa" },
      { kind: "onion", status: "Cebolla morada" },
      { kind: "lettuce", status: "Lechuga crujiente" },
      { kind: "topBun", status: "Cerrando la burger" },
    ],
  },
];

const MATERIAL_PROFILES: Record<IngredientKind, MaterialProfile> = {
  bottomBun: {
    mass: 0.75,
    restitution: 0.18,
    linearDamping: 0.45,
    angularDamping: 9,
    stiffness: 100,
    compressionDamping: 14,
    maxCompression: 0.18,
    poisson: 0.42,
    wobble: 0.24,
    clearance: 0.012,
  },
  beefPatty: {
    mass: 1.8,
    restitution: 0.05,
    linearDamping: 0.55,
    angularDamping: 12,
    stiffness: 170,
    compressionDamping: 22,
    maxCompression: 0.055,
    poisson: 0.24,
    wobble: 0.08,
    clearance: 0.008,
  },
  veggiePatty: {
    mass: 1.5,
    restitution: 0.05,
    linearDamping: 0.58,
    angularDamping: 11,
    stiffness: 145,
    compressionDamping: 20,
    maxCompression: 0.08,
    poisson: 0.28,
    wobble: 0.11,
    clearance: 0.008,
  },
  cheddar: {
    mass: 0.35,
    restitution: 0.02,
    linearDamping: 0.8,
    angularDamping: 15,
    stiffness: 65,
    compressionDamping: 15,
    maxCompression: 0.2,
    poisson: 0.5,
    wobble: 0.2,
    clearance: 0.006,
  },
  oaxaca: {
    mass: 0.3,
    restitution: 0.01,
    linearDamping: 0.86,
    angularDamping: 16,
    stiffness: 58,
    compressionDamping: 16,
    maxCompression: 0.26,
    poisson: 0.55,
    wobble: 0.22,
    clearance: 0.006,
  },
  lettuce: {
    mass: 0.18,
    restitution: 0.28,
    linearDamping: 0.34,
    angularDamping: 7,
    stiffness: 72,
    compressionDamping: 12,
    maxCompression: 0.3,
    poisson: 0.46,
    wobble: 0.64,
    clearance: 0.01,
  },
  tomato: {
    mass: 0.45,
    restitution: 0.1,
    linearDamping: 0.68,
    angularDamping: 12,
    stiffness: 92,
    compressionDamping: 17,
    maxCompression: 0.16,
    poisson: 0.45,
    wobble: 0.2,
    clearance: 0.008,
  },
  avocado: {
    mass: 0.48,
    restitution: 0.08,
    linearDamping: 0.72,
    angularDamping: 13,
    stiffness: 84,
    compressionDamping: 17,
    maxCompression: 0.18,
    poisson: 0.48,
    wobble: 0.18,
    clearance: 0.008,
  },
  pickle: {
    mass: 0.18,
    restitution: 0.2,
    linearDamping: 0.42,
    angularDamping: 9,
    stiffness: 105,
    compressionDamping: 15,
    maxCompression: 0.12,
    poisson: 0.38,
    wobble: 0.38,
    clearance: 0.007,
  },
  jalapeno: {
    mass: 0.15,
    restitution: 0.24,
    linearDamping: 0.38,
    angularDamping: 8,
    stiffness: 112,
    compressionDamping: 14,
    maxCompression: 0.1,
    poisson: 0.34,
    wobble: 0.48,
    clearance: 0.007,
  },
  onion: {
    mass: 0.15,
    restitution: 0.2,
    linearDamping: 0.44,
    angularDamping: 9,
    stiffness: 102,
    compressionDamping: 15,
    maxCompression: 0.1,
    poisson: 0.34,
    wobble: 0.42,
    clearance: 0.007,
  },
  bacon: {
    mass: 0.22,
    restitution: 0.12,
    linearDamping: 0.5,
    angularDamping: 10,
    stiffness: 120,
    compressionDamping: 17,
    maxCompression: 0.08,
    poisson: 0.32,
    wobble: 0.34,
    clearance: 0.007,
  },
  topBun: {
    mass: 0.65,
    restitution: 0.22,
    linearDamping: 0.42,
    angularDamping: 9,
    stiffness: 94,
    compressionDamping: 13,
    maxCompression: 0.22,
    poisson: 0.45,
    wobble: 0.3,
    clearance: 0.012,
  },
};

const PHYSICS_STEP = 1 / 60;
const MAX_PHYSICS_STEPS = 3;
const GRAVITY = 31;
const SPAWN_HEIGHT = 4.8;
const SETTLE_WINDOW = 170;

function randomIndex(length: number) {
  if (length <= 1) return 0;
  try {
    const random = new Uint32Array(1);
    crypto.getRandomValues(random);
    return random[0] % length;
  } catch {
    return Math.floor(Math.random() * length);
  }
}

function chooseRecipe() {
  return BURGER_RECIPES[randomIndex(BURGER_RECIPES.length)];
}

function chooseSupportingRecipes(lead: BurgerRecipe, count: number) {
  const pool = BURGER_RECIPES.filter((recipe) => recipe.name !== lead.name);
  const supporting: BurgerRecipe[] = [];

  while (supporting.length < count && pool.length > 0) {
    supporting.push(pool.splice(randomIndex(pool.length), 1)[0]);
  }

  return supporting;
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const easeOutCubic = (value: number) => 1 - Math.pow(1 - value, 3);
const easeInCubic = (value: number) => value * value * value;
const easeInOutCubic = (value: number) =>
  value < 0.5
    ? 4 * value * value * value
    : 1 - Math.pow(-2 * value + 2, 3) / 2;
const easeOutBack = (value: number) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(value - 1, 3) + c1 * Math.pow(value - 1, 2);
};

function makeToonGradient() {
  const data = new Uint8Array([80, 145, 210, 255]);
  const texture = new THREE.DataTexture(
    data,
    data.length,
    1,
    THREE.RedFormat
  );
  texture.minFilter = THREE.NearestFilter;
  texture.magFilter = THREE.NearestFilter;
  texture.needsUpdate = true;
  return texture;
}

const KETCHUP_FRAGMENT = /* glsl */ `
  precision highp float;

  varying vec2 vUv;
  uniform float uMode;
  uniform float uProgress;
  uniform float uTime;
  uniform float uAspect;

  float hash(float n) {
    return fract(sin(n * 127.1) * 43758.5453123);
  }

  float circle(vec2 uv, vec2 center, float radius, float softness) {
    vec2 delta = uv - center;
    delta.x *= uAspect;
    return 1.0 - smoothstep(radius - softness, radius, length(delta));
  }

  void main() {
    float alpha = 0.0;
    float highlight = 0.0;

    if (uMode > 0.5 && uMode < 1.5) {
      vec2 center = vec2(0.56, 0.53);
      vec2 delta = vUv - center;
      delta.x *= uAspect;
      float angle = atan(delta.y, delta.x);
      float wobble = 1.0 + 0.10 * sin(angle * 9.0 + uTime * 0.009)
        + 0.055 * sin(angle * 17.0 - uTime * 0.013);
      float radius = uProgress * 1.85 * wobble;
      alpha = 1.0 - smoothstep(radius - 0.055, radius, length(delta));

      float drops = 0.0;
      drops += circle(vUv, center + vec2(-0.31, 0.24), uProgress * 0.15, 0.025);
      drops += circle(vUv, center + vec2(0.34, 0.19), uProgress * 0.11, 0.025);
      drops += circle(vUv, center + vec2(-0.38, -0.20), uProgress * 0.10, 0.022);
      drops += circle(vUv, center + vec2(0.29, -0.28), uProgress * 0.13, 0.022);
      alpha = max(alpha, drops);
      highlight = smoothstep(radius - 0.07, radius - 0.025, length(delta)) * alpha;
    } else if (uMode > 1.5 && uMode < 2.5) {
      alpha = 1.0;
    } else if (uMode > 2.5) {
      float xCell = floor(vUv.x * 15.0);
      float cellX = abs(fract(vUv.x * 15.0) - 0.5);
      float streak = exp(-cellX * 20.0) * hash(xCell + 4.0);
      float wave = 0.018 * sin(vUv.x * 21.0 + uTime * 0.004)
        + 0.012 * sin(vUv.x * 47.0 - uTime * 0.003);
      float edge = 1.12 - uProgress * 1.42 + wave;
      edge += streak * 0.25 * (1.0 - smoothstep(0.45, 1.0, uProgress));
      alpha = 1.0 - smoothstep(edge - 0.018, edge + 0.018, vUv.y);
      highlight = (1.0 - smoothstep(0.0, 0.035, abs(vUv.y - edge))) * alpha;
    }

    float grain = (hash(floor(vUv.x * 180.0) + floor(vUv.y * 220.0) * 181.0) - 0.5) * 0.025;
    vec3 color = vec3(0.976, 0.094, 0.078) + vec3(highlight * 0.12 + grain);
    alpha = clamp(alpha, 0.0, 1.0);
    if (alpha < 0.002) discard;
    gl_FragColor = vec4(color, alpha);
  }
`;

interface BurgerLoaderProps {
  onDone: () => void;
}

export function BurgerLoader({ onDone }: BurgerLoaderProps) {
  const mountRef = React.useRef<HTMLDivElement>(null);
  const backdropRef = React.useRef<HTMLDivElement>(null);
  const curtainRef = React.useRef<SVGSVGElement>(null);
  const curtainPathRef = React.useRef<SVGPathElement>(null);
  const copyRef = React.useRef<HTMLDivElement>(null);
  const recipeNameRef = React.useRef<HTMLSpanElement>(null);
  const statusIndexRef = React.useRef(-1);
  const doneRef = React.useRef(false);
  const [status, setStatus] = React.useState("Tostando el pan");

  const finish = React.useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    onDone();
  }, [onDone]);

  React.useEffect(() => {
    const mount = mountRef.current;
    const backdrop = backdropRef.current;
    const curtain = curtainRef.current;
    const curtainPath = curtainPathRef.current;
    const copy = copyRef.current;
    const recipeName = recipeNameRef.current;
    if (!mount) return;

    const compactAtBoot =
      window.innerWidth < 640 ||
      window.innerWidth / Math.max(1, window.innerHeight) < 0.78;
    const recipe = chooseRecipe();
    const supportingRecipes = chooseSupportingRecipes(
      recipe,
      compactAtBoot ? 1 : 2
    );
    if (recipeName) recipeName.textContent = recipe.name;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      finish();
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.35));
    renderer.setClearColor(BRAND.cream, 1);
    renderer.autoClear = false;
    renderer.domElement.setAttribute("aria-hidden", "true");
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0.55, 7.1);
    camera.lookAt(0, 0.1, 0);

    scene.add(new THREE.HemisphereLight(0xfff8e8, 0x7d260e, 2.35));
    const keyLight = new THREE.DirectionalLight(BRAND.white, 3.1);
    keyLight.position.set(3.2, 5.5, 5);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0xff4a20, 1.2);
    rimLight.position.set(-4, 2, -3);
    scene.add(rimLight);

    const gradientMap = makeToonGradient();
    const resources: { dispose: () => void }[] = [gradientMap];
    const toonMaterials = new Map<number, THREE.MeshToonMaterial>();
    const flatMaterials = new Map<string, THREE.MeshBasicMaterial>();
    const toon = (color: number) => {
      const existing = toonMaterials.get(color);
      if (existing) return existing;
      const material = new THREE.MeshToonMaterial({ color, gradientMap });
      toonMaterials.set(color, material);
      resources.push(material);
      return material;
    };
    const flat = (color: number, options?: THREE.MeshBasicMaterialParameters) => {
      const key = [
        color,
        options?.side ?? THREE.FrontSide,
        options?.transparent ? 1 : 0,
        options?.opacity ?? 1,
        options?.depthWrite === false ? 0 : 1,
      ].join(":");
      const existing = flatMaterials.get(key);
      if (existing) return existing;
      const material = new THREE.MeshBasicMaterial({ color, ...options });
      flatMaterials.set(key, material);
      resources.push(material);
      return material;
    };
    const tracked = <T extends THREE.BufferGeometry>(geometry: T) => {
      resources.push(geometry);
      return geometry;
    };
    const outlinedMesh = (
      geometry: THREE.BufferGeometry,
      color: number,
      outline = 0.045
    ) => {
      const root = new THREE.Mesh(geometry, toon(color));
      const outlineMesh = new THREE.Mesh(
        geometry,
        flat(BRAND.ink, { side: THREE.BackSide })
      );
      outlineMesh.scale.setScalar(1 + outline);
      root.add(outlineMesh);
      return root;
    };

    const burger = new THREE.Group();
    burger.position.y = 0.18;
    scene.add(burger);

    const roundedLayer = (radius: number, scaleY: number, color: number) => {
      const geometry = tracked(new THREE.SphereGeometry(radius, 28, 18));
      geometry.scale(1, scaleY, 1);
      return outlinedMesh(geometry, color);
    };

    const makeCheese = (color: number) => {
      const cheese = outlinedMesh(
        tracked(new THREE.BoxGeometry(1.65, 0.12, 1.65)),
        color
      );
      cheese.rotation.y = Math.PI / 4;
      return cheese;
    };

    const makeLettuce = () => {
      const geometry = tracked(new THREE.IcosahedronGeometry(1.25, 2));
      const positions = geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < positions.count; i += 1) {
        const x = positions.getX(i);
        const y = positions.getY(i);
        const z = positions.getZ(i);
        const wrinkle = 1 + 0.11 * Math.sin(x * 7) * Math.cos(z * 6);
        positions.setXYZ(i, x * wrinkle, y, z * wrinkle);
      }
      geometry.scale(1, 0.14, 1);
      geometry.computeVertexNormals();
      return outlinedMesh(geometry, BRAND.lettuce);
    };

    const makeRing = (color: number, radius = 0.72) => {
      const ring = outlinedMesh(
        tracked(new THREE.TorusGeometry(radius, 0.1, 8, 32)),
        color,
        0.055
      );
      ring.rotation.x = Math.PI / 2;
      return ring;
    };

    const makeBacon = () => {
      const bacon = new THREE.Group();
      [-0.21, 0.21].forEach((z, index) => {
        const strip = outlinedMesh(
          tracked(new THREE.BoxGeometry(1.7, 0.1, 0.38)),
          BRAND.bacon,
          0.055
        );
        strip.position.set(0, index === 0 ? -0.025 : 0.025, z);
        strip.rotation.y = index === 0 ? -0.16 : 0.16;
        bacon.add(strip);
      });
      return bacon;
    };

    const makeTopBun = () => {
      const geometry = tracked(
        new THREE.SphereGeometry(
          1.12,
          30,
          20,
          0,
          Math.PI * 2,
          0,
          Math.PI / 2
        )
      );
      geometry.scale(1, 0.9, 1);
      const topBun = outlinedMesh(geometry, BRAND.bunTop);
      const sesameGeometry = tracked(new THREE.SphereGeometry(0.055, 7, 5));
      sesameGeometry.scale(1.7, 0.6, 0.85);
      const sesame = new THREE.InstancedMesh(
        sesameGeometry,
        toon(0xffedbd),
        10
      );
      const dummy = new THREE.Object3D();
      for (let i = 0; i < 10; i += 1) {
        const angle = i * 2.27;
        const radial = 0.25 + (i % 3) * 0.23;
        dummy.position.set(
          Math.cos(angle) * radial,
          0.78 - radial * 0.19,
          Math.sin(angle) * radial
        );
        dummy.rotation.set(0.1 + radial, angle, angle * 0.25);
        dummy.updateMatrix();
        sesame.setMatrixAt(i, dummy.matrix);
      }
      sesame.instanceMatrix.needsUpdate = true;
      topBun.add(sesame);
      return topBun;
    };

    const makeBottomBun = () => {
      const bun = new THREE.Group();
      const profile = [
        new THREE.Vector2(0, -0.29),
        new THREE.Vector2(0.7, -0.3),
        new THREE.Vector2(0.98, -0.24),
        new THREE.Vector2(1.08, -0.11),
        new THREE.Vector2(1.1, 0.02),
        new THREE.Vector2(1.04, 0.13),
        new THREE.Vector2(0.91, 0.23),
        new THREE.Vector2(0.62, 0.3),
        new THREE.Vector2(0, 0.31),
      ];
      const body = outlinedMesh(
        tracked(new THREE.LatheGeometry(profile, 36)),
        BRAND.bun,
        0.045
      );
      bun.add(body);

      const cutFace = outlinedMesh(
        tracked(new THREE.CylinderGeometry(0.94, 0.9, 0.06, 32)),
        BRAND.bunCrumb,
        0.022
      );
      cutFace.position.y = 0.3;
      bun.add(cutFace);

      const toastRing = new THREE.Mesh(
        tracked(new THREE.TorusGeometry(0.99, 0.045, 7, 36)),
        toon(BRAND.bunToast)
      );
      toastRing.rotation.x = Math.PI / 2;
      toastRing.position.y = -0.22;
      bun.add(toastRing);

      const toastMarks = new THREE.Group();
      [-0.48, 0, 0.48].forEach((x, index) => {
        const mark = new THREE.Mesh(
          tracked(new THREE.SphereGeometry(index === 1 ? 0.16 : 0.13, 12, 7)),
          toon(BRAND.bunDarkToast)
        );
        mark.scale.set(1.55, 0.14, 0.5);
        mark.position.set(x, -0.18, index === 1 ? 0.86 : 0.73);
        mark.rotation.z = index === 1 ? 0.04 : index === 0 ? -0.14 : 0.14;
        toastMarks.add(mark);
      });
      bun.add(toastMarks);

      return bun;
    };

    const makeLayer = (kind: IngredientKind): THREE.Object3D => {
      switch (kind) {
        case "bottomBun":
          return makeBottomBun();
        case "beefPatty":
          return roundedLayer(1.12, 0.27, BRAND.patty);
        case "veggiePatty":
          return roundedLayer(1.1, 0.25, BRAND.veggiePatty);
        case "cheddar":
          return makeCheese(BRAND.cheese);
        case "oaxaca":
          return makeCheese(BRAND.oaxaca);
        case "lettuce":
          return makeLettuce();
        case "tomato":
          return roundedLayer(1.08, 0.14, BRAND.tomato);
        case "avocado":
          return roundedLayer(1.01, 0.17, BRAND.avocado);
        case "pickle":
          return roundedLayer(0.9, 0.1, BRAND.pickle);
        case "jalapeno":
          return makeRing(BRAND.jalapeno, 0.78);
        case "onion":
          return makeRing(BRAND.onion, 0.74);
        case "bacon":
          return makeBacon();
        case "topBun":
          return makeTopBun();
      }
    };

    const layerCadence = 1500 / Math.max(1, recipe.layers.length - 1);
    const supportingBlueprints: AssemblyBlueprint[] = compactAtBoot
      ? supportingRecipes.map((supportingRecipe, index) => ({
          recipe: supportingRecipe,
          position: new THREE.Vector3(1.27, -0.92 - index * 0.08, -0.9),
          scale: 0.34,
          startDelay: 330 + index * 120,
          cadence: 1220 / Math.max(1, supportingRecipe.layers.length - 1),
        }))
      : supportingRecipes.map((supportingRecipe, index) => ({
          recipe: supportingRecipe,
          position: new THREE.Vector3(
            index === 0 ? -2.18 : 2.18,
            index === 0 ? -0.43 : -0.36,
            index === 0 ? -0.72 : -0.86
          ),
          scale: 0.47,
          startDelay: 230 + index * 160,
          cadence: 1240 / Math.max(1, supportingRecipe.layers.length - 1),
        }));
    const assemblyBlueprints: AssemblyBlueprint[] = [
      {
        recipe,
        position: new THREE.Vector3(0, 0, 0),
        scale: 1,
        startDelay: 0,
        cadence: layerCadence,
      },
      ...supportingBlueprints,
    ];

    const assemblies: BurgerAssembly[] = assemblyBlueprints.map(
      (blueprint, assemblyIndex) => {
        const stack: LayerBody[] = blueprint.recipe.layers.map(
          (layer, index) => {
            const visual = makeLayer(layer.kind);
            visual.updateWorldMatrix(true, true);
            const bounds = new THREE.Box3().setFromObject(visual);
            const root = new THREE.Group();
            root.add(visual);

            const profile = MATERIAL_PROFILES[layer.kind];
            const direction =
              (index + assemblyIndex) % 2 === 0 ? -1 : 1;
            const massResponse = Math.min(
              1.48,
              Math.max(0.72, 1 / Math.sqrt(profile.mass))
            );
            const compactAngle =
              (index + assemblyIndex * 3) * Math.PI * (3 - Math.sqrt(5)) -
              Math.PI / 2;
            const compactStrength =
              (1.15 + (index % 3) * 0.28) *
              (0.78 + massResponse * 0.22);

            return {
              kind: layer.kind,
              root,
              visual,
              minY: bounds.min.y,
              maxY: bounds.max.y,
              targetY: 0,
              velocity: new THREE.Vector3(
                direction *
                  (1.3 + (index % 3) * 0.38) *
                  (0.8 + massResponse * 0.2),
                (2.3 + index * 0.4) * (0.8 + massResponse * 0.2),
                direction * 0.32
              ),
              compactVelocity: new THREE.Vector3(
                Math.cos(compactAngle) * compactStrength,
                (2.45 + index * 0.34) * (0.78 + massResponse * 0.22),
                Math.sin(compactAngle) * 0.36
              ),
              spin:
                direction *
                (2.4 + index * 0.35) *
                (0.88 + profile.wobble * 0.35),
              vy: 0,
              angle: 0,
              angularVelocity: 0,
              compression: 0,
              compressionVelocity: 0,
              active: false,
              sleeping: false,
              sleepFrames: 0,
              inContact: false,
              startTime: blueprint.startDelay + index * blueprint.cadence,
              profile,
            };
          }
        );

        for (let index = 1; index < stack.length; index += 1) {
          const lower = stack[index - 1];
          const upper = stack[index];
          upper.targetY =
            lower.targetY +
            lower.maxY -
            upper.minY +
            Math.max(lower.profile.clearance, upper.profile.clearance);
        }

        const bottomEdge = stack[0].targetY + stack[0].minY;
        const topLayer = stack[stack.length - 1];
        const topEdge = topLayer.targetY + topLayer.maxY;
        const stackOffset = -0.28 - (bottomEdge + topEdge) / 2;
        const assemblyRoot = new THREE.Group();
        assemblyRoot.position.copy(blueprint.position);
        assemblyRoot.scale.setScalar(blueprint.scale);

        stack.forEach((layer, index) => {
          layer.targetY += stackOffset;
          layer.root.position.set(
            0,
            layer.targetY + SPAWN_HEIGHT + index * 0.06,
            0
          );
          layer.root.visible = false;
          assemblyRoot.add(layer.root);
        });

        burger.add(assemblyRoot);
        return {
          recipe: blueprint.recipe,
          root: assemblyRoot,
          stack,
          bottomY: bottomEdge + stackOffset,
          position: blueprint.position,
          scale: blueprint.scale,
        };
      }
    );
    const allLayers = assemblies.flatMap((assembly) => assembly.stack);
    const stackBottomY = assemblies[0].bottomY;

    const contactScaleY = (layer: LayerBody) =>
      Math.max(0.68, 1 - layer.compression);
    const wakeLayer = (layer: LayerBody) => {
      layer.sleeping = false;
      layer.sleepFrames = 0;
    };
    const registerContactImpact = (
      layer: LayerBody,
      speed: number,
      direction: number
    ) => {
      if (speed < 0.08) return;
      const compressionKick = Math.min(
        layer.profile.maxCompression * 8,
        speed * layer.profile.maxCompression * 0.65
      );
      layer.compressionVelocity = Math.min(
        layer.profile.maxCompression * 9,
        layer.compressionVelocity + compressionKick
      );
      layer.angularVelocity = THREE.MathUtils.clamp(
        layer.angularVelocity +
          direction * speed * layer.profile.wobble * 0.12,
        -1.7,
        1.7
      );
      wakeLayer(layer);
    };

    const snapStack = () => {
      allLayers.forEach((layer) => {
        layer.active = true;
        layer.sleeping = true;
        layer.sleepFrames = 12;
        layer.inContact = true;
        layer.vy = 0;
        layer.angle = 0;
        layer.angularVelocity = 0;
        layer.compression = 0;
        layer.compressionVelocity = 0;
        layer.root.visible = true;
        layer.root.position.set(0, layer.targetY, 0);
        layer.root.rotation.set(0, 0, 0);
      });
    };

    const stepPhysics = (delta: number, simulationMs: number) => {
      if (simulationMs >= TIMELINE.assembleEnd) {
        snapStack();
        return;
      }

      const settleProgress = clamp01(
        (simulationMs - (TIMELINE.assembleEnd - SETTLE_WINDOW)) /
          SETTLE_WINDOW
      );
      const settleStrength = Math.min(
        1,
        delta * (12 + easeOutCubic(settleProgress) * 38)
      );

      assemblies.forEach(({ stack }) => {
        stack.forEach((layer, index) => {
          if (!layer.active && simulationMs >= layer.startTime) {
            layer.active = true;
            layer.root.visible = true;
            layer.vy = -0.32 - index * 0.025;
          }
          if (!layer.active) return;

          layer.inContact = false;
          layer.compressionVelocity +=
            (-layer.profile.stiffness * layer.compression -
              layer.profile.compressionDamping *
                layer.compressionVelocity) *
            delta;
          layer.compression += layer.compressionVelocity * delta;
          if (layer.compression <= 0) {
            layer.compression = 0;
            layer.compressionVelocity = Math.max(
              0,
              layer.compressionVelocity
            );
          } else if (layer.compression >= layer.profile.maxCompression) {
            layer.compression = layer.profile.maxCompression;
            layer.compressionVelocity = Math.min(
              0,
              layer.compressionVelocity
            );
          }

          layer.angularVelocity +=
            (-layer.angle * 24 -
              layer.angularVelocity * layer.profile.angularDamping) *
            delta;
          layer.angle += layer.angularVelocity * delta;

          if (!layer.sleeping) {
            layer.vy -= GRAVITY * delta;
            layer.vy *= Math.exp(-layer.profile.linearDamping * delta);
            layer.root.position.y += layer.vy * delta;
          }
        });

        // Four bottom-up projections are enough for each one-dimensional
        // burger stack and prevent even a soft layer from crossing its base.
        for (let iteration = 0; iteration < 4; iteration += 1) {
          const bottom = stack[0];
          if (
            bottom.active &&
            bottom.root.position.y <= bottom.targetY + 0.002
          ) {
            bottom.root.position.y = Math.max(
              bottom.root.position.y,
              bottom.targetY
            );
            bottom.inContact = true;
            if (bottom.vy < 0) {
              const impactSpeed = -bottom.vy;
              bottom.vy = impactSpeed * bottom.profile.restitution;
              registerContactImpact(bottom, impactSpeed, -1);
              if (bottom.vy < 0.075) bottom.vy = 0;
            }
          }

          for (let index = 1; index < stack.length; index += 1) {
            const lower = stack[index - 1];
            const upper = stack[index];
            if (!lower.active || !upper.active) continue;

            const clearance = Math.max(
              lower.profile.clearance,
              upper.profile.clearance
            );
            const lowerTop =
              lower.root.position.y + lower.maxY * contactScaleY(lower);
            const upperBottom =
              upper.root.position.y + upper.minY * contactScaleY(upper);
            const gap = upperBottom - lowerTop - clearance;
            if (gap > 0.003) continue;

            upper.inContact = true;
            if (gap < 0) upper.root.position.y -= gap;

            const relativeVelocity = upper.vy - lower.vy;
            if (relativeVelocity >= 0) continue;

            const impactSpeed = -relativeVelocity;
            const inverseUpperMass = 1 / upper.profile.mass;
            const inverseLowerMass =
              lower.inContact || lower.sleeping ? 0 : 1 / lower.profile.mass;
            const restitution = Math.min(
              upper.profile.restitution,
              lower.profile.restitution
            );
            const impulse =
              (-(1 + restitution) * relativeVelocity) /
              (inverseUpperMass + inverseLowerMass);
            upper.vy += impulse * inverseUpperMass;
            lower.vy -= impulse * inverseLowerMass;
            registerContactImpact(
              upper,
              impactSpeed,
              index % 2 === 0 ? -1 : 1
            );
            registerContactImpact(
              lower,
              impactSpeed * 0.42,
              index % 2 === 0 ? 1 : -1
            );
          }
        }

        stack.forEach((layer) => {
          if (!layer.active) return;
          if (
            layer.inContact &&
            Math.abs(layer.vy) < 0.065 &&
            Math.abs(layer.compressionVelocity) < 0.12
          ) {
            layer.sleepFrames += 1;
            if (layer.sleepFrames >= 10) {
              layer.sleeping = true;
              layer.vy = 0;
            }
          } else {
            layer.sleepFrames = 0;
            if (!layer.inContact) layer.sleeping = false;
          }
        });

        if (settleProgress > 0) {
          stack.forEach((layer) => {
            if (!layer.active) return;
            layer.root.position.y = THREE.MathUtils.lerp(
              layer.root.position.y,
              layer.targetY,
              settleStrength
            );
            layer.vy *= 1 - settleStrength;
            layer.angle *= 1 - settleStrength;
            layer.angularVelocity *= 1 - settleStrength;
            layer.compression *= 1 - settleStrength;
            layer.compressionVelocity *= 1 - settleStrength;
          });
        }
      });
    };

    const shadowGeometry = tracked(new THREE.CircleGeometry(1.35, 32));
    const shadowMaterial = flat(0x4c0016, {
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
    });
    const shadow = new THREE.Mesh(shadowGeometry, shadowMaterial);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(0, -1.42, -0.05);
    shadow.scale.y = 0.35;
    scene.add(shadow);
    const supportingShadows = assemblies.slice(1).map((assembly) => {
      const supportingShadow = new THREE.Mesh(shadowGeometry, shadowMaterial);
      supportingShadow.rotation.x = -Math.PI / 2;
      supportingShadow.position.copy(assembly.position);
      supportingShadow.scale.set(assembly.scale, assembly.scale * 0.3, assembly.scale);
      scene.add(supportingShadow);
      return supportingShadow;
    });

    // A tiny cartoon line cook who means well and handles the spatula badly.
    const cook = new THREE.Group();
    cook.visible = false;
    cook.position.set(4.2, -0.88, 0.3);
    scene.add(cook);

    const body = outlinedMesh(
      tracked(new THREE.CapsuleGeometry(0.32, 0.55, 5, 10)),
      BRAND.white,
      0.06
    );
    body.position.y = 0.25;
    cook.add(body);

    const head = outlinedMesh(
      tracked(new THREE.SphereGeometry(0.35, 18, 12)),
      0xd88b4b,
      0.06
    );
    head.position.y = 0.95;
    cook.add(head);

    const eyeWhiteGeometry = tracked(new THREE.SphereGeometry(0.082, 10, 8));
    const pupilGeometry = tracked(new THREE.SphereGeometry(0.035, 8, 6));
    [-0.12, 0.12].forEach((x) => {
      const eye = new THREE.Mesh(eyeWhiteGeometry, flat(BRAND.white));
      eye.position.set(x, 1.0, 0.31);
      eye.scale.y = 1.2;
      cook.add(eye);
      const pupil = new THREE.Mesh(pupilGeometry, flat(BRAND.ink));
      pupil.position.set(x, 0.99, 0.385);
      cook.add(pupil);
    });

    const hatBase = outlinedMesh(
      tracked(new THREE.CylinderGeometry(0.3, 0.31, 0.18, 16)),
      BRAND.white,
      0.04
    );
    hatBase.position.y = 1.27;
    cook.add(hatBase);
    [-0.18, 0, 0.18].forEach((x, index) => {
      const puff = outlinedMesh(
        tracked(new THREE.SphereGeometry(index === 1 ? 0.22 : 0.18, 12, 8)),
        BRAND.white,
        0.045
      );
      puff.position.set(x, 1.48 + (index === 1 ? 0.06 : 0), 0);
      cook.add(puff);
    });

    const spatulaPivot = new THREE.Group();
    spatulaPivot.position.set(-0.28, 0.55, 0.02);
    spatulaPivot.rotation.z = -0.42;
    cook.add(spatulaPivot);
    const handle = outlinedMesh(
      tracked(new THREE.CylinderGeometry(0.055, 0.065, 1.1, 10)),
      BRAND.ink,
      0.06
    );
    handle.position.y = 0.45;
    spatulaPivot.add(handle);
    const blade = outlinedMesh(
      tracked(new THREE.BoxGeometry(0.5, 0.5, 0.08)),
      0x9da4a6,
      0.045
    );
    blade.position.y = -0.34;
    spatulaPivot.add(blade);

    const armGeometry = tracked(new THREE.CylinderGeometry(0.07, 0.07, 0.54, 9));
    const arm = outlinedMesh(armGeometry, 0xd88b4b, 0.05);
    arm.position.set(-0.24, 0.5, 0.05);
    arm.rotation.z = -0.55;
    cook.add(arm);

    const ketchupScene = new THREE.Scene();
    const ketchupCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const ketchupMaterial = new THREE.ShaderMaterial({
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position, 1.0); }`,
      fragmentShader: KETCHUP_FRAGMENT,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      uniforms: {
        uMode: { value: 0 },
        uProgress: { value: 0 },
        uTime: { value: 0 },
        uAspect: { value: 1 },
      },
    });
    resources.push(ketchupMaterial);
    const ketchupPlane = new THREE.Mesh(
      tracked(new THREE.PlaneGeometry(2, 2)),
      ketchupMaterial
    );
    ketchupScene.add(ketchupPlane);

    let width = 1;
    let height = 1;
    let compactLayout = false;
    let layoutLocked = false;
    let burgerBaseY = 0.18;
    const resize = () => {
      width = Math.max(1, mount.clientWidth);
      height = Math.max(1, mount.clientHeight);
      renderer.setSize(width, height);
      camera.aspect = width / height;
      if (!layoutLocked) {
        compactLayout = width < 640 || camera.aspect < 0.78;
      }
      burgerBaseY = compactLayout ? -0.12 : 0.18;
      camera.fov = compactLayout ? 42 : 36;
      camera.position.set(
        0,
        compactLayout ? 0.48 : 0.55,
        compactLayout ? 8.8 : 7.1
      );
      camera.lookAt(0, compactLayout ? -0.08 : 0.1, 0);
      burger.position.y = burgerBaseY;
      burger.scale.setScalar(compactLayout ? 0.84 : 1);
      cook.scale.setScalar(compactLayout ? 0.72 : 1);
      shadow.scale.set(
        compactLayout ? 0.86 : 1,
        compactLayout ? 0.3 : 0.35,
        compactLayout ? 0.86 : 1
      );
      shadow.position.y =
        burgerBaseY +
        stackBottomY * (compactLayout ? 0.84 : 1) -
        0.055;
      const stageScale = compactLayout ? 0.84 : 1;
      supportingShadows.forEach((supportingShadow, index) => {
        const assembly = assemblies[index + 1];
        const scale = assembly.scale * stageScale;
        supportingShadow.position.set(
          assembly.position.x * stageScale,
          burgerBaseY +
            (assembly.position.y + assembly.bottomY * assembly.scale) *
              stageScale -
            0.035,
          assembly.position.z * stageScale
        );
        supportingShadow.scale.set(scale * 1.1, scale * 0.34, scale * 1.1);
      });
      camera.updateProjectionMatrix();
      ketchupMaterial.uniforms.uAspect.value = width / height;
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);
    resize();
    layoutLocked = true;

    let activeElapsed = 0;
    let lastFrameAt = performance.now();
    let physicsElapsed = 0;
    let physicsAccumulator = 0;
    let raf = 0;
    let running = true;
    let hidden = document.hidden;

    const updateStatus = (elapsed: number) => {
      const statuses: Array<readonly [number, string]> = [
        ...recipe.layers.map(
          (layer, index) => [index * layerCadence, layer.status] as const
        ),
        [2550, `¡${recipe.name} quedó preciosa!`] as const,
        [TIMELINE.impact - 80, "¡Ay, no!"],
        [TIMELINE.impact + 260, "Mucho ketchup…"],
      ];
      let next = 0;
      statuses.forEach(([threshold], index) => {
        if (elapsed >= threshold) next = index;
      });
      if (next !== statusIndexRef.current) {
        statusIndexRef.current = next;
        setStatus(statuses[next][1]);
      }
    };

    const renderFrame = (now: number) => {
      if (!running || hidden) return;
      const rawFrameMs = Math.max(0, now - lastFrameAt);
      const activeFrameMs = Math.min(100, rawFrameMs);
      const physicsFrameMs = Math.min(50, rawFrameMs);
      lastFrameAt = now;
      activeElapsed += activeFrameMs;
      const elapsed = activeElapsed;
      updateStatus(elapsed);

      if (elapsed < TIMELINE.impact) {
        physicsAccumulator += physicsFrameMs / 1000;
        let physicsSteps = 0;
        while (
          physicsAccumulator >= PHYSICS_STEP &&
          physicsSteps < MAX_PHYSICS_STEPS
        ) {
          physicsElapsed += PHYSICS_STEP * 1000;
          stepPhysics(PHYSICS_STEP, physicsElapsed);
          physicsAccumulator -= PHYSICS_STEP;
          physicsSteps += 1;
        }
        if (
          physicsSteps === MAX_PHYSICS_STEPS &&
          physicsAccumulator > PHYSICS_STEP
        ) {
          physicsAccumulator = PHYSICS_STEP;
        }
        if (elapsed >= TIMELINE.assembleEnd) snapStack();
      }

      allLayers.forEach((layer, index) => {
        if (elapsed < TIMELINE.impact) {
          if (!layer.active) {
            layer.root.visible = false;
            return;
          }
          layer.root.visible = true;
          const grow = THREE.MathUtils.lerp(
            0.74,
            1,
            easeOutCubic(clamp01((elapsed - layer.startTime) / 230))
          );
          const squash = layer.compression;
          const spread = 1 + squash * layer.profile.poisson;
          layer.visual.scale.set(
            grow * spread,
            grow * (1 - squash),
            grow * spread
          );
          layer.root.rotation.x =
            layer.angle * 0.22 * (index % 2 === 0 ? -1 : 1);
          layer.root.rotation.z = layer.angle;
        } else {
          const flight = (elapsed - TIMELINE.impact) / 1000;
          const velocity = compactLayout
            ? layer.compactVelocity
            : layer.velocity;
          layer.root.visible = true;
          layer.visual.scale.setScalar(1);
          layer.root.position.set(
            velocity.x * flight,
            layer.targetY + velocity.y * flight - 3.8 * flight * flight,
            velocity.z * flight
          );
          layer.root.rotation.x = layer.spin * flight * 0.6;
          layer.root.rotation.z = layer.spin * flight;
        }
      });

      if (elapsed > TIMELINE.assembleEnd && elapsed < TIMELINE.impact) {
        const admire = (elapsed - TIMELINE.assembleEnd) / 1000;
        burger.rotation.y = Math.sin(admire * 5) * 0.18;
        burger.position.y = burgerBaseY + Math.sin(admire * 9) * 0.035;
      } else if (elapsed <= TIMELINE.assembleEnd) {
        burger.rotation.y = 0;
        burger.position.y = burgerBaseY;
      }

      if (elapsed >= TIMELINE.admireEnd) {
        cook.visible = true;
        const enter = clamp01((elapsed - TIMELINE.admireEnd) / 390);
        const swing = clamp01((elapsed - (TIMELINE.impact - 270)) / 270);
        if (compactLayout) {
          let cookX = THREE.MathUtils.lerp(
            0.95,
            0.38,
            easeOutBack(enter)
          );
          let cookY = THREE.MathUtils.lerp(
            3.25,
            1.95,
            easeOutCubic(enter)
          );
          let cookRotation = -Math.sin(enter * Math.PI) * 0.08;
          let pivotY = 0.55;
          let pivotRotation = THREE.MathUtils.lerp(-0.24, -0.18, enter);
          if (swing > 0) {
            const strike = easeInCubic(swing);
            cookX = THREE.MathUtils.lerp(cookX, 0.38, strike);
            cookY = THREE.MathUtils.lerp(cookY, 1.45, strike);
            cookRotation = THREE.MathUtils.lerp(cookRotation, 0.08, strike);
            pivotY = THREE.MathUtils.lerp(0.55, -0.12, strike);
            pivotRotation = THREE.MathUtils.lerp(-0.18, 0.08, strike);
          }
          if (elapsed >= TIMELINE.impact) {
            const recoil = clamp01((elapsed - TIMELINE.impact) / 330);
            const easedRecoil = easeOutCubic(recoil);
            cookX = 0.38 + easedRecoil * 0.22;
            cookY = 1.45 + easedRecoil * 1.02;
            cookRotation =
              0.08 - Math.sin(recoil * Math.PI) * 0.22;
            pivotY = THREE.MathUtils.lerp(-0.12, 0.38, easedRecoil);
            pivotRotation = THREE.MathUtils.lerp(0.08, -0.2, recoil);
          }
          cook.position.set(cookX, cookY, 0.34);
          cook.rotation.z = cookRotation;
          spatulaPivot.position.set(-0.28, pivotY, 0.02);
          spatulaPivot.rotation.z = pivotRotation;
        } else {
          let cookX = THREE.MathUtils.lerp(
            4.2,
            2.05,
            easeOutCubic(enter)
          );
          const cookY =
            -0.88 + Math.abs(Math.sin(enter * Math.PI * 3)) * 0.09;
          let cookRotation = THREE.MathUtils.lerp(0, -0.18, swing);
          let pivotRotation = THREE.MathUtils.lerp(
            -0.42,
            1.28,
            easeInCubic(swing)
          );
          if (elapsed >= TIMELINE.impact) {
            const recoil = clamp01((elapsed - TIMELINE.impact) / 330);
            cookX += easeOutCubic(recoil) * 0.7;
            cookRotation =
              -0.18 + Math.sin(recoil * Math.PI) * 0.35;
            pivotRotation = 1.28 - recoil * 0.85;
          }
          cook.position.set(cookX, cookY, 0.3);
          cook.rotation.z = cookRotation;
          spatulaPivot.position.set(-0.28, 0.55, 0.02);
          spatulaPivot.rotation.z = pivotRotation;
        }
      }

      if (elapsed < TIMELINE.impact) {
        mount.style.opacity = "1";
        ketchupMaterial.uniforms.uMode.value = 0;
        if (curtain) curtain.style.opacity = "0";
      } else if (elapsed < TIMELINE.splatEnd) {
        mount.style.opacity = "1";
        ketchupMaterial.uniforms.uMode.value = 1;
        if (curtain) curtain.style.opacity = "0";
        ketchupMaterial.uniforms.uProgress.value = easeOutCubic(
          clamp01((elapsed - TIMELINE.impact) / (TIMELINE.splatEnd - TIMELINE.impact))
        );
      } else if (elapsed < TIMELINE.ketchupHoldEnd) {
        mount.style.opacity = "1";
        ketchupMaterial.uniforms.uMode.value = 2;
        ketchupMaterial.uniforms.uProgress.value = 1;
        if (curtain) curtain.style.opacity = "0";
        if (backdrop) backdrop.style.opacity = "0";
      } else {
        mount.style.opacity = "0";
        ketchupMaterial.uniforms.uMode.value = 0;
        const drainProgress = clamp01(
          (elapsed - TIMELINE.ketchupHoldEnd) /
            (TIMELINE.drainEnd - TIMELINE.ketchupHoldEnd)
        );
        const viscosityProfiles = [
          { x: 0, lag: 0, stretch: 3 },
          { x: 8, lag: 0.05, stretch: 10 },
          { x: 17, lag: 0.01, stretch: 5 },
          { x: 26, lag: 0.16, stretch: 22 },
          { x: 36, lag: 0.04, stretch: 8 },
          { x: 47, lag: 0.11, stretch: 17 },
          { x: 58, lag: 0.02, stretch: 6 },
          { x: 68, lag: 0.19, stretch: 25 },
          { x: 78, lag: 0.07, stretch: 12 },
          { x: 88, lag: 0.14, stretch: 19 },
          { x: 100, lag: 0.03, stretch: 5 },
        ];
        const edgePoints = viscosityProfiles.map((profile, index) => {
          const local = clamp01(
            (drainProgress - profile.lag) / (1 - profile.lag)
          );
          const fall = easeInOutCubic(local);
          const elasticTether = Math.sin(local * Math.PI) * profile.stretch;
          const wobble =
            Math.sin(elapsed * 0.0042 + index * 1.73) *
            (1 - local) *
            1.35;
          return {
            x: profile.x,
            y: -14 + fall * 140 - elasticTether + wobble,
          };
        });
        const curtainCommands = [`M ${edgePoints[0].x} ${edgePoints[0].y}`];
        for (let i = 1; i < edgePoints.length; i += 1) {
          const previous = edgePoints[i - 1];
          const current = edgePoints[i];
          const controlX = (previous.x + current.x) / 2;
          curtainCommands.push(
            `Q ${controlX} ${previous.y} ${current.x} ${current.y}`
          );
        }
        curtainCommands.push("L 100 100 L 0 100 Z");
        if (curtain) curtain.style.opacity = "1";
        if (copy) copy.style.opacity = "0";
        if (curtainPath) {
          curtainPath.setAttribute("d", curtainCommands.join(" "));
        }
      }
      ketchupMaterial.uniforms.uTime.value = elapsed;

      if (elapsed < TIMELINE.ketchupHoldEnd) {
        renderer.clear();
        if (elapsed < TIMELINE.splatEnd) {
          renderer.render(scene, camera);
        }
        if (elapsed >= TIMELINE.impact) {
          renderer.clearDepth();
          renderer.render(ketchupScene, ketchupCamera);
        }
      }

      if (elapsed >= TIMELINE.drainEnd) {
        running = false;
        finish();
        return;
      }
      raf = requestAnimationFrame(renderFrame);
    };

    const onVisibilityChange = () => {
      hidden = document.hidden;
      if (hidden) {
        cancelAnimationFrame(raf);
      } else if (running) {
        lastFrameAt = performance.now();
        raf = requestAnimationFrame(renderFrame);
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    if (!hidden) raf = requestAnimationFrame(renderFrame);

    const hardStop = window.setTimeout(finish, TIMELINE.hardStop);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      clearTimeout(hardStop);
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      resources.forEach((resource) => {
        try {
          resource.dispose();
        } catch {
          // Teardown must remain idempotent under React Strict Mode.
        }
      });
      renderer.dispose();
      renderer.forceContextLoss();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [finish]);

  return (
    <div
      className="cv-intro-overlay fixed inset-0 z-[200] overflow-hidden"
      role="status"
      aria-live="polite"
      aria-label={`Preparando Carne Viva: ${status}`}
    >
      <div
        ref={backdropRef}
        className="cv-intro-backdrop absolute inset-0 bg-cream transition-opacity duration-75"
        aria-hidden="true"
      />
      <div className="absolute inset-0" ref={mountRef} aria-hidden="true" />
      <svg
        ref={curtainRef}
        className="pointer-events-none absolute inset-0 z-[5] h-full w-full opacity-0"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path ref={curtainPathRef} fill="#f91814" />
      </svg>

      <div ref={copyRef} className="cv-intro-copy pointer-events-none absolute inset-x-0 bottom-12 z-10 flex flex-col items-center gap-1 px-6 text-center transition-opacity duration-100 sm:bottom-14">
        <span className="font-display text-4xl leading-none text-blood stroke-white-sm sm:text-5xl">
          {status}
        </span>
        <span className="rounded-full border-2 border-ink/10 bg-cream/80 px-4 py-1 text-xs font-bold uppercase tracking-[0.14em] text-ink/65 backdrop-blur-sm">
          <span ref={recipeNameRef}>Receta sorpresa</span>
          <span aria-hidden="true"> · </span>
          Cocina en movimiento
        </span>
      </div>

      <button
        type="button"
        onClick={finish}
        className="absolute right-4 top-4 z-20 min-h-11 rounded-full border-2 border-ink/15 bg-cream/90 px-5 py-2 text-sm font-bold uppercase tracking-wide text-ink shadow-sm backdrop-blur transition-[transform,border-color,color] duration-200 hover:scale-105 hover:border-blood hover:text-blood focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-blood sm:right-6 sm:top-6"
      >
        Saltar intro
      </button>
    </div>
  );
}
