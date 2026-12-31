"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import * as THREE from "three";

function canUseWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl") || canvas.getContext("experimental-webgl"),
    );
  } catch {
    return false;
  }
}

function makeTree(x: number, y: number, z: number) {
  const group = new THREE.Group();
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.05, 0.22, 8),
    new THREE.MeshStandardMaterial({ color: 0x1e1b4b, roughness: 0.7 }),
  );
  trunk.position.y = 0.11;
  const canopy = new THREE.Mesh(
    new THREE.ConeGeometry(0.14, 0.28, 10),
    new THREE.MeshStandardMaterial({ color: 0x6d5ef7, roughness: 0.45 }),
  );
  canopy.position.y = 0.32;
  group.add(trunk, canopy);
  group.position.set(x, y, z);
  return group;
}

function makeWind(x: number, y: number, z: number) {
  const group = new THREE.Group();
  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.018, 0.024, 0.55, 8),
    new THREE.MeshStandardMaterial({ color: 0xf6f5fb, roughness: 0.35 }),
  );
  pole.position.y = 0.22;
  const hub = new THREE.Group();
  hub.position.y = 0.5;
  const bladeMaterial = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.3,
  });
  for (let i = 0; i < 3; i += 1) {
    const blade = new THREE.Mesh(
      new THREE.BoxGeometry(0.03, 0.22, 0.012),
      bladeMaterial,
    );
    blade.position.y = 0.11;
    const arm = new THREE.Group();
    arm.rotation.z = (i * Math.PI * 2) / 3;
    arm.add(blade);
    hub.add(arm);
  }
  group.add(pole, hub);
  group.position.set(x, y, z);
  return { group, hub };
}

