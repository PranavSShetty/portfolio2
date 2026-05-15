import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Text } from '@react-three/drei';
import { projects } from '../../../data/portfolioData';

function ProjectPanel({ project, position, rotation }) {
  return (
    <group position={position} rotation={rotation}>
      <Html transform distanceFactor={12} position={[0, 0, 0]} style={{ width: '400px' }}>
        <div style={{
          background: 'rgba(5, 5, 5, 0.8)',
          border: '1px solid rgba(0, 255, 65, 0.3)',
          padding: '30px',
          borderRadius: '8px',
          backdropFilter: 'blur(10px)',
          color: 'white',
          fontFamily: 'var(--font-mono)'
        }}>
          <h3 style={{ margin: '0 0 10px 0', color: 'var(--green)', fontSize: '1.2rem' }}>{project.title}</h3>
          <p style={{ fontSize: '0.8rem', color: '#aaa', lineHeight: '1.6' }}>{project.description}</p>
          <div style={{ display: 'flex', gap: '10px', marginTop: '15px', flexWrap: 'wrap' }}>
            {project.tech.map(t => (
              <span key={t} style={{ fontSize: '0.6rem', padding: '4px 8px', border: '1px solid rgba(255,255,255,0.2)' }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </Html>
    </group>
  );
}

export default function Projects3D() {
  const groupRef = useRef();

  useFrame((state) => {
    // Very slow rotation to give a dynamic feel
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      <Text
        position={[0, 4, 0]}
        fontSize={2}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfMZhrib2Bg-4.ttf"
      >
        MISSIONS
      </Text>

      {/* Scatter projects around the center */}
      {projects.map((proj, i) => {
        const x = (i % 2 === 0 ? -4 : 4);
        const y = 2 - (i * 2);
        const z = - (i * 2);
        const rotY = i % 2 === 0 ? 0.2 : -0.2;
        
        return (
          <ProjectPanel 
            key={proj.id} 
            project={proj} 
            position={[x, y, z]} 
            rotation={[0, rotY, 0]} 
          />
        );
      })}
    </group>
  );
}
