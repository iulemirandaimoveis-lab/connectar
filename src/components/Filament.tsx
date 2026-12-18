"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type * as THREE from "three";

export type FilamentNode = { slug: string; label: string };

/**
 * Filamento âmbar em WebGL que atravessa um nó por produto.
 * - three.js é carregado sob demanda (fora do bundle inicial);
 * - sem WebGL ou com movimento reduzido, cai para um quadro estático;
 * - pausa fora da tela e com a aba oculta.
 */
export function Filament({ nodes }: { nodes: FilamentNode[] }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const hoverRef = useRef(-1);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const T = await import("three");
      if (disposed) return;

      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2", { antialias: true, alpha: true });
      if (!gl) return; // fallback SVG continua visível

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const renderer = new T.WebGLRenderer({ canvas, context: gl, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x000000, 0);
      canvas.setAttribute("aria-hidden", "true");
      canvas.className = "absolute inset-0 h-full w-full";
      host.prepend(canvas);

      const scene = new T.Scene();
      const camera = new T.PerspectiveCamera(38, 1, 0.1, 50);
      const group = new T.Group();
      scene.add(group);

      const amber = new T.Color("#fbbc00");
      const uniforms = {
        uProgress: { value: reduce ? 1 : 0 },
        uTime: { value: 0 },
        uColor: { value: amber },
        uHover: { value: -1 },
      };

      let curve: THREE.CatmullRomCurve3;
      let nodeU: number[] = [];
      let nodePos: THREE.Vector3[] = [];
      let meshes: THREE.Object3D[] = [];

      const tubeMaterial = (radiusGlow: boolean) =>
        new T.ShaderMaterial({
          uniforms,
          transparent: true,
          depthWrite: false,
          blending: T.AdditiveBlending,
          vertexShader: /* glsl */ `
            varying vec2 vUv;
            void main() {
              vUv = uv;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }`,
          fragmentShader: /* glsl */ `
            uniform float uProgress;
            uniform float uTime;
            uniform vec3 uColor;
            varying vec2 vUv;
            void main() {
              float x = vUv.x;
              float shown = step(x, uProgress);
              float tip = smoothstep(uProgress - 0.05, uProgress, x) * shown * (1.0 - step(0.999, uProgress));
              float p = fract(uTime * 0.045);
              float d = x - p;
              float pulse = exp(-d * d * 1400.0);
              float ends = smoothstep(0.0, 0.06, x) * smoothstep(1.0, 0.94, x);
              float a = shown * ends * (${radiusGlow ? "0.07 + pulse * 0.22 + tip * 0.3" : "0.62 + pulse * 1.1 + tip * 1.4"});
              vec3 c = mix(uColor, vec3(1.0, 0.96, 0.86), clamp(pulse * 0.7 + tip * 0.6, 0.0, 1.0));
              gl_FragColor = vec4(c, a);
            }`,
        });

      const nodeMaterial = new T.ShaderMaterial({
        uniforms,
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
        vertexShader: /* glsl */ `
          attribute float aU;
          attribute float aIndex;
          uniform float uProgress;
          uniform float uHover;
          uniform float uTime;
          varying float vOn;
          varying float vHover;
          void main() {
            vOn = smoothstep(aU - 0.01, aU + 0.03, uProgress);
            vHover = 1.0 - step(0.5, abs(aIndex - uHover));
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            float breathe = 1.0 + 0.08 * sin(uTime * 1.4 + aIndex * 1.7);
            gl_PointSize = (14.0 + vHover * 16.0) * breathe * vOn * (6.0 / -mv.z) * ${renderer.getPixelRatio().toFixed(1)};
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: /* glsl */ `
          uniform vec3 uColor;
          varying float vOn;
          varying float vHover;
          void main() {
            vec2 q = gl_PointCoord - 0.5;
            float r = length(q);
            float core = smoothstep(0.16, 0.10, r);
            float halo = smoothstep(0.5, 0.0, r) * 0.35;
            vec3 c = mix(uColor, vec3(1.0), core * 0.85);
            gl_FragColor = vec4(c, (core + halo) * vOn * (0.85 + vHover * 0.4));
          }`,
      });

      const build = (aspect: number) => {
        meshes.forEach((m) => {
          group.remove(m);
          const mesh = m as THREE.Mesh;
          mesh.geometry?.dispose();
        });
        meshes = [];

        const portrait = aspect < 1;
        const n = nodes.length;
        nodePos = nodes.map((_, i) => {
          const k = i / (n - 1);
          if (portrait) {
            return new T.Vector3(
              Math.sin(k * Math.PI * 2.2) * 0.9,
              2.35 - k * 2.6,
              Math.cos(k * Math.PI * 1.6) * 0.8 - 0.3,
            );
          }
          return new T.Vector3(
            -2.75 + k * 5.5,
            1.45 + Math.sin(k * Math.PI * 1.7 + 0.4) * 0.6,
            Math.cos(k * Math.PI * 2.3) * 1.3 - 0.6,
          );
        });

        const lead = portrait
          ? [new T.Vector3(-2.6, 3.6, -1.2), new T.Vector3(-1.4, 3.0, 0.4)]
          : [new T.Vector3(-7.5, 0.2, -2), new T.Vector3(-4.6, 2.4, 0.4)];
        const tail = portrait
          ? [new T.Vector3(1.6, -1.0, 0.6), new T.Vector3(2.8, -1.8, -1.4)]
          : [new T.Vector3(4.6, 0.6, 0.6), new T.Vector3(7.8, 2.2, -2)];

        curve = new T.CatmullRomCurve3([...lead, ...nodePos, ...tail], false, "centripetal", 0.5);

        // posição de cada nó ao longo do comprimento do filamento (0..1)
        const samples = 1600;
        const pts = curve.getSpacedPoints(samples);
        nodeU = nodePos.map((p) => {
          let best = 0;
          let bestD = Infinity;
          pts.forEach((q, j) => {
            const d = q.distanceToSquared(p);
            if (d < bestD) {
              bestD = d;
              best = j;
            }
          });
          return best / samples;
        });

        const core = new T.Mesh(new T.TubeGeometry(curve, 900, 0.011, 8, false), tubeMaterial(false));
        const glow = new T.Mesh(new T.TubeGeometry(curve, 600, 0.07, 10, false), tubeMaterial(true));

        const g = new T.BufferGeometry().setFromPoints(nodePos);
        g.setAttribute("aU", new T.Float32BufferAttribute(nodeU, 1));
        g.setAttribute("aIndex", new T.Float32BufferAttribute(nodes.map((_, i) => i), 1));
        const points = new T.Points(g, nodeMaterial);

        meshes = [glow, core, points];
        meshes.forEach((m) => group.add(m));
      };

      let aspect = 0;
      const resize = () => {
        const { clientWidth: w, clientHeight: h } = host;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        const next = w / h;
        camera.aspect = next;
        // enquadra a largura útil em telas estreitas
        camera.position.z = next < 1 ? 7.2 : Math.max(6.2, 9.4 / next);
        camera.updateProjectionMatrix();
        if (aspect === 0 || (aspect < 1) !== (next < 1)) build(next);
        aspect = next;
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(host);

      // ponteiro → leve paralaxe de câmera
      const pointer = { x: 0, y: 0 };
      const onMove = (e: PointerEvent) => {
        pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
      };
      window.addEventListener("pointermove", onMove, { passive: true });

      const v = new T.Vector3();
      const placeLabels = () => {
        const w = host.clientWidth;
        const h = host.clientHeight;
        nodePos.forEach((p, i) => {
          const el = labelRefs.current[i];
          if (!el) return;
          v.copy(p).applyMatrix4(group.matrixWorld).project(camera);
          const x = (v.x * 0.5 + 0.5) * w;
          const y = (-v.y * 0.5 + 0.5) * h;
          const on = uniforms.uProgress.value >= nodeU[i] + 0.01;
          el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
          el.style.opacity = on ? "1" : "0";
        });
      };

      let visible = true;
      const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
      io.observe(host);

      const start = performance.now();
      const introMs = 2800;
      let raf = 0;
      const frame = (now: number) => {
        raf = requestAnimationFrame(frame);
        if (!visible || document.hidden) return;
        const t = (now - start) / 1000;
        uniforms.uTime.value = t;
        uniforms.uHover.value = hoverRef.current;
        if (!reduce && uniforms.uProgress.value < 1) {
          const k = Math.min(1, (now - start - 250) / introMs);
          uniforms.uProgress.value = k <= 0 ? 0 : 1 - Math.pow(1 - k, 3);
        }
        group.rotation.y = Math.sin(t * 0.12) * 0.09;
        camera.position.x += (pointer.x * 0.45 - camera.position.x) * 0.04;
        camera.position.y += (-pointer.y * 0.3 + 0.35 - camera.position.y) * 0.04;
        camera.lookAt(0, aspect < 1 ? 0.7 : 0.55, 0);
        group.updateMatrixWorld();
        renderer.render(scene, camera);
        placeLabels();
      };

      if (reduce) {
        group.updateMatrixWorld();
        camera.position.set(0, 0.35, camera.position.z);
        camera.lookAt(0, aspect < 1 ? 0.7 : 0.55, 0);
        renderer.render(scene, camera);
        placeLabels();
        const rerender = () => {
          renderer.render(scene, camera);
          placeLabels();
        };
        ro.disconnect();
        const ro2 = new ResizeObserver(() => {
          resize();
          rerender();
        });
        ro2.observe(host);
        cleanup = () => ro2.disconnect();
      } else {
        raf = requestAnimationFrame(frame);
      }

      setReady(true);

      const prevCleanup = cleanup;
      cleanup = () => {
        prevCleanup();
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener("pointermove", onMove);
        meshes.forEach((m) => (m as THREE.Mesh).geometry?.dispose());
        nodeMaterial.dispose();
        renderer.dispose();
        canvas.remove();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, [nodes]);

  return (
    <div ref={hostRef} className="absolute inset-0 overflow-hidden">
      {/* Quadro estático: aparece antes do WebGL e quando ele não existe */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`}
      >
        <path
          d="M-40 620 C 180 360, 260 300, 340 330 S 520 520, 640 420 S 820 170, 960 250 S 1120 520, 1250 380 S 1420 160, 1640 300"
          fill="none"
          stroke="#fbbc00"
          strokeWidth="2"
          pathLength={1}
          className="draw"
        />
      </svg>

      <nav aria-label="Produtos construídos pela CONNECTAR" className="pointer-events-none absolute inset-0">
        <ul>
          {nodes.map((n, i) => (
            <li key={n.slug}>
              <Link
                href={`/cases/${n.slug}`}
                ref={(el) => {
                  labelRefs.current[i] = el;
                }}
                onPointerEnter={() => (hoverRef.current = i)}
                onPointerLeave={() => (hoverRef.current = -1)}
                onFocus={() => (hoverRef.current = i)}
                onBlur={() => (hoverRef.current = -1)}
                className={`pointer-events-auto absolute left-0 top-0 hidden whitespace-nowrap pl-5 pt-1 text-[0.8125rem] text-bone/75 transition-[color,opacity] duration-500 hover:text-amber focus-visible:text-amber md:block ${ready ? "" : "!opacity-0"}`}
                style={{ opacity: 0, willChange: "transform" }}
              >
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
