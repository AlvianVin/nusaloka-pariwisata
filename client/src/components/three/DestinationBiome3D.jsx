import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCw, Box } from 'lucide-react';

export default function DestinationBiome3D({ biome = 'archipelago', title = 'Pratinjau 3D' }) {
  const mountRef = useRef(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const autoRotateRef = useRef(true);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 2.8, 5.2);
    camera.lookAt(0, 0.2, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lights
    scene.add(new THREE.AmbientLight(0xfef3c7, 0.85));
    const sun = new THREE.DirectionalLight(0xfffbeb, 2.1);
    sun.position.set(4, 6, 4);
    scene.add(sun);

    const fill = new THREE.DirectionalLight(0x38bdf8, 0.9);
    fill.position.set(-4, 2, -4);
    scene.add(fill);

    const diorama = new THREE.Group();
    scene.add(diorama);

    // Base pedestal / water disc
    const waterColor = biome === 'volcano' ? 0x0f172a : biome === 'lake' ? 0x0284c7 : 0x0d9488;
    const waterGeo = new THREE.CylinderGeometry(2.35, 2.25, 0.28, 48, 1);
    const waterMat = new THREE.MeshPhysicalMaterial({
      color: waterColor,
      roughness: 0.18,
      metalness: 0.08,
      clearcoat: 0.7,
      transparent: true,
      opacity: 0.92,
    });
    const waterMesh = new THREE.Mesh(waterGeo, waterMat);
    waterMesh.position.y = -0.15;
    diorama.add(waterMesh);

    // Animated wave ring
    const waveRingGeo = new THREE.RingGeometry(1.7, 2.28, 48);
    const waveRingMat = new THREE.MeshBasicMaterial({
      color: biome === 'volcano' ? 0xfb923c : 0x5eead4,
      transparent: true,
      opacity: 0.32,
      side: THREE.DoubleSide,
    });
    const waveRing = new THREE.Mesh(waveRingGeo, waveRingMat);
    waveRing.rotation.x = -Math.PI / 2;
    waveRing.position.y = 0.01;
    diorama.add(waveRing);

    const particles = [];

    if (biome === 'volcano') {
      // Volcanic sand base
      const sandGeo = new THREE.CylinderGeometry(1.85, 2.05, 0.22, 32);
      const sandMat = new THREE.MeshStandardMaterial({ color: 0x78716c, roughness: 0.9 });
      const sand = new THREE.Mesh(sandGeo, sandMat);
      sand.position.y = 0.05;
      diorama.add(sand);

      // Volcano cone
      const coneGeo = new THREE.ConeGeometry(1.15, 1.45, 24, 1, false);
      const coneMat = new THREE.MeshStandardMaterial({ color: 0x57534e, roughness: 0.88, flatShading: true });
      const cone = new THREE.Mesh(coneGeo, coneMat);
      cone.position.y = 0.78;
      diorama.add(cone);

      // Glowing lava core
      const lavaGeo = new THREE.SphereGeometry(0.24, 16, 16);
      const lavaMat = new THREE.MeshBasicMaterial({ color: 0xf97316 });
      const lava = new THREE.Mesh(lavaGeo, lavaMat);
      lava.position.y = 1.42;
      diorama.add(lava);

      // Secondary ridge
      const ridgeGeo = new THREE.ConeGeometry(0.65, 0.9, 12);
      const ridgeMat = new THREE.MeshStandardMaterial({ color: 0x65a30d, roughness: 0.85, flatShading: true });
      const ridge = new THREE.Mesh(ridgeGeo, ridgeMat);
      ridge.position.set(-1.05, 0.5, 0.45);
      diorama.add(ridge);

      // Smoke puffs
      const smokeMat = new THREE.MeshStandardMaterial({ color: 0xe7e5e4, transparent: true, opacity: 0.65 });
      for (let i = 0; i < 6; i++) {
        const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(0.14 + (i % 3) * 0.04, 1), smokeMat);
        puff.position.set((i % 2 - 0.5) * 0.15, 1.65 + i * 0.22, 0);
        puff.userData = { baseY: 1.6, offset: i * 0.5, speed: 0.45 };
        diorama.add(puff);
        particles.push(puff);
      }
    } else if (biome === 'temple') {
      // Green lawn base
      const lawnGeo = new THREE.CylinderGeometry(1.95, 2.05, 0.22, 36);
      const lawnMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.85 });
      const lawn = new THREE.Mesh(lawnGeo, lawnMat);
      lawn.position.y = 0.05;
      diorama.add(lawn);

      // Stepped Borobudur-inspired temple terraces
      const stoneMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.8, flatShading: true });
      const tiers = [
        [1.9, 0.22, 0.22],
        [1.45, 0.22, 0.44],
        [1.05, 0.22, 0.66],
      ];
      tiers.forEach(([size, h, y]) => {
        const box = new THREE.Mesh(new THREE.BoxGeometry(size, h, size), stoneMat);
        box.position.y = y;
        diorama.add(box);
      });

      // Circular stupa terraces + main stupa
      const ringBase = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.52, 0.2, 24), stoneMat);
      ringBase.position.y = 0.87;
      diorama.add(ringBase);

      const mainStupa = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.58, 16), stoneMat);
      mainStupa.position.y = 1.24;
      diorama.add(mainStupa);

      // Mini stupas
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2;
        const mini = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.2, 10), stoneMat);
        mini.position.set(Math.cos(angle) * 0.4, 1.04, Math.sin(angle) * 0.4);
        diorama.add(mini);
      }

      // Golden sunrise orb
      const sunOrb = new THREE.Mesh(
        new THREE.SphereGeometry(0.22, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
      );
      sunOrb.position.set(-1.3, 1.85, -1.2);
      diorama.add(sunOrb);
    } else if (biome === 'lake') {
      // Caldera hills around sunken lake
      const hillMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.8, flatShading: true });
      for (let i = 0; i < 12; i++) {
        const angle = (i / 12) * Math.PI * 2;
        const r = 1.52;
        const h = 0.7 + (i % 3) * 0.35;
        const hill = new THREE.Mesh(new THREE.ConeGeometry(0.68, h, 8), hillMat);
        hill.position.set(Math.cos(angle) * r, h / 2 - 0.05, Math.sin(angle) * r);
        diorama.add(hill);
      }
      // Samosir center island
      const centerIsland = new THREE.Mesh(new THREE.ConeGeometry(0.58, 0.55, 10), hillMat);
      centerIsland.position.set(0.15, 0.25, 0);
      diorama.add(centerIsland);

      // Traditional Batak roof silhouette
      const roof = new THREE.Mesh(
        new THREE.ConeGeometry(0.22, 0.3, 4),
        new THREE.MeshStandardMaterial({ color: 0x9a3412 })
      );
      roof.position.set(0.15, 0.58, 0.15);
      diorama.add(roof);
    } else {
      // Archipelago / Coral karst islands (Raja Ampat, Bali, Labuan Bajo)
      const karstPositions = [
        [0, 0.55, 0, 0.52, 1.1],
        [-0.85, 0.4, 0.45, 0.42, 0.85],
        [0.95, 0.38, -0.3, 0.38, 0.78],
        [0.45, 0.28, 0.85, 0.32, 0.62],
        [-0.55, 0.32, -0.82, 0.36, 0.7],
      ];

      const sandMat = new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.7 });
      const greenMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.75, flatShading: true });

      karstPositions.forEach(([x, y, z, r, h]) => {
        const beach = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.15, r * 1.25, 0.12, 16), sandMat);
        beach.position.set(x, 0.04, z);
        diorama.add(beach);

        const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), greenMat);
        rock.scale.set(1, h / r, 1);
        rock.position.set(x, y, z);
        diorama.add(rock);
      });

      // Tiny stylized phinisi / boat
      const boatGroup = new THREE.Group();
      const hull = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.08, 0.12),
        new THREE.MeshStandardMaterial({ color: 0x92400e })
      );
      const sail = new THREE.Mesh(
        new THREE.ConeGeometry(0.12, 0.32, 3),
        new THREE.MeshStandardMaterial({ color: 0xffffff })
      );
      sail.position.y = 0.2;
      boatGroup.add(hull, sail);
      boatGroup.position.set(0.25, 0.06, -0.95);
      boatGroup.userData = { isBoat: true };
      diorama.add(boatGroup);
      particles.push(boatGroup);
    }

    // Floating clouds
    const cloudMat = new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 });
    const clouds = [];
    for (let c = 0; c < 3; c++) {
      const cloud = new THREE.Group();
      const c1 = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 12), cloudMat);
      const c2 = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), cloudMat);
      c2.position.set(0.16, -0.02, 0.03);
      cloud.add(c1, c2);
      cloud.position.set(-1.3 + c * 1.25, 1.9 + (c % 2) * 0.25, -0.6 + c * 0.4);
      cloud.userData = { baseX: cloud.position.x, offset: c * 1.4 };
      diorama.add(cloud);
      clouds.push(cloud);
    }

    let isDragging = false;
    let prevX = 0;
    let prevY = 0;

    const onDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      diorama.rotation.y += dx * 0.01;
      diorama.rotation.x = Math.max(-0.35, Math.min(0.45, diorama.rotation.x + dy * 0.006));
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onUp = () => {
      isDragging = false;
    };

    const domEl = renderer.domElement;
    domEl.style.cursor = 'grab';
    domEl.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let frameId;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (autoRotateRef.current && !isDragging) {
        diorama.rotation.y += 0.004;
      }

      waveRing.scale.setScalar(1 + Math.sin(t * 2) * 0.03);

      clouds.forEach((cloud) => {
        cloud.position.x = cloud.userData.baseX + Math.sin(t * 0.6 + cloud.userData.offset) * 0.25;
      });

      particles.forEach((p) => {
        if (p.userData.isBoat) {
          p.position.y = 0.06 + Math.sin(t * 2.4) * 0.025;
          p.rotation.z = Math.sin(t * 1.8) * 0.06;
        } else {
          const cycle = (t * p.userData.speed + p.userData.offset) % 1.4;
          p.position.y = p.userData.baseY + cycle;
          p.scale.setScalar(0.7 + cycle * 0.5);
        }
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      domEl.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, [biome]);

  return (
    <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-ocean-900 via-ocean-800 to-slate-900 border border-ocean-700/40 shadow-xl">
      <div className="h-[310px] sm:h-[360px] w-full" ref={mountRef} />
      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-950/65 backdrop-blur-md border border-white/15 px-3 py-1 text-xs font-medium text-teal-100">
          <Box className="w-3.5 h-3.5 text-amber-300" />
          Diorama 3D Interaktif: {title}
        </span>
        <button
          type="button"
          onClick={() => setAutoRotate((v) => !v)}
          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-slate-950/70 hover:bg-slate-900 border border-white/15 px-3 py-1 text-xs font-medium text-white transition"
        >
          <RotateCw className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin text-teal-300' : 'text-slate-400'}`} />
          {autoRotate ? 'Auto' : 'Jeda'}
        </button>
      </div>
      <div className="absolute bottom-3 left-3.5 text-[11px] text-teal-100/80 bg-slate-950/50 px-2.5 py-1 rounded-full">
        Seret untuk memutar 360°
      </div>
    </div>
  );
}
