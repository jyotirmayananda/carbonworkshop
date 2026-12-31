"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import * as THREE from "three";

const PHOTOS = [
  { src: "/images/simlipal-forest.jpg", x: 4.86, z: 2.4 },
  { src: "/images/bhitarkanika-mangroves.jpg", x: 4.86, z: 0.7 },
  { src: "/images/baitarani-hydro.jpg", x: 4.86, z: -1.0 },
  { src: "/images/deomali-hills.jpg", x: 4.86, z: -2.7 },
] as const;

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

function makeWoodTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.fillStyle = "#c9a57a";
  ctx.fillRect(0, 0, 512, 512);
  const plank = 64;
  for (let row = 0; row < 8; row += 1) {
    const y = row * plank;
    const shift = (row % 2) * 90;
    for (let col = -1; col < 4; col += 1) {
      const x = col * 180 + shift;
      const tone = 168 + ((row * 17 + col * 11) % 18);
      ctx.fillStyle = `rgb(${tone + 28}, ${tone + 4}, ${tone - 28})`;
      ctx.fillRect(x, y + 1, 176, plank - 3);
      ctx.strokeStyle = "rgba(92, 62, 32, 0.12)";
      for (let grain = 0; grain < 7; grain += 1) {
        const gy = y + 8 + grain * 7;
        ctx.beginPath();
        ctx.moveTo(x + 4, gy);
        ctx.bezierCurveTo(x + 50, gy + 2, x + 110, gy - 2, x + 170, gy + 1);
        ctx.stroke();
      }
    }
    ctx.fillStyle = "rgba(92, 62, 32, 0.16)";
    ctx.fillRect(0, y, 512, 2);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3.2, 5.4);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function fitCover(
  texture: THREE.Texture,
  planeWidth: number,
  planeHeight: number,
) {
  const image = texture.image as { width?: number; height?: number } | undefined;
  const imageWidth = image?.width || 1;
  const imageHeight = image?.height || 1;
  const imageAspect = imageWidth / imageHeight;
  const planeAspect = planeWidth / planeHeight;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  if (imageAspect > planeAspect) {
    const repeatX = planeAspect / imageAspect;
    texture.repeat.set(repeatX, 1);
    texture.offset.set((1 - repeatX) / 2, 0);
  } else {
    const repeatY = imageAspect / planeAspect;
    texture.repeat.set(1, repeatY);
    texture.offset.set(0, (1 - repeatY) / 2);
  }
  texture.needsUpdate = true;
}

