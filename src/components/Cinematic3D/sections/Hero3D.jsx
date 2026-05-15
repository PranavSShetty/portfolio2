import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float, Html } from '@react-three/drei';
import { personal } from '../../../data/portfolioData';

export default function Hero3D() {
  const groupRef = useRef();

  useFrame((state) => {
    // Subtle breathing or rotation effect
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        <Text
          position={[0, 1, 0]}
          fontSize={1.5}
          color="#ffffff"
          font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfMZhrib2Bg-4.ttf"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.05}
          outlineColor="#00ff41"
        >
          {personal.name.toUpperCase()}
        </Text>
        
        <Text
          position={[0, -0.2, 0]}
          fontSize={0.4}
          color="#9d4edd"
          font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfMZhrib2Bg-4.ttf"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.1}
        >
          {personal.title.toUpperCase()}
        </Text>
      </Float>

      {/* HTML overlay for buttons so they are clickable easily */}
      <Html position={[0, -1.5, 0]} transform center distanceFactor={10}>
        <div style={{ display: 'flex', gap: '20px' }}>
           <button className="btn-terminal" onClick={() => window.open(personal.github)}>
             <span>GitHub Access</span>
           </button>
           <button className="btn-terminal btn-outline" onClick={() => window.open(personal.linkedin)}>
             <span>LinkedIn</span>
           </button>
        </div>
      </Html>
    </group>
  );
}
