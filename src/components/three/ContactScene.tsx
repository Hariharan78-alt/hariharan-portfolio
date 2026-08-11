import { useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Particles } from '@/components/three';
import { useIsMobile } from '@/hooks/useMediaQuery';
import { useWebGL } from '@/hooks/useWebGL';
import ErrorBoundary from '@/components/ui/ErrorBoundary';

function MiniShield() {
  const ref = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.z += delta * 0.2;
    }
  });

  return (
    <group ref={ref} position={[0, 0, -2]} scale={0.8}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.8, 0.1, 16, 64]} />
        <meshStandardMaterial color="#d12424" metalness={0.9} roughness={0.25} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.4, 0.06, 16, 64]} />
        <meshStandardMaterial color="#e0e4ea" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.1, 32]} />
        <meshStandardMaterial color="#1c2c4a" metalness={0.8} roughness={0.3} emissive="#152039" emissiveIntensity={0.2} />
      </mesh>
    </group>
  );
}

export default function ContactScene() {
  const isMobile = useIsMobile();
  const webglSupported = useWebGL();

  if (!webglSupported) return null;

  return (
    <ErrorBoundary fallback={null}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[3, 3, 3]} intensity={0.8} color="#e0e4ea" />
        <pointLight position={[-3, -2, 1]} intensity={0.6} color="#d12424" />
        <pointLight position={[3, 2, -1]} intensity={0.4} color="#2563eb" />
        <MiniShield />
        <Particles count={isMobile ? 60 : 150} radius={5} color="#9aa3b5" size={0.02} />
      </Canvas>
    </ErrorBoundary>
  );
}
