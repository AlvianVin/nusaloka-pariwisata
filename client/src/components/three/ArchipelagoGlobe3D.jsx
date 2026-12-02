import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Link } from 'react-router-dom';
import { Compass, MapPin, ArrowUpRight, RotateCw } from 'lucide-react';
import { formatRupiah } from '../../lib/api';

function latLngToVector3(lat, lng, radius) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

const FALLBACK_PINS = [
  {
    slug: 'raja-ampat',
    name: 'Kepulauan Raja Ampat',
    province: 'Papua Barat Daya',
    category: 'Pantai & Laut',
    price_estimate: 6500000,
    latitude: -0.506,
    longitude: 130.514,
  },
  {
    slug: 'gunung-bromo',
    name: 'Gunung Bromo',
    province: 'Jawa Timur',
    category: 'Gunung & Alam',
    price_estimate: 1450000,
    latitude: -7.942,
    longitude: 112.953,
  },
  {
    slug: 'ubud-nusa-penida',
    name: 'Ubud & Nusa Penida',
    province: 'Bali',
    category: 'Pantai & Laut',
    price_estimate: 2950000,
    latitude: -8.506,
    longitude: 115.262,
  },
  {
    slug: 'labuan-bajo-komodo',
    name: 'Labuan Bajo & Komodo',
    province: 'Nusa Tenggara Timur',
    category: 'Pantai & Laut',
    price_estimate: 4200000,
    latitude: -8.496,
    longitude: 119.887,
  },
  {
    slug: 'yogyakarta-borobudur',
    name: 'Yogyakarta & Borobudur',
    province: 'DI Yogyakarta',
    category: 'Budaya & Sejarah',
    price_estimate: 1850000,
    latitude: -7.607,
    longitude: 110.203,
  },
  {
    slug: 'danau-toba-samosir',
    name: 'Danau Toba & Samosir',
    province: 'Sumatera Utara',
    category: 'Danau & Dataran Tinggi',
    price_estimate: 2100000,
    latitude: 2.611,
    longitude: 98.828,
  },
];

