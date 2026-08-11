import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { MouseRef } from '@/hooks/useMouseRef';

interface ShieldProps {
  scrollProgress?: number;
  mouseRef?: React.MutableRefObject<MouseRef>;
  scale?: number;
}

const DEG = Math.PI / 180;

// --- Interaction tuning ---
const MAX_ROT_X = 18 * DEG; // cursor up/down → X rotation
const MAX_ROT_Y = 20 * DEG; // cursor left/right → Y rotation
const MAX_ROT_Z = 6 * DEG; // cursor left/right → subtle Z tilt
const PARALLAX_X = 0.7; // horizontal positional drift toward cursor
const PARALLAX_Y = 0.5; // vertical positional drift toward cursor
const DEPTH_FORWARD = 0.9; // how far the shield pushes forward at cursor center
const SCALE_BOOST = 0.1; // scale increase at cursor center
const DAMP_LAMBDA = 7; // higher = snappier, lower = more cinematic
const IDLE_SPIN = 0.12; // rad/s idle Z rotation

function Ring({
  radius,
  thickness,
  color,
  y = 0,
}: {
  radius: number;
  thickness: number;
  color: string;
  y?: number;
}) {
  return (
    <mesh position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[radius, thickness, 16, 96]} />
      <meshStandardMaterial
        color={color}
        metalness={0.9}
        roughness={0.25}
        emissive={color}
        emissiveIntensity={0.05}
      />
    </mesh>
  );
}

function StarGeometry({ radius }: { radius: number }) {
  const shape = useMemo(() => {
    const s = new THREE.Shape();
    const spikes = 5;
    const outer = radius;
    const inner = radius * 0.42;
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? outer : inner;
      const angle = (i / (spikes * 2)) * Math.PI * 2 - Math.PI / 2;
      const x = Math.cos(angle) * r;
      const y = Math.sin(angle) * r;
      if (i === 0) s.moveTo(x, y);
      else s.lineTo(x, y);
    }
    s.closePath();
    return s;
  }, [radius]);

  return (
    <mesh position={[0, 0, 0.06]} rotation={[-Math.PI / 2, 0, 0]}>
      <extrudeGeometry
        args={[shape, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2 }]}
      />
      <meshStandardMaterial
        color="#c2c8d4"
        metalness={0.95}
        roughness={0.15}
        emissive="#3d527e"
        emissiveIntensity={0.08}
      />
    </mesh>
  );
}

export default function Shield({ scrollProgress = 0, mouseRef, scale = 1 }: ShieldProps) {
  const group = useRef<THREE.Group>(null);
  const innerGroup = useRef<THREE.Group>(null);

  // Persistent tilt Z target (separate from idle spin accumulation)
  const tiltZ = useRef(0);
  const idleSpin = useRef(0);

  useFrame((_, delta) => {
    if (!group.current) return;

    const sp = Math.min(scrollProgress, 1);
    // Clamp delta so a tab-switch doesn't cause a huge jump
    const dt = Math.min(delta, 0.05);
    const damp = THREE.MathUtils.damp;

    // Read cursor — when inactive, targets ease back to 0 (default pose)
    const mouse = mouseRef?.current;
    const mx = mouse?.active ? mouse.x : 0;
    const my = mouse?.active ? mouse.y : 0;

    // --- Rotation targets ---
    // Cursor up (my<0) → tilt shield up; cursor left (mx<0) → rotate left
    const targetRotX = -my * MAX_ROT_X;
    const targetRotY = mx * MAX_ROT_Y;
    const targetTiltZ = mx * MAX_ROT_Z;

    group.current.rotation.x = damp(group.current.rotation.x, targetRotX, DAMP_LAMBDA, dt);
    group.current.rotation.y = damp(group.current.rotation.y, targetRotY, DAMP_LAMBDA, dt);

    // Z axis: idle spin accumulates continuously, tilt is a smoothed offset
    tiltZ.current = damp(tiltZ.current, targetTiltZ, DAMP_LAMBDA, dt);
    idleSpin.current += IDLE_SPIN * dt;
    group.current.rotation.z = idleSpin.current + tiltZ.current;

    // --- Positional parallax — drift toward cursor ---
    const targetPosX = mx * PARALLAX_X;
    const targetPosY = -my * PARALLAX_Y - sp * 2;
    group.current.position.x = damp(group.current.position.x, targetPosX, DAMP_LAMBDA, dt);
    group.current.position.y = damp(group.current.position.y, targetPosY, DAMP_LAMBDA, dt);

    // --- Depth effect — cursor near center pushes shield forward + scales up ---
    const cursorDist = Math.sqrt(mx * mx + my * my); // 0 center → ~1.41 corner
    const proximity = Math.max(0, 1 - cursorDist); // 1 at center, 0 at edges
    const targetPosZ = sp * 8 + proximity * DEPTH_FORWARD;
    const targetScale = scale * (1 - sp * 0.3) * (1 + proximity * SCALE_BOOST);

    group.current.position.z = damp(group.current.position.z, targetPosZ, DAMP_LAMBDA, dt);
    const newScale = damp(group.current.scale.x, targetScale, DAMP_LAMBDA, dt);
    group.current.scale.setScalar(newScale);

    // Inner group counter-rotates for visual depth
    if (innerGroup.current) {
      innerGroup.current.rotation.z -= delta * 0.3;
    }
  });

  return (
    <group ref={group}>
      <group ref={innerGroup}>
        {/* Outer red ring */}
        <Ring radius={2.0} thickness={0.12} color="#d12424" />
        {/* White ring */}
        <Ring radius={1.7} thickness={0.08} color="#e0e4ea" />
        {/* Blue ring */}
        <Ring radius={1.4} thickness={0.08} color="#2563eb" />
        {/* Inner white ring */}
        <Ring radius={1.1} thickness={0.05} color="#e0e4ea" />

        {/* Central disc */}
        <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <circleGeometry args={[1.0, 64]} />
          <meshStandardMaterial
            color="#1c2c4a"
            metalness={0.8}
            roughness={0.3}
            emissive="#152039"
            emissiveIntensity={0.15}
          />
        </mesh>

        {/* Central star */}
        <StarGeometry radius={0.65} />

        {/* Thin outer glow ring */}
        <mesh position={[0, 0, -0.05]} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.15, 2.2, 96]} />
          <meshBasicMaterial color="#d12424" transparent opacity={0.3} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
}
