"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export function HeroLoomCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer | null = null;
    let animationId: number | null = null;

    try {
      const scene = new THREE.Scene();
      const width = container.clientWidth || 540;
      const height = container.clientHeight || 540;

      const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
      camera.position.set(0, 0.3, 7.8);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.25;

      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      // Studio brushed-platinum lighting rig
      const ambient = new THREE.AmbientLight(0xc7cdd4, 0.55);
      scene.add(ambient);

      const keyLight = new THREE.DirectionalLight(0xffffff, 2.8);
      keyLight.position.set(5, 7, 6);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0xc7cdd4, 2.1);
      rimLight.position.set(-6, -4, 4);
      scene.add(rimLight);

      const topAccent = new THREE.PointLight(0xffffff, 1.8, 22);
      topAccent.position.set(0, 5, 4);
      scene.add(topAccent);

      const underFill = new THREE.PointLight(0x8893a0, 1.1, 18);
      underFill.position.set(2, -5, 2);
      scene.add(underFill);

      const loomGroup = new THREE.Group();
      scene.add(loomGroup);

      // Brushed platinum + carbon alloy materials
      const brushedPlatinum = new THREE.MeshStandardMaterial({
        color: 0xd4dae0,
        metalness: 0.94,
        roughness: 0.2,
      });

      const satinSilver = new THREE.MeshStandardMaterial({
        color: 0xaab3bd,
        metalness: 0.88,
        roughness: 0.3,
      });

      const carbonSteel = new THREE.MeshStandardMaterial({
        color: 0x1e252e,
        metalness: 0.86,
        roughness: 0.28,
      });

      const wireMaterial = new THREE.MeshBasicMaterial({
        color: 0xe8ebef,
        wireframe: true,
        transparent: true,
        opacity: 0.1,
      });

      const geometries: THREE.BufferGeometry[] = [];

      // QuadraLoom four-axis interwoven architectural rings
      const ringConfigs = [
        { radius: 2.08, tube: 0.055, rotX: Math.PI / 5, rotY: Math.PI / 6, mat: brushedPlatinum },
        { radius: 2.08, tube: 0.055, rotX: -Math.PI / 5, rotY: -Math.PI / 6, mat: satinSilver },
        { radius: 1.56, tube: 0.042, rotX: Math.PI / 2.2, rotY: Math.PI / 4, mat: carbonSteel },
        { radius: 1.56, tube: 0.042, rotX: -Math.PI / 2.2, rotY: Math.PI / 4, mat: brushedPlatinum },
      ];

      const ringMeshes: THREE.Mesh[] = [];
      ringConfigs.forEach((cfg) => {
        const geo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 32, 144);
        geometries.push(geo);
        const mesh = new THREE.Mesh(geo, cfg.mat);
        mesh.rotation.set(cfg.rotX, cfg.rotY, 0);
        loomGroup.add(mesh);
        ringMeshes.push(mesh);
      });

      // Central interwoven brushed-platinum sculptural knot
      const knotGeo = new THREE.TorusKnotGeometry(0.95, 0.17, 220, 32, 2, 3);
      geometries.push(knotGeo);
      const knotMesh = new THREE.Mesh(knotGeo, brushedPlatinum);
      loomGroup.add(knotMesh);

      // Architectural octahedral wireframe frame
      const cageGeo = new THREE.OctahedronGeometry(2.48, 1);
      geometries.push(cageGeo);
      const cageMesh = new THREE.Mesh(cageGeo, wireMaterial);
      loomGroup.add(cageMesh);

      const targetPointer = { x: 0, y: 0 };
      const currentPointer = { x: 0, y: 0 };

      const handlePointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        targetPointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 0.55;
        targetPointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 0.4;
      };

      const handleResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 540;
        const h = container.clientHeight || 540;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      window.addEventListener("resize", handleResize);
      if (!prefersReducedMotion) {
        container.addEventListener("pointermove", handlePointerMove);
      }

      const clock = new THREE.Clock();

      const renderFrame = () => {
        if (!renderer) return;
        const elapsed = clock.getElapsedTime();

        if (!prefersReducedMotion) {
          currentPointer.x += (targetPointer.x - currentPointer.x) * 0.05;
          currentPointer.y += (targetPointer.y - currentPointer.y) * 0.05;

          loomGroup.rotation.y = elapsed * 0.16 + currentPointer.x;
          loomGroup.rotation.x = Math.sin(elapsed * 0.24) * 0.14 - currentPointer.y;
          knotMesh.rotation.z = elapsed * 0.11;
          cageMesh.rotation.y = -elapsed * 0.07;
          ringMeshes[0].rotation.z = elapsed * 0.06;
          ringMeshes[1].rotation.z = -elapsed * 0.05;
        } else {
          loomGroup.rotation.set(0.22, 0.55, 0);
        }

        renderer.render(scene, camera);

        if (!prefersReducedMotion) {
          animationId = requestAnimationFrame(renderFrame);
        }
      };

      renderFrame();

      return () => {
        if (animationId !== null) cancelAnimationFrame(animationId);
        window.removeEventListener("resize", handleResize);
        container.removeEventListener("pointermove", handlePointerMove);
        geometries.forEach((g) => g.dispose());
        brushedPlatinum.dispose();
        satinSilver.dispose();
        carbonSteel.dispose();
        wireMaterial.dispose();
        renderer?.dispose();
      };
    } catch {
      queueMicrotask(() => setWebglFailed(true));
      renderer?.dispose();
    }
  }, []);

  if (webglFailed) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <svg
          viewBox="0 0 320 320"
          className="h-72 w-72 text-[#C7CDD4]/55"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="160" cy="160" r="122" stroke="currentColor" strokeWidth="1.2" />
          <ellipse cx="160" cy="160" rx="122" ry="52" transform="rotate(30 160 160)" stroke="currentColor" strokeWidth="1.2" />
          <ellipse cx="160" cy="160" rx="122" ry="52" transform="rotate(-30 160 160)" stroke="currentColor" strokeWidth="1.2" />
          <polygon points="160,54 252,212 68,212" stroke="#E8EBEF" strokeWidth="1.4" />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="h-full w-full min-h-[340px] sm:min-h-[420px] lg:min-h-[520px]"
    />
  );
}