export default function ArchipelagoGlobe3D({ destinations = [] }) {
  const containerRef = useRef(null);
  const pinsData = destinations.length > 0 ? destinations : FALLBACK_PINS;
  const [selectedPin, setSelectedPin] = useState(pinsData[0]);
  const [autoSpin, setAutoSpin] = useState(true);
  const autoSpinRef = useRef(true);

  useEffect(() => {
    autoSpinRef.current = autoSpin;
  }, [autoSpin]);

  useEffect(() => {
    if (destinations.length > 0 && !selectedPin) {
      setSelectedPin(destinations[0]);
    }
  }, [destinations, selectedPin]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 460;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.4, 5.4);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight(0xd9f99d, 0.9);
    scene.add(ambient);

    const sunLight = new THREE.DirectionalLight(0xfffbeb, 2.2);
    sunLight.position.set(5, 4, 6);
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x2dd4bf, 1.3);
    rimLight.position.set(-5, -2, -4);
    scene.add(rimLight);

    // Master pivot rotated to face Indonesia (~115°E, -2°S)
    const globeGroup = new THREE.Group();
    globeGroup.rotation.y = -Math.PI * 1.15;
    globeGroup.rotation.x = 0.12;
    scene.add(globeGroup);

    const RADIUS = 1.75;

    // Ocean sphere
    const oceanGeo = new THREE.SphereGeometry(RADIUS, 64, 64);
    const oceanMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b4f5c,
      roughness: 0.25,
      metalness: 0.1,
      clearcoat: 0.6,
      clearcoatRoughness: 0.2,
    });
    const oceanMesh = new THREE.Mesh(oceanGeo, oceanMat);
    globeGroup.add(oceanMesh);

    // Subtle latitude/longitude wireframe
    const wireGeo = new THREE.SphereGeometry(RADIUS + 0.008, 28, 18);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x2dd4bf,
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    });
    globeGroup.add(new THREE.Mesh(wireGeo, wireMat));

    // Atmosphere glow ring
    const atmosGeo = new THREE.SphereGeometry(RADIUS + 0.14, 48, 48);
    const atmosMat = new THREE.MeshBasicMaterial({
      color: 0x14b8a6,
      transparent: true,
      opacity: 0.1,
      side: THREE.BackSide,
    });
    globeGroup.add(new THREE.Mesh(atmosGeo, atmosMat));

    // Stylized archipelago island clusters along Indonesia coordinates
    const archipelagoClusters = [
      // Sumatera
      [3.5, 97.5, 0.16], [1.2, 99.5, 0.18], [-1.5, 101.8, 0.19], [-4.2, 104.5, 0.17],
      // Jawa
      [-6.8, 107.2, 0.14], [-7.4, 110.2, 0.14], [-7.8, 112.9, 0.14],
      // Bali & Nusa Tenggara
      [-8.4, 115.2, 0.09], [-8.6, 117.5, 0.1], [-8.5, 119.9, 0.09], [-9.6, 122.0, 0.1],
      // Kalimantan
      [1.2, 111.5, 0.22], [0.2, 114.5, 0.25], [-1.8, 115.5, 0.2], [1.8, 116.5, 0.17],
      // Sulawesi
      [0.8, 121.0, 0.14], [-1.5, 120.5, 0.16], [-3.8, 120.2, 0.13], [-3.2, 122.3, 0.12],
      // Maluku & Papua
      [-1.0, 128.0, 0.1], [-0.5, 130.5, 0.11], [-2.5, 134.5, 0.22], [-4.2, 138.0, 0.26],
    ];

    const islandMat = new THREE.MeshStandardMaterial({
      color: 0x34d399,
      roughness: 0.55,
      metalness: 0.05,
    });

    archipelagoClusters.forEach(([lat, lng, size], idx) => {
      const pos = latLngToVector3(lat, lng, RADIUS - 0.02);
      const geo = new THREE.DodecahedronGeometry(size, 1);
      const island = new THREE.Mesh(geo, islandMat);
      island.position.copy(pos);
      island.lookAt(0, 0, 0);
      island.scale.set(1.2, 0.85, 0.45 + (idx % 3) * 0.1);
      globeGroup.add(island);
    });

    // Orbital ring
    const ringGeo = new THREE.TorusGeometry(RADIUS + 0.52, 0.012, 16, 120);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xfdba74,
      transparent: true,
      opacity: 0.45,
    });
    const orbitalRing = new THREE.Mesh(ringGeo, ringMat);
    orbitalRing.rotation.x = Math.PI / 2.3;
    orbitalRing.rotation.y = 0.25;
    scene.add(orbitalRing);

    // Floating stars / dust particles
    const starCount = 180;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 14;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xfef3c7,
      size: 0.045,
      transparent: true,
      opacity: 0.75,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Interactive destination pins
    const pinMeshes = [];
    const pulseRings = [];

    pinsData.forEach((dest) => {
      const lat = Number(dest.latitude) || -2;
      const lng = Number(dest.longitude) || 115;
      const surfacePos = latLngToVector3(lat, lng, RADIUS + 0.05);
      const normal = surfacePos.clone().normalize();

      const pinGroup = new THREE.Group();
      pinGroup.position.copy(surfacePos);
      pinGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);

      const stemGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.22, 8);
      const stemMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
      const stem = new THREE.Mesh(stemGeo, stemMat);
      stem.position.y = 0.11;
      pinGroup.add(stem);

      const headGeo = new THREE.SphereGeometry(0.068, 16, 16);
      const headMat = new THREE.MeshStandardMaterial({
        color: 0xf97316,
        emissive: 0xea580c,
        emissiveIntensity: 0.85,
        roughness: 0.2,
      });
      const head = new THREE.Mesh(headGeo, headMat);
      head.position.y = 0.24;
      head.userData = { destination: dest };
      pinGroup.add(head);
      pinMeshes.push(head);

      const pulseGeo = new THREE.RingGeometry(0.06, 0.095, 24);
      const pulseMat = new THREE.MeshBasicMaterial({
        color: 0xfdba74,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.8,
      });
      const pulse = new THREE.Mesh(pulseGeo, pulseMat);
      pulse.rotation.x = Math.PI / 2;
      pulse.position.y = 0.02;
      pinGroup.add(pulse);
      pulseRings.push(pulse);

      globeGroup.add(pinGroup);
    });

    // Pointer interaction (drag to rotate + raycast click/hover)
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let dragDistance = 0;
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const updatePointer = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (e) => {
      isDragging = true;
      dragDistance = 0;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerMove = (e) => {
      updatePointer(e);
      if (isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        dragDistance += Math.abs(dx) + Math.abs(dy);
        globeGroup.rotation.y += dx * 0.007;
        globeGroup.rotation.x = Math.max(-0.7, Math.min(0.85, globeGroup.rotation.x + dy * 0.005));
        prevX = e.clientX;
        prevY = e.clientY;
        return;
      }

      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(pinMeshes, false);
      renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
      if (hits.length > 0 && hits[0].object.userData?.destination) {
        setSelectedPin(hits[0].object.userData.destination);
      }
    };

    const onPointerUp = (e) => {
      if (dragDistance < 6) {
        updatePointer(e);
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(pinMeshes, false);
        if (hits.length > 0 && hits[0].object.userData?.destination) {
          setSelectedPin(hits[0].object.userData.destination);
          setAutoSpin(false);
        }
      }
      isDragging = false;
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 520;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let frameId;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      if (autoSpinRef.current && !isDragging) {
        globeGroup.rotation.y += 0.0022;
      }
      orbitalRing.rotation.z = elapsed * 0.15;
      stars.rotation.y = elapsed * 0.02;

      pulseRings.forEach((ring, i) => {
        const s = 1 + ((elapsed * 1.4 + i * 0.4) % 1) * 1.1;
        ring.scale.set(s, s, s);
        ring.material.opacity = Math.max(0, 1 - ((elapsed * 1.4 + i * 0.4) % 1));
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      domEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, [pinsData]);

  return (
    <div className="relative h-[430px] sm:h-[490px] w-full rounded-3xl overflow-hidden border border-white/15 bg-gradient-to-b from-ocean-900/70 to-slate-950/70 shadow-2xl">
      <div ref={containerRef} className="w-full h-full" />

      {/* Top Hint & Controls */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
        <div className="inline-flex items-center gap-2 rounded-full bg-slate-950/65 backdrop-blur-md border border-white/15 px-3.5 py-1.5 text-xs font-medium text-teal-100">
          <Compass className="w-3.5 h-3.5 text-amber-300" />
          <span>Seret globe & arahkan ke pin oranye (Three.js 3D)</span>
        </div>
        <button
          type="button"
          onClick={() => setAutoSpin((v) => !v)}
          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-slate-950/70 hover:bg-slate-900 border border-white/15 px-3 py-1.5 text-xs font-medium text-white transition"
          title="Putar otomatis"
        >
          <RotateCw className={`w-3.5 h-3.5 ${autoSpin ? 'animate-spin text-teal-300' : 'text-slate-400'}`} />
          <span>{autoSpin ? 'Auto' : 'Jeda'}</span>
        </button>
      </div>

      {/* Selected Pin Card */}
      {selectedPin && (
        <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:w-80 rounded-2xl bg-slate-950/80 backdrop-blur-md border border-white/15 p-4 text-white shadow-xl">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wider font-semibold text-amber-300">
                <MapPin className="w-3 h-3" />
                <span>{selectedPin.province}</span>
              </div>
              <h3 className="font-bold text-base leading-snug mt-0.5">{selectedPin.name}</h3>
              <p className="text-xs text-teal-200/90 mt-1">
                Mulai {formatRupiah(selectedPin.price_estimate)} · {selectedPin.category}
              </p>
            </div>
            <Link
              to={`/destinasi/${selectedPin.slug}`}
              className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-xl bg-coral-500 hover:bg-coral-600 text-white transition"
              aria-label={`Lihat ${selectedPin.name}`}
            >
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
