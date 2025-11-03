import { Canvas } from "@react-three/fiber";
import { Suspense, useState } from "react";
import "@fontsource/inter";
import Game from "./components/Game";
import Crosshair from "./components/Crosshair";
import GameUI from "./components/GameUI";

function App() {
  const [raycastMode, setRaycastMode] = useState<'click' | 'continuous'>('click');
  const [outOfRange, setOutOfRange] = useState(false);
  const maxDistance = 20;

  const toggleMode = () => {
    setRaycastMode(prev => prev === 'click' ? 'continuous' : 'click');
  };

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      <Canvas
        shadows
        camera={{
          position: [0, 5, 10],
          fov: 60,
          near: 0.1,
          far: 1000
        }}
        gl={{
          antialias: true,
          powerPreference: "default"
        }}
      >
        <color attach="background" args={["#1a0033"]} />
        
        <Suspense fallback={null}>
          <Game 
            raycastMode={raycastMode} 
            maxDistance={maxDistance}
            onOutOfRange={setOutOfRange}
          />
        </Suspense>
      </Canvas>

      <Crosshair outOfRange={outOfRange} />
      <GameUI 
        raycastMode={raycastMode} 
        onModeToggle={toggleMode}
        maxDistance={maxDistance}
        outOfRange={outOfRange}
      />
    </div>
  );
}

export default App;
