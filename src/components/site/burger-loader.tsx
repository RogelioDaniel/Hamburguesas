"use client";

import * as React from "react";
import * as THREE from "three";

const TIMELINE = {
  assembleEnd: 2200,
  admireEnd: 2650,
  impact: 3120,
  splatEnd: 3820,
  drainEnd: 5400,
  hardStop: 7600,
};

const BRAND = {
  bun: 0xe5a64a,
  bunTop: 0xf0b85a,
  patty: 0x5a2e1b,
  cheese: 0xffd750,
  lettuce: 0x72aa35,
  tomato: 0xe83a25,
  cream: 0xf5e3cd,
  ink: 0x1b1b1b,
  white: 0xffffff,
};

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
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        premultipliedAlpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      finish();
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.35));
    renderer.setClearColor(0x000000, 0);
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
    const toon = (color: number) => {
      const material = new THREE.MeshToonMaterial({ color, gradientMap });
      resources.push(material);
      return material;
    };
    const flat = (color: number, options?: THREE.MeshBasicMaterialParameters) => {
      const material = new THREE.MeshBasicMaterial({ color, ...options });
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

    const bottomBun = roundedLayer(1.02, 0.43, BRAND.bun);
    const patty = roundedLayer(1.12, 0.27, BRAND.patty);
    const cheese = outlinedMesh(
      tracked(new THREE.BoxGeometry(1.65, 0.12, 1.65, 1, 1, 1)),
      BRAND.cheese
    );
    cheese.rotation.y = Math.PI / 4;
    const lettuceGeometry = tracked(new THREE.IcosahedronGeometry(1.25, 2));
    const lettucePosition = lettuceGeometry.attributes
      .position as THREE.BufferAttribute;
    for (let i = 0; i < lettucePosition.count; i += 1) {
      const x = lettucePosition.getX(i);
      const y = lettucePosition.getY(i);
      const z = lettucePosition.getZ(i);
      const wrinkle = 1 + 0.11 * Math.sin(x * 7) * Math.cos(z * 6);
      lettucePosition.setXYZ(i, x * wrinkle, y, z * wrinkle);
    }
    lettuceGeometry.scale(1, 0.14, 1);
    lettuceGeometry.computeVertexNormals();
    const lettuce = outlinedMesh(lettuceGeometry, BRAND.lettuce);
    const tomato = roundedLayer(1.08, 0.14, BRAND.tomato);
    const topBunGeometry = tracked(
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
    topBunGeometry.scale(1, 0.9, 1);
    const topBun = outlinedMesh(topBunGeometry, BRAND.bunTop);

    const sesameGeometry = tracked(new THREE.SphereGeometry(0.055, 7, 5));
    sesameGeometry.scale(1.7, 0.6, 0.85);
    const sesameMaterial = toon(0xffedbd);
    const sesame = new THREE.InstancedMesh(sesameGeometry, sesameMaterial, 10);
    const sesameDummy = new THREE.Object3D();
    for (let i = 0; i < 10; i += 1) {
      const angle = i * 2.27;
      const radial = 0.25 + (i % 3) * 0.23;
      sesameDummy.position.set(
        Math.cos(angle) * radial,
        0.78 - radial * 0.19,
        Math.sin(angle) * radial
      );
      sesameDummy.rotation.set(0.1 + radial, angle, angle * 0.25);
      sesameDummy.updateMatrix();
      sesame.setMatrixAt(i, sesameDummy.matrix);
    }
    sesame.instanceMatrix.needsUpdate = true;
    topBun.add(sesame);

    const stack = [
      { mesh: bottomBun, y: -1.12, velocity: new THREE.Vector3(-1.5, 2.3, 0.4), spin: -2.4 },
      { mesh: patty, y: -0.7, velocity: new THREE.Vector3(1.2, 2.75, -0.2), spin: 2.8 },
      { mesh: cheese, y: -0.4, velocity: new THREE.Vector3(-2.1, 3.35, 0.65), spin: -3.6 },
      { mesh: lettuce, y: -0.14, velocity: new THREE.Vector3(2.4, 3.65, -0.45), spin: 4.5 },
      { mesh: tomato, y: 0.14, velocity: new THREE.Vector3(-1.0, 4.1, 0.4), spin: -4.2 },
      { mesh: topBun, y: 0.5, velocity: new THREE.Vector3(1.8, 4.7, -0.3), spin: 3.2 },
    ];
    stack.forEach(({ mesh, y }) => {
      mesh.position.y = y;
      mesh.visible = false;
      burger.add(mesh);
    });

    const shadow = new THREE.Mesh(
      tracked(new THREE.CircleGeometry(1.35, 32)),
      flat(0x4c0016, { transparent: true, opacity: 0.16, depthWrite: false })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(0, -1.42, -0.05);
    shadow.scale.y = 0.35;
    scene.add(shadow);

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
    const resize = () => {
      width = Math.max(1, mount.clientWidth);
      height = Math.max(1, mount.clientHeight);
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.position.z = camera.aspect < 0.78 ? 8.25 : 7.1;
      camera.updateProjectionMatrix();
      ketchupMaterial.uniforms.uAspect.value = width / height;
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);
    resize();

    const startedAt = performance.now();
    let raf = 0;
    let running = true;
    let hidden = document.hidden;

    const updateStatus = (elapsed: number) => {
      const statuses = [
        [0, "Tostando el pan"],
        [520, "Carne al fuego"],
        [980, "Queso Oaxaca"],
        [1450, "Lechuga crujiente"],
        [1900, "Último toque"],
        [2350, "¡Quedó preciosa!"],
        [TIMELINE.impact - 80, "¡Ay, no!"],
        [TIMELINE.impact + 260, "Mucho ketchup…"],
      ] as const;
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
      const elapsed = now - startedAt;
      updateStatus(elapsed);

      stack.forEach((layer, index) => {
        const layerStart = index * 320;
        const local = clamp01((elapsed - layerStart) / 690);
        if (local <= 0) {
          layer.mesh.visible = false;
          return;
        }
        layer.mesh.visible = true;

        if (elapsed < TIMELINE.impact) {
          const eased = easeOutBack(local);
          layer.mesh.position.set(0, THREE.MathUtils.lerp(layer.y + 4.8, layer.y, eased), 0);
          const landing = Math.sin(clamp01((local - 0.72) / 0.28) * Math.PI);
          const grow = THREE.MathUtils.lerp(0.72, 1, clamp01(local * 1.3));
          layer.mesh.scale.set(
            grow * (1 + landing * 0.11),
            grow * (1 - landing * 0.16),
            grow * (1 + landing * 0.11)
          );
        } else {
          const flight = (elapsed - TIMELINE.impact) / 1000;
          layer.mesh.position.set(
            layer.velocity.x * flight,
            layer.y + layer.velocity.y * flight - 3.8 * flight * flight,
            layer.velocity.z * flight
          );
          layer.mesh.rotation.x = layer.spin * flight * 0.6;
          layer.mesh.rotation.z = layer.spin * flight;
        }
      });

      if (elapsed > TIMELINE.assembleEnd && elapsed < TIMELINE.impact) {
        const admire = (elapsed - TIMELINE.assembleEnd) / 1000;
        burger.rotation.y = Math.sin(admire * 5) * 0.18;
        burger.position.y = 0.18 + Math.sin(admire * 9) * 0.035;
      }

      if (elapsed >= TIMELINE.admireEnd) {
        cook.visible = true;
        const enter = clamp01((elapsed - TIMELINE.admireEnd) / 390);
        cook.position.x = THREE.MathUtils.lerp(4.2, 2.05, easeOutCubic(enter));
        cook.position.y = -0.88 + Math.abs(Math.sin(enter * Math.PI * 3)) * 0.09;

        const swing = clamp01((elapsed - (TIMELINE.impact - 270)) / 270);
        spatulaPivot.rotation.z = THREE.MathUtils.lerp(-0.42, 1.28, easeInCubic(swing));
        cook.rotation.z = THREE.MathUtils.lerp(0, -0.18, swing);
        if (elapsed >= TIMELINE.impact) {
          const recoil = clamp01((elapsed - TIMELINE.impact) / 330);
          cook.position.x += easeOutCubic(recoil) * 0.7;
          cook.rotation.z = -0.18 + Math.sin(recoil * Math.PI) * 0.35;
          spatulaPivot.rotation.z = 1.28 - recoil * 0.85;
        }
      }

      if (elapsed < TIMELINE.impact) {
        ketchupMaterial.uniforms.uMode.value = 0;
        if (curtain) curtain.style.opacity = "0";
      } else if (elapsed < TIMELINE.splatEnd) {
        ketchupMaterial.uniforms.uMode.value = 1;
        if (curtain) curtain.style.opacity = "0";
        ketchupMaterial.uniforms.uProgress.value = easeOutCubic(
          clamp01((elapsed - TIMELINE.impact) / (TIMELINE.splatEnd - TIMELINE.impact))
        );
      } else if (elapsed < TIMELINE.splatEnd + 160) {
        ketchupMaterial.uniforms.uMode.value = 2;
        ketchupMaterial.uniforms.uProgress.value = 1;
        if (curtain) curtain.style.opacity = "0";
        if (backdrop) backdrop.style.opacity = "0";
      } else {
        ketchupMaterial.uniforms.uMode.value = 0;
        const drainProgress = easeInOutCubic(
          clamp01(
            (elapsed - TIMELINE.splatEnd - 160) /
              (TIMELINE.drainEnd - TIMELINE.splatEnd - 160)
          )
        );
        const edge = -13 + drainProgress * 136;
        const dripScale = 1 - drainProgress * 0.35;
        if (curtain) curtain.style.opacity = "1";
        if (copy) copy.style.opacity = "0";
        if (curtainPath) {
          curtainPath.setAttribute(
            "d",
            [
              `M 0 ${edge}`,
              `L 7 ${edge + 1}`,
              `L 9 ${edge - 12 * dripScale}`,
              `L 11 ${edge + 2}`,
              `L 19 ${edge - 1}`,
              `L 23 ${edge - 19 * dripScale}`,
              `L 25 ${edge + 1}`,
              `L 34 ${edge + 2}`,
              `L 38 ${edge - 25 * dripScale}`,
              `L 40 ${edge + 1}`,
              `L 51 ${edge - 2}`,
              `L 55 ${edge - 15 * dripScale}`,
              `L 57 ${edge + 2}`,
              `L 66 ${edge}`,
              `L 70 ${edge - 22 * dripScale}`,
              `L 72 ${edge + 1}`,
              `L 82 ${edge - 2}`,
              `L 87 ${edge - 13 * dripScale}`,
              `L 89 ${edge + 2}`,
              `L 96 ${edge}`,
              `L 98 ${edge - 18 * dripScale}`,
              `L 100 ${edge + 1}`,
              "L 100 100 L 0 100 Z",
            ].join(" ")
          );
        }
      }
      ketchupMaterial.uniforms.uTime.value = elapsed;

      renderer.clear();
      renderer.render(scene, camera);
      renderer.clearDepth();
      renderer.render(ketchupScene, ketchupCamera);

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
        <span className="rounded-full border-2 border-ink/10 bg-cream/80 px-4 py-1 text-xs font-bold uppercase tracking-[0.18em] text-ink/65 backdrop-blur-sm">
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
