"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function ThreeHeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      52,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.z = 11;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Central icosahedron wireframe + inner core
    const icoGeo = new THREE.IcosahedronGeometry(2.6, 1);
    const icoWire = new THREE.WireframeGeometry(icoGeo);
    const icoMat = new THREE.LineBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.36,
    });
    const icosahedron = new THREE.LineSegments(icoWire, icoMat);
    group.add(icosahedron);

    const innerGeo = new THREE.OctahedronGeometry(1.35, 0);
    const innerWire = new THREE.WireframeGeometry(innerGeo);
    const innerMat = new THREE.LineBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.52,
    });
    const innerCore = new THREE.LineSegments(innerWire, innerMat);
    group.add(innerCore);

    // Orbital ring
    const ringGeo = new THREE.TorusGeometry(3.85, 0.015, 8, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.35,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2.6;
    ring.rotation.y = 0.35;
    group.add(ring);

    // Particle cloud & interconnected network nodes
    const particleCount = 140;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const palette = [
      new THREE.Color(0x3b82f6),
      new THREE.Color(0x06b6d4),
      new THREE.Color(0x8b5cf6),
    ];

    for (let i = 0; i < particleCount; i++) {
      const radius = 3.2 + Math.random() * 5.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.75;
      positions[i * 3 + 2] = radius * Math.cos(phi);

      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    particlesGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.085,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
    });

    const particles = new THREE.Points(particlesGeo, particlesMat);
    group.add(particles);

    // Connect nearby nodes with subtle lines
    const linePositions: number[] = [];
    const maxDist = 2.6;
    for (let i = 0; i < 65; i++) {
      for (let j = i + 1; j < 65; j++) {
        const dx = positions[i * 3] - positions[j * 3];
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < maxDist) {
          linePositions.push(
            positions[i * 3],
            positions[i * 3 + 1],
            positions[i * 3 + 2],
            positions[j * 3],
            positions[j * 3 + 1],
            positions[j * 3 + 2]
          );
        }
      }
    }

    const netGeo = new THREE.BufferGeometry();
    netGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(linePositions, 3)
    );
    const netMat = new THREE.LineBasicMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.14,
    });
    const networkLines = new THREE.LineSegments(netGeo, netMat);
    group.add(networkLines);

    // Position composition slightly right on larger screens
    const updateGroupOffset = () => {
      if (window.innerWidth >= 1024) {
        group.position.x = 2.5;
      } else {
        group.position.x = 0;
      }
    };
    updateGroupOffset();

    let mouseX = 0;
    let mouseY = 0;
    const onPointerMove = (e: PointerEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.6;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.4;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      updateGroupOffset();
    };
    window.addEventListener("resize", onResize);

    let frameId = 0;
    const animate = () => {
      if (!prefersReducedMotion) {
        icosahedron.rotation.y += 0.0022;
        icosahedron.rotation.x += 0.001;
        innerCore.rotation.y -= 0.004;
        innerCore.rotation.z += 0.002;
        ring.rotation.z += 0.0025;
        particles.rotation.y += 0.0012;
        networkLines.rotation.y += 0.0012;

        group.rotation.y += (mouseX - group.rotation.y) * 0.03;
        group.rotation.x += (-mouseY - group.rotation.x) * 0.03;
      }
      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      icoGeo.dispose();
      icoWire.dispose();
      icoMat.dispose();
      innerGeo.dispose();
      innerWire.dispose();
      innerMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      netGeo.dispose();
      netMat.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none opacity-85"
    />
  );
}
