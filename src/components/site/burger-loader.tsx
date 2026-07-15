"use client";

import * as React from "react";
import * as THREE from "three";

/* ============================================================
   CARNE VIVA — 3D Burger Assembly Loader
   A cel-shaded cartoon burger stacks itself layer by layer
   ("se ensambla") as a themed loading screen, then pops away
   to reveal the page. Vanilla Three.js for tight control over
   the drop / squash / reveal choreography.
   ============================================================ */

type Phase = "assemble" | "hold" | "exit";

const BRAND = {
  bun: 0xe4a94b,
  bunTop: 0xecb457,
  patty: 0x5a2e1b,
  cheese: 0xf6b31e,
  lettuce: 0x7dbb3a,
  tomato: 0xe23b2e,
  seed: 0xf3e7c0,
  ink: 0x1b1b1b,
};

const T_ASSEMBLE = 2600; // ms — the "load"
const T_HOLD = 620; // celebratory beat
const T_EXIT = 780; // pop away + reveal
const DROP_DUR = 780;

function easeOutBack(t: number) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}
function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** 4-step cel-shading ramp for the cartoon look. */
function makeToonGradient() {
  const data = new Uint8Array([90, 150, 215, 255]);
  const tex = new THREE.DataTexture(data, data.length, 1, THREE.RedFormat);
  tex.minFilter = THREE.NearestFilter; // crisp cel-shaded steps
  tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  return tex;
}

/** Soft radial puff for the grill smoke. */
function makeSmokeTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,0.9)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

