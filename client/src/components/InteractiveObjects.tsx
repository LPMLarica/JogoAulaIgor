import { useMemo } from "react";
import * as THREE from "three";

function InteractiveObject({ 
  position, 
  color, 
  name, 
  shape = "box" 
}: { 
  position: [number, number, number]; 
  color: string; 
  name: string;
  shape?: "box" | "sphere" | "cylinder" | "cone";
}) {
  const geometry = useMemo(() => {
    switch (shape) {
      case "sphere":
        return <sphereGeometry args={[0.8, 32, 32]} />;
      case "cylinder":
        return <cylinderGeometry args={[0.6, 0.6, 1.5, 32]} />;
      case "cone":
        return <coneGeometry args={[0.8, 1.5, 32]} />;
      default:
        return <boxGeometry args={[1.2, 1.2, 1.2]} />;
    }
  }, [shape]);

  return (
    <mesh
      position={position}
      castShadow
      receiveShadow
      userData={{ interactable: true, name }}
    >
      {geometry}
      <meshStandardMaterial 
        color={color}
        metalness={0.3}
        roughness={0.7}
      />
    </mesh>
  );
}

export default function InteractiveObjects() {
  const objects = useMemo(() => [
    { position: [3, 0.6, 2], color: "#ff6b6b", name: "Caixão Vermelho", shape: "box" },
    { position: [-3, 0.75, -2], color: "#4ecdc4", name: "Poção Mágica", shape: "cylinder" },
    { position: [4, 0.75, -3], color: "#ffe66d", name: "Cristal Dourado", shape: "sphere" },
    { position: [-4, 0.6, 3], color: "#a8dadc", name: "Pedra Lunar", shape: "box" },
    { position: [0, 0.6, -5], color: "#f1a7f1", name: "Grimório Antigo", shape: "box" },
    { position: [-2, 0.4, 0], color: "#95e1d3", name: "Gema Esmeralda", shape: "sphere" },
    { position: [2, 0.75, -1], color: "#f38181", name: "Vela Carmesim", shape: "cylinder" },
    { position: [5, 0.6, 1], color: "#aa96da", name: "Baú Misterioso", shape: "box" },
  ] as const, []);

  return (
    <group>
      {objects.map((obj, index) => (
        <InteractiveObject
          key={index}
          position={obj.position as [number, number, number]}
          color={obj.color}
          name={obj.name}
          shape={obj.shape as "box" | "sphere" | "cylinder" | "cone"}
        />
      ))}
    </group>
  );
}