export default function HeroScene() {
  const mountRef = useRef<HTMLDivElement>(null);
  const fallbackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    const fallback = fallbackRef.current;
    if (!mount) return;
    if (!canUseWebGL()) {
      return;
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0.2, 7.6);
    camera.lookAt(0, 0.15, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);
    mount.parentElement?.setAttribute("data-webgl", "on");
    fallback?.classList.add("hero-fallback-hidden");

    const hemi = new THREE.HemisphereLight(0xf6f5fb, 0x15133a, 1.2);
    const key = new THREE.DirectionalLight(0xffffff, 1.45);
    key.position.set(3.4, 4.2, 4.6);
    const warm = new THREE.PointLight(0x6d5ef7, 22, 16);
    warm.position.set(2.4, 0.4, 1.6);
    const cool = new THREE.PointLight(0xffffff, 10, 14);
    cool.position.set(-2.6, 1.2, 2.2);
    scene.add(hemi, key, warm, cool);

    const world = new THREE.Group();
    world.rotation.z = 0.28;
    world.position.y = 0.28;
    scene.add(world);

    const globe = new THREE.Mesh(
      new THREE.SphereGeometry(1.55, 48, 48),
      new THREE.MeshStandardMaterial({
        color: 0x312e81,
        roughness: 0.48,
        metalness: 0.14,
      }),
    );
    world.add(globe);

    const landMaterial = new THREE.MeshStandardMaterial({
      color: 0x6d5ef7,
      roughness: 0.55,
    });
    const lands: Array<[number, number, number, number]> = [
      [0.55, 0.72, 1.15, 0.28],
      [-0.85, 0.35, 1.12, 0.22],
      [0.2, -0.7, 1.2, 0.26],
      [-0.4, -0.2, -1.28, 0.24],
    ];
    for (const [x, y, z, r] of lands) {
      const land = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 16), landMaterial);
      land.position.set(x, y, z);
      world.add(land);
    }

    const atmosphere = new THREE.Mesh(
      new THREE.SphereGeometry(1.72, 32, 32),
      new THREE.MeshStandardMaterial({
        color: 0x6d5ef7,
        transparent: true,
        opacity: 0.16,
        roughness: 0.2,
      }),
    );
    world.add(atmosphere);

    const hazeMaterial = new THREE.MeshBasicMaterial({
      color: 0x1e1b4b,
      transparent: true,
      opacity: 0.14,
    });
    const haze = new THREE.Mesh(
      new THREE.SphereGeometry(1.92, 28, 28),
      hazeMaterial,
    );
    haze.position.set(0.35, 0.1, 0);
    world.add(haze);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.018, 12, 80),
      new THREE.MeshStandardMaterial({
        color: 0x6d5ef7,
        roughness: 0.3,
        metalness: 0.2,
      }),
    );
    ring.rotation.x = Math.PI / 2.35;
    world.add(ring);

    const brake = new THREE.Mesh(
      new THREE.TorusGeometry(0.42, 0.045, 12, 40),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.28,
        metalness: 0.25,
      }),
    );
    brake.position.set(-1.55, 0.05, 1.05);
    brake.rotation.y = 0.6;
    scene.add(brake);

    const token = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.28, 0.07, 28),
      new THREE.MeshStandardMaterial({
        color: 0xf6f5fb,
        metalness: 0.45,
        roughness: 0.22,
      }),
    );
    token.rotation.x = Math.PI / 2.3;
    token.position.set(1.35, 1.35, 0.55);
    scene.add(token);

    const water = new THREE.Mesh(
      new THREE.SphereGeometry(0.16, 16, 16),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.85,
        roughness: 0.15,
      }),
    );
    water.scale.set(1.4, 0.55, 1);
    water.position.set(-1.25, -0.85, 0.85);
    scene.add(water);

    scene.add(makeTree(-1.7, -1.05, 0.35));
    scene.add(makeTree(-1.42, -1.08, 0.62));
    const wind = makeWind(1.55, -1.05, 0.4);
    scene.add(wind.group);

    const pointer = { x: 0, y: 0 };
    const onPointer = (event: PointerEvent) => {
      const rect = mount.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    mount.addEventListener("pointermove", onPointer);

    const resize = () => {
      const width = Math.max(mount.clientWidth, 1);
      const height = Math.max(mount.clientHeight, 1);
      camera.aspect = width / height;
      camera.position.z = camera.aspect < 0.95 ? 8.6 : 7.6;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(mount);
    window.addEventListener("resize", resize);

    let frame = 0;
    const clock = new THREE.Clock();
    const tick = () => {
      const t = clock.getElapsedTime();
      const scrollShift = Math.min(window.scrollY / 900, 1);
      if (!reduceMotion) {
        world.rotation.y = t * 0.18 + pointer.x * 0.28 + scrollShift * 1.6;
        world.rotation.x = pointer.y * 0.12 + scrollShift * 0.45;
        world.position.y = 0.28 + scrollShift * 0.5;
        haze.scale.setScalar(1 + Math.sin(t * 1.1) * 0.035);
        hazeMaterial.opacity = 0.12 + Math.sin(t * 1.1) * 0.04;
        token.rotation.z = t * 0.7;
        token.position.y = 1.35 + Math.sin(t * 1.5) * 0.08;
        wind.hub.rotation.z = t * 1.8;
        brake.rotation.z = -t * 0.35;
        camera.position.x = pointer.x * 0.18;
        camera.position.y = 0.2 - pointer.y * 0.12;
        camera.lookAt(0, 0.15, 0);
      }
      renderer.render(scene, camera);
      frame = window.requestAnimationFrame(tick);
    };
    tick();

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      observer.disconnect();
      mount.removeEventListener("pointermove", onPointer);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const material = object.material;
          if (Array.isArray(material)) {
            material.forEach((item) => item.dispose());
          } else {
            material.dispose();
          }
        }
      });
      renderer.dispose();
      mount.parentElement?.removeAttribute("data-webgl");
      fallback?.classList.remove("hero-fallback-hidden");
      if (renderer.domElement.parentElement === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="climate-scene relative h-full min-h-[22rem] overflow-hidden lg:min-h-[calc(100vh-4.6rem)]">
      <div ref={fallbackRef} className="hero-fallback absolute inset-0">
        <Image
          src="/images/deomali-hills.jpg"
          alt="Green slopes and ridges of Deomali in Koraput district, Odisha"
          fill
          preload
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
        <div className="hero-visual-shade" />
      </div>
      <div
        ref={mountRef}
        className="climate-canvas absolute inset-0"
        aria-hidden="true"
      />
      <p className="sr-only">
        A 3D globe showing the world moving toward warming, with trees, wind,
        water, and a carbon-credit token as small actions that help slow that
        path.
      </p>
    </div>
  );
}
