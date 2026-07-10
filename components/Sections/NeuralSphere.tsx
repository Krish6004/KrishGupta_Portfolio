"use client";

import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

// Pre-generate uniform coordinates for 1200 points in a sphere shell (pure static generation on load)
const SPHERE_POSITIONS = (() => {
  const count = 1200;
  const pts = new Float32Array(count * 3);
  const radius = 1.6;

  for (let i = 0; i < count; i++) {
    const u = Math.random();
    const v = Math.random();
    const theta = u * 2.0 * Math.PI;
    const phi = Math.acos(2.0 * v - 1.0);
    const r = radius * (0.9 + Math.random() * 0.1); // thin sphere shell

    pts[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    pts[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    pts[i * 3 + 2] = r * Math.cos(phi);
  }
  return pts;
})();

// Pre-generate structured coordinates for 40 neural synaptic line segments
const LINE_POSITIONS = (() => {
  const count = 40; // 40 segments
  const pts: number[] = [];
  const radius = 1.6;

  for (let i = 0; i < count; i++) {
    // Point 1
    const u1 = Math.random();
    const v1 = Math.random();
    const theta1 = u1 * 2 * Math.PI;
    const phi1 = Math.acos(2 * v1 - 1);
    const x1 = radius * Math.sin(phi1) * Math.cos(theta1);
    const y1 = radius * Math.sin(phi1) * Math.sin(theta1);
    const z1 = radius * Math.cos(phi1);

    // Point 2 (close to Point 1 to look like neural synaptic segments)
    const x2 = x1 + (Math.random() - 0.5) * 0.8;
    const y2 = y1 + (Math.random() - 0.5) * 0.8;
    const z2 = z1 + (Math.random() - 0.5) * 0.8;

    pts.push(x1, y1, z1, x2, y2, z2);
  }
  return new Float32Array(pts);
})();

function SpherePoints() {
  const pointsRef = useRef<THREE.Points>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const positions = SPHERE_POSITIONS;

  // Track mouse coordinates for subtle displacement on frame ticks
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;

    // Slow constant rotation
    pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.08;
    pointsRef.current.rotation.x = state.clock.getElapsedTime() * 0.04;

    // Subtle drift towards mouse coordinates
    pointsRef.current.position.x = THREE.MathUtils.lerp(pointsRef.current.position.x, mouse.x * 0.15, 0.05);
    pointsRef.current.position.y = THREE.MathUtils.lerp(pointsRef.current.position.y, mouse.y * 0.15, 0.05);
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#00F5FF"
        size={0.02}
        sizeAttenuation={true}
        transparent={true}
        opacity={0.8}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// Subcomponent drawing faint connection lines between a subset of nodes
function SphereLines() {
  const lineRef = useRef<THREE.LineSegments>(null);

  const linePositions = LINE_POSITIONS;

  useFrame((state) => {
    if (!lineRef.current) return;
    lineRef.current.rotation.y = state.clock.getElapsedTime() * 0.08;
    lineRef.current.rotation.x = state.clock.getElapsedTime() * 0.04;
  });

  return (
    <lineSegments ref={lineRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[linePositions, 3]}
        />
      </bufferGeometry>
      <lineBasicMaterial
        color="#7C3AED" // purple connections
        transparent={true}
        opacity={0.25}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </lineSegments>
  );
}

export default function NeuralSphere() {
  return (
    <div className="relative h-[250px] w-[250px] sm:h-[350px] sm:w-[350px] md:h-[400px] md:w-[400px] lg:h-[480px] lg:w-[480px]">
      {/* Outer ambient blur circle behind canvas */}
      <div className="absolute inset-10 -z-10 rounded-full bg-accent-cyan/10 blur-[80px] animate-pulse" />
      
      <Canvas
        camera={{ position: [0, 0, 4], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <SpherePoints />
        <SphereLines />
        <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.5} />
      </Canvas>
    </div>
  );
}
