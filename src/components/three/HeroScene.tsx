import { useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Shield, Particles } from '@/components/three';
import ShieldFallback from '@/components/three/ShieldFallback';
import ErrorBoundary from '@/components/ui/ErrorBoundary';
import { useScrollY } from '@/hooks';
import { useIsMobile } from '@/hooks/useMediaQuery';
import { useWebGL } from '@/hooks/useWebGL';
import { useMouseRef } from '@/hooks/useMouseRef';

interface HeroSceneProps {
  className?: string;
}

export default function HeroScene({ className }: HeroSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollY = useScrollY();
  const isMobile = useIsMobile();
  const webglSupported = useWebGL();
  const mouseRef = useMouseRef(containerRef);

  if (!webglSupported) {
    return (
      <div className={className}>
        <ShieldFallback />
      </div>
    );
  }

  const scrollProgress = scrollY / (typeof window !== 'undefined' ? window.innerHeight : 1);

  return (
    <div ref={containerRef} className={className}>
      <ErrorBoundary fallback={<ShieldFallback />}>
        <Canvas
          camera={{ position: [0, 0, 6], fov: 50 }}
          dpr={isMobile ? [1, 1.5] : [1, 2]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.3} />
          <directionalLight position={[5, 5, 5]} intensity={1.2} color="#e0e4ea" />
          <pointLight position={[-5, -3, 2]} intensity={0.8} color="#d12424" />
          <pointLight position={[5, 3, -2]} intensity={0.6} color="#2563eb" />
          <spotLight position={[0, 0, 8]} intensity={0.5} angle={0.5} penumbra={1} color="#ffffff" />

          <Shield
            scrollProgress={scrollProgress}
            mouseRef={isMobile ? undefined : mouseRef}
            scale={isMobile ? 0.75 : 1}
          />
          <Particles count={isMobile ? 80 : 200} radius={7} color="#9aa3b5" size={0.025} />
        </Canvas>
      </ErrorBoundary>
    </div>
  );
}
