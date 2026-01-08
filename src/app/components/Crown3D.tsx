import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';

export function Crown3D() {
  const groupRef = useRef<THREE.Group>(null);

  // Slow continuous rotation
  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Torus Knot */}
      <mesh>
        <torusKnotGeometry args={[1, 0.3, 128, 16]} />
        <MeshTransmissionMaterial
          color="#93B1B5"
          thickness={0.5}
          roughness={0.1}
          transmission={0.9}
          ior={1.5}
          chromaticAberration={0.06}
          backside
        />
      </mesh>

      {/* Surrounding Icosahedrons */}
      {[...Array(6)].map((_, i) => {
        const angle = (i / 6) * Math.PI * 2;
        const radius = 2.2;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;

        return (
          <mesh key={i} position={[x, 0, z]}>
            <icosahedronGeometry args={[0.3, 0]} />
            <MeshTransmissionMaterial
              color="#4F7C82"
              thickness={0.3}
              roughness={0.15}
              transmission={0.95}
              ior={1.4}
              chromaticAberration={0.03}
              backside
            />
          </mesh>
        );
      })}
    </group>
  );
}