export function BurgerLoader({
  onDone,
  quick = false,
}: {
  onDone: () => void;
  quick?: boolean;
}) {
  const mountRef = React.useRef<HTMLDivElement>(null);
  const overlayRef = React.useRef<HTMLDivElement>(null);
  const [pct, setPct] = React.useState(quick ? 100 : 0);
  const doneRef = React.useRef(false);

  const finish = React.useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    onDone();
  }, [onDone]);

  // --- Quick mode: no WebGL, short branded fade (repeat visits / reduced motion)
  React.useEffect(() => {
    if (!quick) return;
    const el = overlayRef.current;
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = clamp01((now - t0 - 350) / 450);
      if (el) el.style.opacity = String(1 - p);
      if (p >= 1) {
        finish();
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    // Watchdog: rAF can be paused in a backgrounded tab — never trap the page.
    const guard = window.setTimeout(finish, 1600);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(guard);
    };
  }, [quick, finish]);

  // --- Full 3D assembly
  React.useEffect(() => {
    if (quick) return;
    const mount = mountRef.current;
    const overlay = overlayRef.current;
    if (!mount) return;

    // WebGL guard — fall through to reveal if unavailable
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      finish();
      return;
    }

    const size = () => ({
      w: mount.clientWidth || 400,
      h: mount.clientHeight || 400,
    });
    let { w, h } = size();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 100);
    camera.position.set(0, 1.7, 6.4);
    camera.lookAt(0, 0.25, 0);

    // Lights — bright, warm, cheery
    scene.add(new THREE.AmbientLight(0xfff4e0, 0.85));
    const key = new THREE.DirectionalLight(0xffffff, 2.1);
    key.position.set(4, 7, 5);
    scene.add(key);
    const warm = new THREE.PointLight(0xffb347, 26, 18);
    warm.position.set(-4, 2.5, 4);
    scene.add(warm);
    const rim = new THREE.DirectionalLight(0xf91814, 0.5);
    rim.position.set(-3, 1, -4);
    scene.add(rim);

    const gradientMap = makeToonGradient();
    const toon = (color: number) =>
      new THREE.MeshToonMaterial({ color, gradientMap });

    const disposables: { dispose: () => void }[] = [gradientMap];

    /** Rounded, flattened blob + baked cartoon outline (BackSide). */
    function layer(
      geo: THREE.BufferGeometry,
      color: number,
      outline = 0.055
    ) {
      const mesh = new THREE.Mesh(geo, toon(color));
      disposables.push(geo, mesh.material as THREE.Material);
      if (outline > 0) {
        const oMat = new THREE.MeshBasicMaterial({
          color: BRAND.ink,
          side: THREE.BackSide,
        });
        const o = new THREE.Mesh(geo, oMat);
        // push outline out along normals via a small uniform grow
        o.scale.setScalar(1 + outline);
        mesh.add(o);
        disposables.push(oMat);
      }
      return mesh;
    }

    function squashedSphere(r: number, flatY: number, seg = 40) {
      const g = new THREE.SphereGeometry(r, seg, Math.max(16, seg / 2));
      g.scale(1, flatY, 1);
      return g;
    }

    // --- Build the burger layers (bottom → top)
    const group = new THREE.Group();

    const bottomBun = layer(squashedSphere(1.05, 0.5), BRAND.bun);
    bottomBun.geometry.translate(0, 0.32, 0); // flatten the sole a touch

    const patty = layer(squashedSphere(1.16, 0.3), BRAND.patty);

    // Cheese — square slice rotated 45°, corners drooping out
    const cheese = layer(
      (() => {
        const g = new THREE.BoxGeometry(1.7, 0.14, 1.7);
        return g;
      })(),
      BRAND.cheese
    );
    cheese.rotation.y = Math.PI / 4;
    cheese.rotation.x = 0.06;

    // Lettuce — ruffly bumpy green ring
    const lettuce = layer(
      (() => {
        const g = new THREE.IcosahedronGeometry(1.28, 2);
        const pos = g.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i),
            y = pos.getY(i),
            z = pos.getZ(i);
          const n = 0.12 * Math.sin(x * 6) * Math.cos(z * 6);
          pos.setXYZ(i, x * (1 + n), y, z * (1 + n));
        }
        g.scale(1, 0.16, 1);
        g.computeVertexNormals();
        return g;
      })(),
      BRAND.lettuce
    );

    const tomato = layer(squashedSphere(1.14, 0.16), BRAND.tomato);

    // Top bun — dome + sesame seeds
    const topBun = layer(
      (() => {
        const g = new THREE.SphereGeometry(
          1.14,
          40,
          28,
          0,
          Math.PI * 2,
          0,
          Math.PI / 2
        );
        g.scale(1, 0.92, 1);
        return g;
      })(),
      BRAND.bunTop
    );
    // sesame seeds
    const seedGeo = new THREE.SphereGeometry(0.5, 10, 8);
    seedGeo.scale(0.12, 0.07, 0.2);
    disposables.push(seedGeo);
    const seedMat = toon(BRAND.seed);
    disposables.push(seedMat);
    const seeds: [number, number][] = [
      [0.5, 0.4],
      [1.1, 1.2],
      [2.0, 0.7],
      [2.7, 1.15],
      [3.5, 0.5],
      [4.2, 1.0],
      [5.0, 0.8],
      [5.8, 1.25],
      [0.2, 1.0],
    ];
    seeds.forEach(([az, pol]) => {
      const s = new THREE.Mesh(seedGeo, seedMat);
      const r = 1.02;
      s.position.set(
        r * Math.sin(pol) * Math.cos(az),
        r * Math.cos(pol) * 0.92 + 0.02,
        r * Math.sin(pol) * Math.sin(az)
      );
      s.lookAt(s.position.clone().multiplyScalar(2));
      s.rotation.z = az;
      topBun.add(s);
    });

    // Stack: assign resting Y positions (with tasty overlap)
    const stack = [
      { mesh: bottomBun, y: -1.15 },
      { mesh: patty, y: -0.72 },
      { mesh: cheese, y: -0.42 },
      { mesh: lettuce, y: -0.16 },
      { mesh: tomato, y: 0.14 },
      { mesh: topBun, y: 0.52 },
    ];
    stack.forEach((l) => {
      l.mesh.position.y = l.y;
      l.mesh.visible = false;
      group.add(l.mesh);
    });
    group.position.y = 0.05;
    scene.add(group);

    // --- Grill smoke sprites
    const smokeTex = makeSmokeTexture();
    disposables.push(smokeTex);
    const smokeMat = new THREE.SpriteMaterial({
      map: smokeTex,
      color: 0xffffff,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    disposables.push(smokeMat);
    const smokes: { s: THREE.Sprite; seed: number }[] = [];
    for (let i = 0; i < 7; i++) {
      const s = new THREE.Sprite(smokeMat.clone());
      const sc = 0.5 + Math.random() * 0.5;
      s.scale.setScalar(sc);
      s.position.set((Math.random() - 0.5) * 1.6, -0.3, (Math.random() - 0.5) * 1.2);
      scene.add(s);
      smokes.push({ s, seed: Math.random() * 10 });
      disposables.push(s.material as THREE.Material);
    }

    // --- Resize
    const onResize = () => {
      const n = size();
      w = n.w;
      h = n.h;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(mount);

    // --- Timeline
    const slot = (T_ASSEMBLE - DROP_DUR) / (stack.length - 1);
    const t0 = performance.now();
    let raf = 0;
    let lastPct = -1;

    const frame = (now: number) => {
      const elapsed = now - t0;
      let phase: Phase = "assemble";
      if (elapsed > T_ASSEMBLE + T_HOLD) phase = "exit";
      else if (elapsed > T_ASSEMBLE) phase = "hold";

      // per-layer drop + landing squash
      stack.forEach((l, i) => {
        const start = i * slot;
        const lt = clamp01((elapsed - start) / DROP_DUR);
        if (lt <= 0) {
          l.mesh.visible = false;
          return;
        }
        l.mesh.visible = true;
        const e = easeOutBack(lt);
        l.mesh.position.y = THREE.MathUtils.lerp(l.y + 5.2, l.y, e);
        const impact = Math.sin(clamp01((lt - 0.72) / 0.28) * Math.PI);
        const sy = 1 - 0.18 * impact;
        const sxz = 1 + 0.14 * impact;
        const grow = THREE.MathUtils.lerp(0.7, 1, clamp01(lt * 1.4));
        l.mesh.scale.set(sxz * grow, sy * grow, sxz * grow);
      });

      // progress readout
      const p = phase === "assemble" ? clamp01(elapsed / T_ASSEMBLE) : 1;
      const pInt = Math.round(p * 100);
      if (pInt !== lastPct) {
        lastPct = pInt;
        setPct(pInt);
      }

      // gentle idle spin + bob while assembling/holding
      if (phase !== "exit") {
        group.rotation.y = Math.sin(elapsed * 0.0011) * 0.5 + elapsed * 0.0002;
        group.position.y = 0.05 + (phase === "hold" ? Math.sin(elapsed * 0.012) * 0.06 : 0);
      }

      // smoke (kicks in once the patty has landed)
      const smokeOn = clamp01((elapsed - slot * 2) / 600);
      smokes.forEach(({ s, seed }) => {
        const mat = s.material as THREE.SpriteMaterial;
        const life = ((elapsed * 0.0004 + seed) % 1);
        s.position.y = -0.3 + life * 2.6;
        s.position.x += Math.sin(elapsed * 0.001 + seed) * 0.0006;
        const fade = Math.sin(life * Math.PI);
        mat.opacity = fade * 0.28 * smokeOn * (phase === "exit" ? 0 : 1);
        s.scale.setScalar((0.5 + life * 0.9) * (0.6 + seed * 0.04));
      });

      // exit — pop toward camera + spin, fade overlay
      if (phase === "exit") {
        const et = easeInOutCubic(
          clamp01((elapsed - T_ASSEMBLE - T_HOLD) / T_EXIT)
        );
        group.position.y = 0.05 + et * 2.4;
        group.scale.setScalar(1 + et * 0.6);
        group.rotation.y += 0.08;
        if (overlay) overlay.style.opacity = String(1 - et);
        if (et >= 1) {
          finish();
          return;
        }
      }

      renderer.render(scene, camera);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    // Watchdog: if rAF is throttled/paused (backgrounded tab), force the
    // reveal so the page and scroll are never permanently blocked.
    const guard = window.setTimeout(finish, T_ASSEMBLE + T_HOLD + T_EXIT + 5000);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(guard);
      ro.disconnect();
      disposables.forEach((d) => {
        try {
          d.dispose();
        } catch {
          /* noop */
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === mount)
        mount.removeChild(renderer.domElement);
    };
  }, [quick, finish]);

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-live="polite"
      aria-label="Cargando Carne Viva, armando tu hamburguesa"
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-cream"
      style={{
        backgroundImage:
          "radial-gradient(120% 90% at 50% 30%, rgba(255,255,255,0.7) 0%, rgba(245,227,205,0) 60%)",
      }}
    >
      {/* 3D stage */}
      <div
        ref={mountRef}
        className="h-[54vh] max-h-[520px] w-[92vw] max-w-[520px]"
        aria-hidden="true"
      />

      {/* Themed status */}
      <div className="pointer-events-none -mt-4 flex flex-col items-center gap-3 px-6 text-center">
        <p className="font-display text-blood stroke-white-sm text-3xl leading-none sm:text-4xl">
          Armando tu burger
        </p>

        {/* grill-bar progress track */}
        <div
          className="relative h-4 w-56 overflow-hidden rounded-full border-2 border-ink/15 bg-cream sm:w-72"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full bg-blood transition-[width] duration-150 ease-out"
            style={{
              width: `${pct}%`,
              backgroundImage:
                "repeating-linear-gradient(90deg, rgba(255,255,255,0.35) 0 8px, transparent 8px 16px)",
            }}
          />
        </div>
        <span className="font-display text-mustard-dark stroke-white-sm text-2xl leading-none">
          {pct}%
        </span>
      </div>

      {/* Skip — accessibility + respect the user's time */}
      <button
        type="button"
        onClick={finish}
        className="pointer-events-auto absolute bottom-6 right-6 rounded-full border-2 border-ink/15 bg-cream/70 px-4 py-2 text-xs font-bold uppercase tracking-wide text-ink/60 backdrop-blur transition-colors hover:border-blood hover:text-blood"
      >
        Saltar intro
      </button>
    </div>
  );
}
