import { useState } from "react";

interface GameUIProps {
  raycastMode: 'click' | 'continuous';
  onModeToggle: () => void;
  maxDistance: number;
  outOfRange?: boolean;
}

export default function GameUI({ raycastMode, onModeToggle, maxDistance, outOfRange = false }: GameUIProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <>
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        color: 'white',
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: '15px',
        borderRadius: '8px',
        fontFamily: 'monospace',
        fontSize: '14px',
        zIndex: 1000,
        border: '2px solid #ff00ff',
        boxShadow: '0 0 20px rgba(255, 0, 255, 0.3)'
      }}>
        <div style={{ marginBottom: '8px', fontWeight: 'bold', fontSize: '16px' }}>
          🧛‍♀️ Vampire Raycast Game
        </div>
        <div style={{ fontSize: '12px', opacity: 0.9, marginBottom: '10px' }}>
          {raycastMode === 'click' ? 'Clique nos objetos para detectá-los' : 'Passe o mouse nos objetos'}
        </div>
        
        <button
          onClick={onModeToggle}
          style={{
            backgroundColor: raycastMode === 'continuous' ? '#ff00ff' : '#444',
            color: 'white',
            border: '2px solid #ff00ff',
            borderRadius: '6px',
            padding: '8px 12px',
            cursor: 'pointer',
            fontFamily: 'monospace',
            fontSize: '12px',
            width: '100%',
            marginBottom: '8px',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#ff00ff';
            e.currentTarget.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = raycastMode === 'continuous' ? '#ff00ff' : '#444';
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          Modo: {raycastMode === 'click' ? '🖱️ Clique' : '👆 Contínuo'}
        </button>

        <div style={{ 
          fontSize: '11px', 
          opacity: 0.7, 
          marginTop: '8px',
          padding: '6px',
          backgroundColor: outOfRange ? 'rgba(255, 68, 68, 0.2)' : 'rgba(255, 0, 255, 0.1)',
          borderRadius: '4px',
          transition: 'background-color 0.3s ease',
          border: outOfRange ? '1px solid #ff4444' : 'none'
        }}>
          📏 Distância máxima: {maxDistance}m
          {outOfRange && <div style={{ color: '#ff4444', marginTop: '4px' }}>⚠️ Alvo fora de alcance!</div>}
        </div>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          style={{
            backgroundColor: 'transparent',
            color: '#ff00ff',
            border: 'none',
            cursor: 'pointer',
            fontFamily: 'monospace',
            fontSize: '11px',
            marginTop: '8px',
            padding: '4px',
            textDecoration: 'underline'
          }}
        >
          {isExpanded ? '▼ Menos' : '▶ Controles'}
        </button>

        {isExpanded && (
          <div style={{
            marginTop: '8px',
            fontSize: '11px',
            opacity: 0.8,
            borderTop: '1px solid #ff00ff',
            paddingTop: '8px'
          }}>
            <div>🖱️ Arraste: Rotacionar câmera</div>
            <div>🔍 Scroll: Zoom</div>
            <div>⌨️ F12: Abrir Console</div>
          </div>
        )}
      </div>
    </>
  );
}