function makeTextTexture(
  lines: string[],
  options: { width: number; height: number; size: number; color: string },
) {
  const canvas = document.createElement("canvas");
  canvas.width = options.width;
  canvas.height = options.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = options.color;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `700 ${options.size}px "Plus Jakarta Sans", Arial, sans-serif`;
  const gap = options.size * 1.05;
  const start = canvas.height / 2 - ((lines.length - 1) * gap) / 2;
  lines.forEach((line, index) => {
    ctx.fillText(line, canvas.width / 2, start + index * gap);
  });
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

const CAMERA_PATH = [
  { pos: new THREE.Vector3(0.04, 1.38, 5.7), look: new THREE.Vector3(0.08, 1.78, -4.5) },
  { pos: new THREE.Vector3(-0.35, 1.55, 3.6), look: new THREE.Vector3(-3.1, 1.7, -0.4) },
  { pos: new THREE.Vector3(0.55, 1.5, 1.1), look: new THREE.Vector3(3.6, 1.65, -0.8) },
  { pos: new THREE.Vector3(0.05, 1.38, -2.2), look: new THREE.Vector3(0, 1.55, -6.8) },
] as const;

export default function RoomScene() {
  const mountRef = useRef<HTMLDivElement>(null);
  const fallbackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    const fallback = fallbackRef.current;
    if (!mount) return;
    if (!canUseWebGL()) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf3eadc);
    scene.fog = new THREE.Fog(0xf3eadc, 14, 28);

    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 40);
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      preserveDrawingBuffer: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mount.appendChild(renderer.domElement);
    document.documentElement.setAttribute("data-webgl", "on");
    fallback?.classList.add("room-fallback-hidden");

    const hemi = new THREE.HemisphereLight(0xfff6e4, 0xd7c09a, 0.92);
    const sun = new THREE.DirectionalLight(0xffe2b0, 1.35);
    sun.position.set(0.4, 3.8, -6.4);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    const fill = new THREE.PointLight(0xffe7c4, 10, 18);
    fill.position.set(-2.4, 2.6, 1.2);
    const windowLight = new THREE.PointLight(0xffe7b8, 22, 16);
    windowLight.position.set(0, 2.4, -7.1);
    scene.add(hemi, sun, fill, windowLight);

    const wood = makeWoodTexture();
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(12, 18),
      new THREE.MeshStandardMaterial({
        map: wood ?? undefined,
        color: wood ? 0xffffff : 0xc4a06a,
        roughness: 0.72,
      }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.z = -2;
    floor.receiveShadow = true;
    scene.add(floor);

    const wallMaterial = new THREE.MeshStandardMaterial({
      color: 0xf6efe4,
      roughness: 0.92,
    });
    const winW = 8.55;
    const winH = 3.42;
    const winY = 2.22;
    const backZ = -8.2;
    const sideW = (12 - winW) / 2;
    const sillH = winY - winH / 2;
    const lintelBottom = winY + winH / 2;
    const lintelH = 5.2 - lintelBottom;
    const leftBack = new THREE.Mesh(
      new THREE.PlaneGeometry(sideW, 5.2),
      wallMaterial,
    );
    leftBack.position.set(-(winW / 2 + sideW / 2), 2.6, backZ);
    const rightBack = leftBack.clone();
    rightBack.position.x = winW / 2 + sideW / 2;
    const sill = new THREE.Mesh(new THREE.PlaneGeometry(winW, sillH), wallMaterial);
    sill.position.set(0, sillH / 2, backZ);
    const lintel = new THREE.Mesh(
      new THREE.PlaneGeometry(winW, Math.max(lintelH, 0.2)),
      wallMaterial,
    );
    lintel.position.set(0, lintelBottom + lintelH / 2, backZ);
    const left = new THREE.Mesh(new THREE.PlaneGeometry(18, 5.2), wallMaterial);
    left.position.set(-5, 2.6, -1);
    left.rotation.y = Math.PI / 2;
    const right = left.clone();
    right.position.x = 5;
    right.rotation.y = -Math.PI / 2;
    const ceiling = new THREE.Mesh(
      new THREE.PlaneGeometry(12, 18),
      new THREE.MeshStandardMaterial({ color: 0xfffaf4, roughness: 1 }),
    );
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.set(0, 4.6, -2);
    const trimMaterial = new THREE.MeshStandardMaterial({
      color: 0x8a6240,
      roughness: 0.55,
    });
    const backTrim = new THREE.Mesh(new THREE.BoxGeometry(12, 0.16, 0.08), trimMaterial);
    backTrim.position.set(0, 0.08, -8.12);
    const leftTrim = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.16, 18), trimMaterial);
    leftTrim.position.set(-4.94, 0.08, -1);
    const rightTrim = leftTrim.clone();
    rightTrim.position.x = 4.94;
    scene.add(
      leftBack,
      rightBack,
      sill,
      lintel,
      left,
      right,
      ceiling,
      backTrim,
      leftTrim,
      rightTrim,
    );

    const stationCopy = [
      { lines: ["A measured", "result"], z: 2.2 },
      { lines: ["Project", "measurement"], z: 0.2 },
      { lines: ["Independent", "check"], z: -1.8 },
    ];
    for (const station of stationCopy) {
      const texture = makeTextTexture(station.lines, {
        width: 900,
        height: 420,
        size: 78,
        color: "#3a2d22",
      });
      if (!texture) continue;
      const plane = new THREE.Mesh(
        new THREE.PlaneGeometry(2.4, 1.15),
        new THREE.MeshBasicMaterial({ map: texture, transparent: true }),
      );
      plane.position.set(-4.82, 2.2, station.z);
      plane.rotation.y = Math.PI / 2;
      scene.add(plane);
    }

    const loader = new THREE.TextureLoader();
    const frames: THREE.Texture[] = [];
    const viewW = winW - 0.16;
    const viewH = winH - 0.16;
    const view = new THREE.Mesh(
      new THREE.PlaneGeometry(viewW, viewH),
      new THREE.MeshBasicMaterial({ color: 0x9bb58a }),
    );
    view.position.set(0, winY, backZ - 0.05);
    scene.add(view);

    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x6b4a2e,
      roughness: 0.48,
    });
    const frameT = 0.16;
    const frameD = 0.14;
    const frameZ = backZ + 0.05;
    const topFrame = new THREE.Mesh(
      new THREE.BoxGeometry(winW + frameT * 2, frameT, frameD),
      frameMat,
    );
    topFrame.position.set(0, winY + winH / 2 + frameT / 2, frameZ);
    const bottomFrame = topFrame.clone();
    bottomFrame.position.y = winY - winH / 2 - frameT / 2;
    const sideFrame = new THREE.Mesh(
      new THREE.BoxGeometry(frameT, winH + frameT * 2, frameD),
      frameMat,
    );
    sideFrame.position.set(-(winW / 2 + frameT / 2), winY, frameZ);
    const rightFrame = sideFrame.clone();
    rightFrame.position.x = winW / 2 + frameT / 2;
    const mullion = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, winH, frameD),
      frameMat,
    );
    mullion.position.set(0, winY, frameZ);
    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(winW, 0.08, frameD),
      frameMat,
    );
    rail.position.set(0, winY, frameZ);
    for (const piece of [topFrame, bottomFrame, sideFrame, rightFrame, mullion, rail]) {
      piece.castShadow = true;
      scene.add(piece);
    }

    loader.load("/images/deomali-hills.jpg", (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      fitCover(texture, viewW, viewH);
      frames.push(texture);
      const material = view.material as THREE.MeshBasicMaterial;
      material.map = texture;
      material.color.set(0xffffff);
      material.needsUpdate = true;
    });

    const rug = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 2.1),
      new THREE.MeshStandardMaterial({ color: 0xc4a27a, roughness: 0.9 }),
    );
    rug.rotation.x = -Math.PI / 2;
    rug.position.set(0, 0.01, -6.45);
    rug.receiveShadow = true;
    scene.add(rug);
    for (const photo of PHOTOS) {
      const frame = new THREE.Mesh(
        new THREE.BoxGeometry(1.35, 1.05, 0.06),
        new THREE.MeshStandardMaterial({ color: 0x6b4a2e, roughness: 0.55 }),
      );
      frame.position.set(photo.x, 1.7, photo.z);
      frame.rotation.y = photo.x < 0 ? Math.PI / 2 : -Math.PI / 2;
      frame.castShadow = true;
      scene.add(frame);

      const image = new THREE.Mesh(
        new THREE.PlaneGeometry(1.18, 0.88),
        new THREE.MeshStandardMaterial({ color: 0xd9c7ae, roughness: 0.8 }),
      );
      image.position.set(
        photo.x + (photo.x < 0 ? 0.04 : -0.04),
        1.7,
        photo.z,
      );
      image.rotation.y = frame.rotation.y;
      scene.add(image);

      loader.load(photo.src, (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        fitCover(texture, 1.18, 0.88);
        frames.push(texture);
        const material = image.material as THREE.MeshStandardMaterial;
        material.map = texture;
        material.color.set(0xffffff);
        material.needsUpdate = true;
      });
    }

    const table = new THREE.Mesh(
      new THREE.BoxGeometry(2.4, 0.12, 1.15),
      new THREE.MeshStandardMaterial({ color: 0x8a5a34, roughness: 0.48 }),
    );
    table.position.set(0, 0.78, -6.5);
    table.castShadow = true;
    table.receiveShadow = true;
    const legMaterial = new THREE.MeshStandardMaterial({
      color: 0x6d4528,
      roughness: 0.6,
    });
    const legs = [
      [-1, -0.42],
      [1, -0.42],
      [-1, 0.42],
      [1, 0.42],
    ].map(([x, z]) => {
      const leg = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.05, 0.72, 10),
        legMaterial,
      );
      leg.position.set(x, 0.36, -6.5 + z);
      leg.castShadow = true;
      return leg;
    });
    scene.add(table, ...legs);

    const cardTexture = makeTextTexture(["Register"], {
      width: 640,
      height: 220,
      size: 84,
      color: "#2c241c",
    });
    if (cardTexture) {
      const card = new THREE.Mesh(
        new THREE.PlaneGeometry(1.1, 0.38),
        new THREE.MeshBasicMaterial({ map: cardTexture, transparent: true }),
      );
      card.rotation.x = -Math.PI / 2;
      card.position.set(0, 0.85, -6.5);
      scene.add(card);
    }

    const pointer = { x: 0, y: 0 };
    const onPointer = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointer);

    const look = new THREE.Vector3();
    const applyCamera = (progress: number) => {
      const scaled = Math.min(Math.max(progress, 0), 1) * (CAMERA_PATH.length - 1);
      const index = Math.min(Math.floor(scaled), CAMERA_PATH.length - 2);
      const t = scaled - index;
      const from = CAMERA_PATH[index];
      const to = CAMERA_PATH[index + 1];
      camera.position.set(
        lerp(from.pos.x, to.pos.x, t),
        lerp(from.pos.y, to.pos.y, t),
        lerp(from.pos.z, to.pos.z, t),
      );
      look.set(
        lerp(from.look.x, to.look.x, t),
        lerp(from.look.y, to.look.y, t),
        lerp(from.look.z, to.look.z, t),
      );
      if (!reduceMotion) {
        camera.position.x += pointer.x * 0.18;
        camera.position.y += -pointer.y * 0.08;
        look.x += pointer.x * 0.35;
        look.y += -pointer.y * 0.18;
      }
      camera.lookAt(look);
    };

    let frame = 0;
    const tick = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      );
      const progress = reduceMotion ? 0 : window.scrollY / maxScroll;
      applyCamera(progress);
      renderer.render(scene, camera);
      if (!reduceMotion) frame = window.requestAnimationFrame(tick);
    };
    const resize = () => {
      const width = Math.max(window.innerWidth, 1);
      const height = Math.max(window.innerHeight, 1);
      camera.aspect = width / height;
      camera.fov = camera.aspect < 0.75 ? 36 : 50;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      if (reduceMotion) tick();
    };
    resize();
    window.addEventListener("resize", resize);
    const onScroll = () => {
      if (reduceMotion) return;
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      );
      applyCamera(window.scrollY / maxScroll);
      renderer.render(scene, camera);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    tick();

    const redrawType = () => {
      renderer.render(scene, camera);
    };
    document.fonts?.ready.then(redrawType).catch(() => undefined);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const material = object.material;
          const materials = Array.isArray(material) ? material : [material];
          for (const item of materials) {
            const mapped = item as THREE.MeshStandardMaterial;
            mapped.map?.dispose();
            item.dispose();
          }
        }
      });
      wood?.dispose();
      for (const texture of frames) texture.dispose();
      renderer.dispose();
      document.documentElement.removeAttribute("data-webgl");
      fallback?.classList.remove("room-fallback-hidden");
      if (renderer.domElement.parentElement === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="room-scene" aria-hidden="true">
      <div ref={fallbackRef} className="room-fallback">
        <Image
          src="/images/deomali-hills.jpg"
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div ref={mountRef} className="room-canvas" />
    </div>
  );
}
