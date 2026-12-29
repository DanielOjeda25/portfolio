"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const GRID = 26;
const LOW = new THREE.Color("#36505a");
const MID = new THREE.Color("#5f9aa0");
const HIGH = new THREE.Color("#ff9a4d");

/** Isometric field of cubes: it rises on load, the pointer raises a hill and a click sends out a ring. */
export default function VoxelField({ label }: { label: string }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return; // No WebGL: the page works the same without the scene.
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 200);
    camera.position.set(40, 34, 40);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.HemisphereLight("#ffffff", "#5a6a70", 1.7));
    const sun = new THREE.DirectionalLight("#fff1e0", 2.2);
    sun.position.set(10, 30, -8);
    scene.add(sun);

    const geometry = new THREE.BoxGeometry(0.9, 1, 0.9);
    geometry.translate(0, 0.5, 0);
    const material = new THREE.MeshLambertMaterial();
    const mesh = new THREE.InstancedMesh(geometry, material, GRID * GRID);
    mesh.frustumCulled = false;
    scene.add(mesh);

    const matrix = new THREE.Matrix4();
    const color = new THREE.Color();
    const pointer = new THREE.Vector2(9, 9);
    const target = new THREE.Vector3(4, 0, -3);
    const focus = target.clone();
    const ray = new THREE.Raycaster();
    const floor = new THREE.Plane(new THREE.Vector3(0, 1, 0), -1.5);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let start = -1;
    let lastMove = -10;
    let now = 0;
    let rings: { x: number; z: number; at: number }[] = [];

    const draw = (t: number) => {
      now = t;
      if (start < 0) start = t;
      // Nobody is pointing (or it is a touch screen): the hill wanders on its own.
      if (!reduced && t - lastMove > 3) target.set(Math.sin(t * 0.45) * 7, 0, Math.cos(t * 0.33) * 7);
      rings = rings.filter((ring) => t - ring.at < 3);
      focus.lerp(target, 0.06);
      const half = (GRID - 1) / 2;
      for (let x = 0; x < GRID; x++) {
        for (let z = 0; z < GRID; z++) {
          const px = x - half;
          const pz = z - half;
          const wave = Math.sin(px * 0.34 + t * 0.8) * 0.8 + Math.cos(pz * 0.29 - t * 0.6) * 0.8;
          const d2 = (px - focus.x) ** 2 + (pz - focus.z) ** 2;
          const hill = 4.6 * Math.exp(-d2 / 16);
          let ripple = 0;
          for (const ring of rings) {
            const age = t - ring.at;
            const gap = Math.hypot(px - ring.x, pz - ring.z) - age * 11;
            ripple += 3.6 * Math.exp(-(gap * gap) / 3) * (1 - age / 3);
          }
          const step = Math.min(1, Math.max(0, (t - start) * 1.1 - Math.hypot(px, pz) * 0.045));
          const rise = reduced ? 1 : 1 - (1 - step) ** 3;
          const h = Math.max(0.05, Math.max(0.3, 2 + wave + hill + ripple) * rise);
          const i = x * GRID + z;
          matrix.makeScale(1, h, 1).setPosition(px, 0, pz);
          mesh.setMatrixAt(i, matrix);
          const k = Math.min(1, h / 7);
          if (k < 0.5) color.lerpColors(LOW, MID, k * 2);
          else color.lerpColors(MID, HIGH, (k - 0.5) * 2);
          mesh.setColorAt(i, color);
        }
      }
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      renderer.render(scene, camera);
    };

    const resize = () => {
      const { width, height } = el.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height);
      const aspect = width / height;
      const view = Math.max(12.5, 19.5 / aspect);
      camera.left = -view * aspect;
      camera.right = view * aspect;
      camera.top = view + 1.5;
      camera.bottom = -view + 1.5;
      camera.updateProjectionMatrix();
      if (reduced) draw(1.2);
    };

    const onMove = (e: PointerEvent) => {
      lastMove = now;
      const r = el.getBoundingClientRect();
      pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(pointer, camera);
      ray.ray.intersectPlane(floor, target);
      target.clampLength(0, 15);
    };

    const onDown = (e: PointerEvent) => {
      onMove(e);
      rings.push({ x: target.x, z: target.z, at: now });
    };

    let frame = 0;
    let visible = true;
    const loop = (ms: number) => {
      draw(ms / 1000);
      frame = visible ? requestAnimationFrame(loop) : 0;
    };

    const sizes = new ResizeObserver(resize);
    sizes.observe(el);
    resize();

    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!reduced && visible && !frame) frame = requestAnimationFrame(loop);
    });
    if (!reduced) {
      seen.observe(el);
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerdown", onDown);
      frame = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      seen.disconnect();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerdown", onDown);
      geometry.dispose();
      material.dispose();
      mesh.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={host} role="img" aria-label={label} className="h-full w-full overflow-hidden" />;
}
