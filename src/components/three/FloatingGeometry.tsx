import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useIsMobile } from '@/hooks/useMediaQuery';
import { useWebGL } from '@/hooks/useWebGL';
import ErrorBoundary from '@/components/ui/ErrorBoundary';

function Octahedron() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * 0.3;
      ref.current.rotation.y += delta * 0.4;
      ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.15;
    }
  });

  return (
    <mesh ref={ref}>
      <octahedronGeometry args={[1.2, 0]} />
      <meshStandardMaterial
        color="#283c63"
        metalness={0.9}
        roughness={0.2}
        emissive="#152039"
        emissiveIntensity={0.2}
      />
    </mesh>
  );
}

function Wireframe() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta * 0.2;
      ref.current.rotation.z += delta * 0.15;
    }
  });

  return (
    <mesh ref={ref} scale={1.35}>
      <octahedronGeometry args={[1.2, 0]} />
      <meshBasicMaterial color="#d12424" wireframe transparent opacity={0.3} />
    </mesh>
  );
}

function FallbackGeometry() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-32 h-32 border border-accent-red/30 rotate-45 animate-pulse-slow" />
    </div>
  );
}

export default function FloatingGeometry() {
  const isMobile = useIsMobile();
  const webglSupported = useWebGL();

  if (!webglSupported) return <FallbackGeometry />;

  return (
    <ErrorBoundary fallback={<FallbackGeometry />}>
      <Canvas
        camera={{ position: [0, 0, 4], fov: 50 }}
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[3, 3, 3]} intensity={1} color="#e0e4ea" />
        <pointLight position={[-3, -2, 1]} intensity={0.6} color="#d12424" />
        <pointLight position={[3, 2, -1]} intensity={0.4} color="#2563eb" />
        <Octahedron />
        <Wireframe />
      </Canvas>
    </ErrorBoundary>
  );
}
