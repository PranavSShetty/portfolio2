import { Suspense, useRef, useMemo, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { 
  Text, 
  Float, 
  MeshDistortMaterial, 
  MeshWobbleMaterial,
  Environment,
  PresentationControls
} from '@react-three/drei';
import * as THREE from 'three';
import { skills } from '../../../data/portfolioData';
import './Skills3D.css';

const allSkills = [
  ...skills.languages,
  ...skills.frameworks,
  ...skills.aiml,
  ...skills.tools,
].slice(0, 24);

function SkillChip({ name, position, color }) {
  const [hovered, setHover] = useState(false);
  const mesh = useRef();

  useFrame((state) => {
    if (mesh.current) {
      // Gentle oscillation
      mesh.current.position.y += Math.sin(state.clock.elapsedTime + position[0]) * 0.002;
    }
  });

  return (
    <group position={position}>
      <mesh 
        ref={mesh}
        onPointerOver={() => setHover(true)}
        onPointerOut={() => setHover(false)}
        scale={hovered ? 1.2 : 1}
      >
        <boxGeometry args={[2.5, 1, 0.1]} />
        <meshPhysicalMaterial 
          color={hovered ? color : "#ffffff"} 
          roughness={0.1} 
          transmission={0.8} 
          thickness={0.5} 
          transparent
          opacity={0.6}
          emissive={hovered ? color : "#000"}
          emissiveIntensity={hovered ? 2 : 0}
        />
        <Text
          position={[0, 0, 0.1]}
          fontSize={0.25}
          color={hovered ? "#fff" : color}
          font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfMZhrib2Bg-4.ttf"
          anchorX="center"
          anchorY="middle"
        >
          {name}
        </Text>
      </mesh>
    </group>
  );
}

function SkillsCloud() {
  const { viewport } = useThree();
  
  const chips = useMemo(() => {
    return allSkills.map((name, i) => {
      // Arrange in a 3D spherical/cloud formation
      const phi = Math.acos(-1 + (2 * i) / allSkills.length);
      const theta = Math.sqrt(allSkills.length * Math.PI) * phi;
      
      const radius = 8;
      return {
        name,
        color: i % 2 === 0 ? '#00ff41' : '#9d4edd',
        position: [
          radius * Math.sin(phi) * Math.cos(theta),
          radius * Math.sin(phi) * Math.sin(theta),
          radius * Math.cos(phi)
        ]
      };
    });
  }, []);

  return (
    <group>
      {chips.map((chip, i) => (
        <SkillChip key={i} {...chip} />
      ))}
    </group>
  );
}

export default function Skills3D() {
  return (
    <section className="skills-3d-scene" id="skills-section">
      <div className="skills-overlay">
        <h2 className="skills-title mono">ARSENAL</h2>
        <p className="skills-sub mono">[ SELECT NEURAL MODULE ]</p>
      </div>
      
      <div className="skills-canvas-container">
        <Canvas camera={{ position: [0, 0, 15], fov: 40 }}>
          <color attach="background" args={['#050505']} />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#00ff41" />
          
          <Suspense fallback={null}>
            {/* PresentationControls gives smooth mouse-rotation to the whole cloud */}
            <PresentationControls
              global
              config={{ mass: 2, tension: 500 }}
              snap={{ mass: 4, tension: 1500 }}
              rotation={[0, 0, 0]}
              polar={[-Math.PI / 6, Math.PI / 6]}
              azimuth={[-Math.PI / 6, Math.PI / 6]}
            >
              <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
                <SkillsCloud />
              </Float>
            </PresentationControls>
            
            <Environment preset="city" />
          </Suspense>
        </Canvas>
      </div>
    </section>
  );
}
