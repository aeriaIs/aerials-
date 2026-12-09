"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeHeroScene() {
  const mountRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
    camera.position.z = 6.2;
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);
    const group = new THREE.Group();
    const geometry = new THREE.IcosahedronGeometry(1.55, 2);
    const material = new THREE.MeshBasicMaterial({ color: 0x7c8cff, wireframe: true, transparent: true, opacity: 0.72 });
    const mesh = new THREE.Mesh(geometry, material);
    group.add(mesh);
    const inner = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.12, 1),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.16 }),
    );
    group.add(inner);
    scene.add(group);
    const pointGeometry = new THREE.BufferGeometry().setFromPoints(
      Array.from({ length: 90 }, (_, index) => {
        const angle = index * 2.39996;
        const radius = 2.1 + (index % 7) * 0.075;
        return new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle * 1.17) * radius * 0.65, Math.sin(angle) * radius);
      }),
    );
    const points = new THREE.Points(
      pointGeometry,
      new THREE.PointsMaterial({ color: 0x8da0ff, size: 0.018, transparent: true, opacity: 0.7 }),
    );
    scene.add(points);
    const resize = () => {
      const width = mount.clientWidth || 1;
      const height = mount.clientHeight || 1;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);
    let visible = true;
    let frame = 0;
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.05 },
    );
    visibilityObserver.observe(mount);
    const animate = (time: number) => {
      if (visible) {
        const elapsed = time * 0.00035;
        if (!reducedMotion) {
          group.rotation.y = elapsed;
          group.rotation.x = Math.sin(elapsed * 1.3) * 0.12;
          points.rotation.y = -elapsed * 0.45;
        }
        renderer.render(scene, camera);
      }
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      geometry.dispose();
      material.dispose();
      inner.geometry.dispose();
      (inner.material as THREE.Material).dispose();
      pointGeometry.dispose();
      (points.material as THREE.Material).dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);
  return <div ref={mountRef} className="hero-visual" aria-label="Abstract wireframe visual" role="img" />;
}
