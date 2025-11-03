import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function VampireCharacter() {
  const groupRef = useRef<THREE.Group>(null);
  const timeRef = useRef(0);

  useFrame((state, delta) => {
    timeRef.current += delta;
    
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(timeRef.current * 2) * 0.1;
      groupRef.current.rotation.y = Math.sin(timeRef.current * 0.5) * 0.2;
    }
  });

  return (
    <group ref={groupRef} position={[0, 1.5, 0]}>
      <mesh castShadow position={[0, 0.5, 0]}>
        <boxGeometry args={[0.8, 1.6, 0.6]} />
        <meshStandardMaterial color="#2d0a3d" />
      </mesh>
      
      <mesh castShadow position={[0, 1.5, 0]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#e8d4c8" />
      </mesh>

      <mesh castShadow position={[-0.15, 1.6, 0.3]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={0.5} />
      </mesh>
      <mesh castShadow position={[0.15, 1.6, 0.3]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={0.5} />
      </mesh>

      <mesh castShadow position={[-0.5, 0.8, 0]}>
        <boxGeometry args={[0.2, 0.8, 0.2]} />
        <meshStandardMaterial color="#2d0a3d" />
      </mesh>
      <mesh castShadow position={[0.5, 0.8, 0]}>
        <boxGeometry args={[0.2, 0.8, 0.2]} />
        <meshStandardMaterial color="#2d0a3d" />
      </mesh>

      <mesh castShadow position={[-0.25, -0.3, 0]}>
        <boxGeometry args={[0.25, 0.9, 0.25]} />
        <meshStandardMaterial color="#1a0526" />
      </mesh>
      <mesh castShadow position={[0.25, -0.3, 0]}>
        <boxGeometry args={[0.25, 0.9, 0.25]} />
        <meshStandardMaterial color="#1a0526" />
      </mesh>

      <mesh castShadow position={[0, 0.3, -0.35]} rotation={[0.3, 0, 0]}>
        <boxGeometry args={[1.2, 1.8, 0.1]} />
        <meshStandardMaterial color="#8B0000" side={THREE.DoubleSide} />
      </mesh>

      <mesh castShadow position={[-0.3, 2, 0]}>
        <coneGeometry args={[0.1, 0.3, 8]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh castShadow position={[0.3, 2, 0]}>
        <coneGeometry args={[0.1, 0.3, 8]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      <pointLight position={[0, 1.5, 0.5]} intensity={0.5} color="#ff00ff" distance={3} />
    </group>
  );
}
