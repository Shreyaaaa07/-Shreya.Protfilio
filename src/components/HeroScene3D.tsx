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
      color: new THREE.Color("#0b1220"),
      emissive: new THREE.Color("#0f2b33"),
      emissiveIntensity: 0.45,
      metalness: 0.85,
      roughness: 0.14,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    // Glowing teal-indigo wireframe lattice enveloping core
    const wireGeo = new THREE.IcosahedronGeometry(1.56, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#5eead4"),
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    group.add(wireMesh);

    // Outer subtle harmonic shell
    const haloGeo = new THREE.SphereGeometry(1.92, 48, 48);
    const haloMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uColor1: { value: new THREE.Color("#5eead4") },
        uColor2: { value: new THREE.Color("#818cf8") },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vViewPosition = -mvPosition.xyz;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor1;
        uniform vec3 uColor2;
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        void main() {
          float fresnel = pow(1.0 - max(dot(normalize(vNormal), normalize(vViewPosition)), 0.0), 3.4);
          vec3 col = mix(uColor1, uColor2, vNormal.y * 0.5 + 0.5);
          gl_FragColor = vec4(col, fresnel * 0.42);
        }
      `,
    });
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    group.add(haloMesh);

    // Orbital Ring 1 (Teal)
    const ring1Geo = new THREE.TorusGeometry(2.32, 0.018, 16, 128);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#5eead4"),
      transparent: true,
      opacity: 0.55,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI * 0.38;
    ring1.rotation.y = Math.PI * 0.14;
    group.add(ring1);

    // Orbital Ring 2 (Indigo)
    const ring2Geo = new THREE.TorusGeometry(2.74, 0.012, 16, 128);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#818cf8"),
      transparent: true,
      opacity: 0.38,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI * 0.32;
    ring2.rotation.y = Math.PI * 0.42;
    group.add(ring2);

    // Orbiting luminous satellite nodes
    const satelliteGroup = new THREE.Group();
    const satGeo = new THREE.SphereGeometry(0.065, 16, 16);
    const satPositions = [
      { r: 2.32, a: 0.4, tiltX: Math.PI * 0.38, tiltY: Math.PI * 0.14, color: "#5eead4" },
      { r: 2.32, a: Math.PI + 0.4, tiltX: Math.PI * 0.38, tiltY: Math.PI * 0.14, color: "#22d3ee" },
      { r: 2.74, a: 1.9, tiltX: -Math.PI * 0.32, tiltY: Math.PI * 0.42, color: "#818cf8" },
      { r: 2.74, a: 5.0, tiltX: -Math.PI * 0.32, tiltY: Math.PI * 0.42, color: "#c4b5fd" },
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

    // Ambient floating star/neural particle cloud
    const particleCount = 420;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    const c1 = new THREE.Color("#5eead4");
    const c2 = new THREE.Color("#818cf8");
    const c3 = new THREE.Color("#e2e8f0");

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
      size: 0.032,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Dramatic lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.35);
    scene.add(ambient);

    const keyLight = new THREE.PointLight("#5eead4", 26, 22);
    keyLight.position.set(4, 3, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight("#818cf8", 22, 22);
    rimLight.position.set(-4.5, -2.5, 3);
    scene.add(rimLight);

    const topLight = new THREE.DirectionalLight("#e2e8f0", 1.1);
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
      haloGeo.dispose();
      haloMat.dispose();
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
        <div className="h-72 w-72 sm:h-96 sm:w-96 rounded-full border border-teal-300/20 bg-gradient-to-br from-teal-400/15 via-transparent to-indigo-400/20 blur-sm animate-float-slow" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none opacity-90"
      aria-hidden="true"
    />
  );
}
