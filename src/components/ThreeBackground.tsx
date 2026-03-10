import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function ParticleField() {
  const ref = useRef<THREE.Points>(null!);
  
  const particles = useMemo(() => {
    const count = 2000;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return positions;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    ref.current.rotation.x = time * 0.05;
    ref.current.rotation.y = time * 0.03;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={particles} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#D97706"
          size={0.015}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.4}
        />
      </Points>
    </group>
  );
}

function AmbientGlow() {
  return (
    <>
      <pointLight position={[5, 5, 5]} intensity={1} color="#D97706" />
      <pointLight position={[-5, -5, -5]} intensity={0.5} color="#F59E0B" />
      <ambientLight intensity={0.1} />
    </>
  );
}

export default function ThreeBackground() {
  return (
    <div className="w-full h-full opacity-60">
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <AmbientGlow />
        <ParticleField />
      </Canvas>
    </div>
  );
}
