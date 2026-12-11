import React, { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere } from '@react-three/drei';
import * as THREE from 'three';

// 3D Animated Floating Mesh inside Fiber
const AnimatedShape: React.FC<{ mouse: { x: number; y: number } }> = ({ mouse }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireframeRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.3;
      // Mouse parallax lerp
      meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, mouse.x * 0.8, 0.05);
      meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, mouse.y * 0.8, 0.05);
    }
    if (wireframeRef.current) {
      wireframeRef.current.rotation.x -= delta * 0.15;
      wireframeRef.current.rotation.y -= delta * 0.25;
    }
  });

  return (
    <Float speed={2.5} rotationIntensity={1.2} floatIntensity={1.5}>
      <group>
        {/* Core Distorted Glowing Sphere */}
        <Sphere ref={meshRef} args={[1.4, 64, 64]} scale={1.2}>
          <MeshDistortMaterial
            color="#059669"
            emissive="#047857"
            emissiveIntensity={0.45}
            roughness={0.25}
            metalness={0.6}
            distort={0.42}
            speed={2}
          />
        </Sphere>

        {/* Outer Emerald Wireframe Cage */}
        <mesh ref={wireframeRef} scale={1.65}>
          <icosahedronGeometry args={[1.2, 2]} />
          <meshStandardMaterial
            color="#10B981"
            wireframe
            transparent
            opacity={0.42}
            emissive="#059669"
            emissiveIntensity={0.35}
          />
        </mesh>
      </group>
    </Float>
  );
};

// Resilient Fallback Component for Low-End Mobile or WebGL-Disabled Browsers
const FallbackHeroVisual: React.FC = () => (
  <div className="relative w-full h-full flex items-center justify-center">
    <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-tr from-emerald-600/35 via-teal-500/25 to-green-500/35 blur-2xl animate-pulse-glow" />
    <div className="absolute w-48 h-48 md:w-60 md:h-60 rounded-full border border-emerald-600/40 dark:border-emerald-400/40 animate-spin-slow" />
    <div className="absolute w-40 h-40 md:w-52 md:h-52 rounded-full border border-teal-600/40 dark:border-teal-400/40 border-dashed animate-spin-slow" style={{ animationDirection: 'reverse' }} />
  </div>
);

// Error boundary to protect the page
class CanvasErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error: any) {
    console.warn('ThreeJS Canvas notice (using fallback visual):', error);
  }
  render() {
    if (this.state.hasError) {
      return <FallbackHeroVisual />;
    }
    return this.props.children;
  }
}

export const Hero3D: React.FC = () => {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMouse({ x, y });
    };

    if (!isMobile) {
      window.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isMobile]);

  if (isMobile) {
    return <FallbackHeroVisual />;
  }

  return (
    <div className="w-full h-full min-h-[380px] md:min-h-[480px] relative pointer-events-none">
      <CanvasErrorBoundary>
        <Suspense fallback={<FallbackHeroVisual />}>
          <Canvas
            camera={{ position: [0, 0, 4.5], fov: 45 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            dpr={[1, 1.5]}
          >
            <ambientLight intensity={0.85} />
            <directionalLight position={[10, 10, 5]} intensity={1.8} color="#FFFFFF" />
            <pointLight position={[-10, -10, -5]} intensity={1.5} color="#10B981" />
            <pointLight position={[0, 5, 0]} intensity={2} color="#047857" />
            
            <AnimatedShape mouse={mouse} />
          </Canvas>
        </Suspense>
      </CanvasErrorBoundary>
    </div>
  );
};
