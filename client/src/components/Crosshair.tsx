interface CrosshairProps {
  outOfRange?: boolean;
}

export default function Crosshair({ outOfRange = false }: CrosshairProps) {
  const color = outOfRange ? '#ff4444' : '#ff00ff';
  
  return (
    <div style={{
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      pointerEvents: 'none',
      zIndex: 100
    }}>
      <div style={{
        position: 'relative',
        width: '40px',
        height: '40px'
      }}>
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '0',
          width: '12px',
          height: '2px',
          backgroundColor: color,
          transform: 'translateY(-50%)',
          boxShadow: `0 0 10px ${color}`,
          transition: 'all 0.2s ease'
        }} />
        <div style={{
          position: 'absolute',
          top: '50%',
          right: '0',
          width: '12px',
          height: '2px',
          backgroundColor: color,
          transform: 'translateY(-50%)',
          boxShadow: `0 0 10px ${color}`,
          transition: 'all 0.2s ease'
        }} />
        <div style={{
          position: 'absolute',
          top: '0',
          left: '50%',
          width: '2px',
          height: '12px',
          backgroundColor: color,
          transform: 'translateX(-50%)',
          boxShadow: `0 0 10px ${color}`,
          transition: 'all 0.2s ease'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '0',
          left: '50%',
          width: '2px',
          height: '12px',
          backgroundColor: color,
          transform: 'translateX(-50%)',
          boxShadow: `0 0 10px ${color}`,
          transition: 'all 0.2s ease'
        }} />
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: '4px',
          height: '4px',
          backgroundColor: color,
          borderRadius: '50%',
          transform: 'translate(-50%, -50%)',
          boxShadow: `0 0 8px ${color}`,
          transition: 'all 0.2s ease'
        }} />
      </div>
    </div>
  );
}
