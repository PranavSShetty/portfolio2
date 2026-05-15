import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody, BallCollider, CuboidCollider } from '@react-three/rapier';
import { Text, Html } from '@react-three/drei';
import * as THREE from 'three';
import { skills } from '../../../data/portfolioData';

const allSkills = [
  ...skills.languages,
  ...skills.frameworks,
  ...skills.aiml,
  ...skills.tools,
].slice(0, 20);

// Physics pointer that follows mouse
function Pointer() {
  const ref = useRef();
  useFrame(({ pointer, viewport }) => {
    if (ref.current) {
      ref.current.setNextKinematicTranslation({
        x: (pointer.x * viewport.width) / 2,
        y: (pointer.y * viewport.height) / 2,
        z: -30 // Local to this group's position
      });
    }
  });
  return (
    <RigidBody position={[0, 0, 0]} type="kinematicPosition" colliders={false} ref={ref}>
      <BallCollider args={[1.5]} />
    </RigidBody>
  );
}

function SkillNode({ text, initialPosition }) {
  const rigidBody = useRef();

  const color = useMemo(() => {
    const colors = ['#00ff41', '#9d4edd', '#00d4ff', '#ff3366'];
    return colors[Math.floor(Math.random() * colors.length)];
  }, []);

  return (
    <RigidBody 
      ref={rigidBody} 
      position={initialPosition} 
      colliders="ball" 
      restitution={0.9} // Bounciness
      friction={0.1}
      linearDamping={0.5}
      angularDamping={0.5}
    >
      <mesh receiveShadow castShadow>
        <sphereGeometry args={[1, 32, 32]} />
        {/* Glossy white/glass material */}
        <meshPhysicalMaterial 
          color="#ffffff" 
          roughness={0.1} 
          transmission={0.8} 
          thickness={0.5} 
          clearcoat={1} 
          clearcoatRoughness={0.1}
        />
      </mesh>
      <Text
        position={[0, 0, 1.05]}
        fontSize={0.25}
        color={color}
        anchorX="center"
        anchorY="middle"
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfMZhrib2Bg-4.ttf"
      >
        {text}
      </Text>
    </RigidBody>
  );
}

function Boundaries() {
  const thickness = 2;
  const width = 15;
  const height = 15;
  const depth = 5;

  return (
    <>
      <RigidBody type="fixed" position={[0, -height / 2 - thickness / 2, 0]}>
        <CuboidCollider args={[width / 2, thickness / 2, depth / 2]} />
      </RigidBody>
      <RigidBody type="fixed" position={[0, height / 2 + thickness / 2, 0]}>
        <CuboidCollider args={[width / 2, thickness / 2, depth / 2]} />
      </RigidBody>
      <RigidBody type="fixed" position={[-width / 2 - thickness / 2, 0, 0]}>
        <CuboidCollider args={[thickness / 2, height / 2, depth / 2]} />
      </RigidBody>
      <RigidBody type="fixed" position={[width / 2 + thickness / 2, 0, 0]}>
        <CuboidCollider args={[thickness / 2, height / 2, depth / 2]} />
      </RigidBody>
      <RigidBody type="fixed" position={[0, 0, -depth / 2 - thickness / 2]}>
        <CuboidCollider args={[width / 2, height / 2, thickness / 2]} />
      </RigidBody>
      <RigidBody type="fixed" position={[0, 0, depth / 2 + thickness / 2]}>
        <CuboidCollider args={[width / 2, height / 2, thickness / 2]} />
      </RigidBody>
    </>
  );
}

export default function Skills3DCloud() {
  return (
    <group>
      <Html position={[0, 5, 0]} transform center distanceFactor={15}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '5rem', color: '#fff', letterSpacing: '8px', textShadow: '0 0 20px rgba(255,255,255,0.5)' }}>MY TECH STACK</h2>
      </Html>
      
      <Pointer />
      <Boundaries />
      
      {allSkills.map((skill, i) => {
        const x = (Math.random() - 0.5) * 8;
        const y = (Math.random() - 0.5) * 8;
        const z = (Math.random() - 0.5) * 2;
        
        return (
          <SkillNode 
            key={skill} 
            text={skill} 
            initialPosition={[x, y, z]} 
          />
        );
      })}
    </group>
  );
}
