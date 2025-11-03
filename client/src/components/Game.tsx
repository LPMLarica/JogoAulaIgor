import { useRef, useEffect, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import VampireCharacter from "./VampireCharacter";
import InteractiveObjects from "./InteractiveObjects";
import Lights from "./Lights";
import Ground from "./Ground";

interface GameProps {
  raycastMode: 'click' | 'continuous';
  maxDistance: number;
  onOutOfRange: (outOfRange: boolean) => void;
}

export default function Game({ raycastMode, maxDistance, onOutOfRange }: GameProps) {
  const { camera, raycaster, scene } = useThree();
  const mouseRef = useRef(new THREE.Vector2());
  const [hitSound, setHitSound] = useState<HTMLAudioElement | null>(null);
  const lastHitRef = useRef<string | null>(null);

  useEffect(() => {
    const audio = new Audio('/sounds/hit.mp3');
    audio.volume = 0.4;
    setHitSound(audio);
  }, []);

  const performRaycast = (mouseX: number, mouseY: number) => {
    mouseRef.current.x = mouseX;
    mouseRef.current.y = mouseY;

    raycaster.setFromCamera(mouseRef.current, camera);

    const allObjects: THREE.Object3D[] = [];
    scene.traverse((obj) => {
      if (obj.userData.interactable === true) {
        allObjects.push(obj);
      }
    });

    const intersects = raycaster.intersectObjects(allObjects, true);

    if (intersects.length > 0 && intersects[0].distance <= maxDistance) {
      let hitObject = intersects[0].object;
      
      while (hitObject.parent && !hitObject.userData.name) {
        hitObject = hitObject.parent as THREE.Object3D;
      }

      const objectName = hitObject.userData.name || hitObject.name || "Objeto desconhecido";
      
      onOutOfRange(false);
      
      if (lastHitRef.current !== objectName) {
        lastHitRef.current = objectName;
        
        console.log("═══════════════════════════════════════");
        console.log("🎯 RAYCAST HIT DETECTED!");
        console.log("═══════════════════════════════════════");
        console.log(`📦 Nome do objeto: ${objectName}`);
        console.log(`📍 Posição: x=${intersects[0].point.x.toFixed(2)}, y=${intersects[0].point.y.toFixed(2)}, z=${intersects[0].point.z.toFixed(2)}`);
        console.log(`📏 Distância: ${intersects[0].distance.toFixed(2)} unidades`);
        console.log("═══════════════════════════════════════\n");

        if (hitSound) {
          hitSound.currentTime = 0;
          hitSound.play().catch(err => console.log("Audio play prevented:", err));
        }

        hitObject.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            const originalMaterial = child.material as THREE.MeshStandardMaterial;
            const originalColor = originalMaterial.color.clone();
            const originalEmissive = originalMaterial.emissive.clone();
            
            originalMaterial.color.setHex(0xffff00);
            originalMaterial.emissive.setHex(0xffff00);
            originalMaterial.emissiveIntensity = 0.5;
            
            setTimeout(() => {
              originalMaterial.color.copy(originalColor);
              originalMaterial.emissive.copy(originalEmissive);
              originalMaterial.emissiveIntensity = 0;
            }, 300);
          }
        });
      }
      return true;
    } else {
      if (intersects.length > 0 && intersects[0].distance > maxDistance) {
        if (lastHitRef.current !== 'too_far') {
          lastHitRef.current = 'too_far';
          console.log(`⚠️ Objeto muito longe! Distância: ${intersects[0].distance.toFixed(2)}m (máximo: ${maxDistance}m)`);
        }
        onOutOfRange(true);
      } else {
        lastHitRef.current = null;
        onOutOfRange(false);
      }
      return false;
    }
  };

  const handleClick = (event: MouseEvent) => {
    if (raycastMode !== 'click') return;
    
    const canvas = event.target as HTMLCanvasElement;
    const rect = canvas.getBoundingClientRect();
    
    const mouseX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const mouseY = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    performRaycast(mouseX, mouseY);
  };

  const handleMouseMove = (event: MouseEvent) => {
    if (raycastMode !== 'continuous') return;

    const canvas = event.target as HTMLCanvasElement;
    const rect = canvas.getBoundingClientRect();
    
    mouseRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    mouseRef.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  };

  useEffect(() => {
    const canvas = document.querySelector("canvas");
    if (!canvas) return;

    canvas.addEventListener('click', handleClick);
    canvas.addEventListener('mousemove', handleMouseMove);

    return () => {
      canvas.removeEventListener('click', handleClick);
      canvas.removeEventListener('mousemove', handleMouseMove);
    };
  }, [raycastMode, maxDistance]);

  useFrame(() => {
    if (raycastMode === 'continuous') {
      performRaycast(mouseRef.current.x, mouseRef.current.y);
    }
  });

  return (
    <>
      <Lights />
      <Ground />
      <VampireCharacter />
      <InteractiveObjects />
      
      <OrbitControls
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        minDistance={5}
        maxDistance={30}
        maxPolarAngle={Math.PI / 2}
      />
    </>
  );
}
