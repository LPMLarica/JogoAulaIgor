import { useTexture } from "@react-three/drei";

export default function Ground() {
  const texture = useTexture("/textures/grass.png");
  
  texture.wrapS = texture.wrapT = 1000;
  texture.repeat.set(10, 10);

  return (
    <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
      <planeGeometry args={[50, 50]} />
      <meshStandardMaterial map={texture} />
    </mesh>
  );
}
