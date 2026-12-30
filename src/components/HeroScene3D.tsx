import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export function HeroScene3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    // Master sculpture group
    const group = new THREE.Group();
    scene.add(group);

    // Inner obsidian crystalline core
    const coreGeo = new THREE.IcosahedronGeometry(1.38, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#0e131d"),
      metalness: 0.78,
      roughness: 0.28,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    // Subtle slate wireframe lattice enveloping core
    const wireGeo = new THREE.IcosahedronGeometry(1.56, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#94a3b8"),
      wireframe: true,
      transparent: true,
      opacity: 0.2,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    group.add(wireMesh);

    // Orbital Ring 1
    const ring1Geo = new THREE.TorusGeometry(2.32, 0.012, 16, 128);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#94a3b8"),
      transparent: true,
      opacity: 0.35,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI * 0.38;
    ring1.rotation.y = Math.PI * 0.14;
    group.add(ring1);

    // Orbital Ring 2
    const ring2Geo = new THREE.TorusGeometry(2.74, 0.01, 16, 128);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#64748b"),
      transparent: true,
      opacity: 0.28,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI * 0.32;
    ring2.rotation.y = Math.PI * 0.42;
    group.add(ring2);

    // Orbiting satellite nodes
    const satelliteGroup = new THREE.Group();
    const satGeo = new THREE.SphereGeometry(0.055, 16, 16);
    const satPositions = [
      { r: 2.32, a: 0.4, tiltX: Math.PI * 0.38, tiltY: Math.PI * 0.14, color: "#cbd5e1" },
      { r: 2.32, a: Math.PI + 0.4, tiltX: Math.PI * 0.38, tiltY: Math.PI * 0.14, color: "#94a3b8" },
      { r: 2.74, a: 1.9, tiltX: -Math.PI * 0.32, tiltY: Math.PI * 0.42, color: "#64748b" },
      { r: 2.74, a: 5.0, tiltX: -Math.PI * 0.32, tiltY: Math.PI * 0.42, color: "#cbd5e1" },
    ];
    const satellites: {
      mesh: THREE.Mesh;
      r: number;
      a: number;
      speed: number;
      tiltX: number;
      tiltY: number;
    }[] = [];

    satPositions.forEach((s, i) => {
      const m = new THREE.Mesh(
        satGeo,
        new THREE.MeshBasicMaterial({ color: new THREE.Color(s.color) })
      );
      satelliteGroup.add(m);
      satellites.push({
        mesh: m,
        r: s.r,
        a: s.a,
        speed: i < 2 ? 0.52 : -0.36,
        tiltX: s.tiltX,
        tiltY: s.tiltY,
      });
    });
    group.add(satelliteGroup);

    // Subtle floating particle field
    const particleCount = 320;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    const c1 = new THREE.Color("#64748b");
    const c2 = new THREE.Color("#94a3b8");
    const c3 = new THREE.Color("#cbd5e1");

    for (let i = 0; i < particleCount; i++) {
      const radius = 3.1 + Math.random() * 6.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pPositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pPositions[i * 3 + 2] = radius * Math.cos(phi);

      const pick = i % 3 === 0 ? c1 : i % 3 === 1 ? c2 : c3;
      pColors[i * 3] = pick.r;
      pColors[i * 3 + 1] = pick.g;
      pColors[i * 3 + 2] = pick.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(pColors, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.028,
      vertexColors: true,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Neutral studio lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.45);
    scene.add(ambient);

    const keyLight = new THREE.PointLight("#e2e8f0", 18, 22);
    keyLight.position.set(4, 3, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight("#94a3b8", 14, 22);
    rimLight.position.set(-4.5, -2.5, 3);
    scene.add(rimLight);

    const topLight = new THREE.DirectionalLight("#f1f5f9", 1.1);
    topLight.position.set(0, 6, 4);
    scene.add(topLight);

    // Pointer + scroll interaction
    let targetX = 0;
    let targetY = 0;
    let scrollFactor = 0;

    const onPointerMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      const vh = window.innerHeight || 1;
      scrollFactor = Math.min(1, Math.max(0, window.scrollY / vh));
    };

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("mousemove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let rafId = 0;
    const tempVec = new THREE.Vector3();
    const euler = new THREE.Euler();

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = prefersReduced ? 0 : clock.getElapsedTime();

      // Core gentle rotation + breathing
      coreMesh.rotation.x = t * 0.18 + targetY * 0.25;
      coreMesh.rotation.y = t * 0.24 + targetX * 0.35;
      wireMesh.rotation.x = -t * 0.11 + targetY * 0.18;
      wireMesh.rotation.y = t * 0.16 + targetX * 0.22;

      ring1.rotation.z = t * 0.22;
      ring2.rotation.z = -t * 0.18;

      satellites.forEach((s) => {
        const angle = s.a + t * s.speed;
        tempVec.set(Math.cos(angle) * s.r, Math.sin(angle) * s.r, 0);
        euler.set(s.tiltX, s.tiltY, 0);
        tempVec.applyEuler(euler);
        s.mesh.position.copy(tempVec);
      });

      particles.rotation.y = t * 0.035;
      particles.rotation.x = t * 0.015;

      // Smooth mouse follow & subtle scroll morph
      group.position.x += (targetX * 0.32 - group.position.x) * 0.04;
      group.position.y += (-targetY * 0.22 + scrollFactor * 0.9 - group.position.y) * 0.04;
      const targetScale = 1 - scrollFactor * 0.18;
      group.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.06);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      satGeo.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglError) {
    return (
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="h-72 w-72 sm:h-96 sm:w-96 rounded-full border border-white/10" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none opacity-75"
      aria-hidden="true"
    />
  );
}
