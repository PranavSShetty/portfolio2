import { Suspense, useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, Environment, MeshDistortMaterial, MeshWobbleMaterial } from '@react-three/drei';
import * as THREE from 'three';

function DigitalGhost() {
  const mesh = useRef();

  useFrame((state) => {
    const scroll = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
    
    // Position character based on scroll
    // When scroll is near the middle (skills section), push the ghost further back and to the side
    const isInSkills = scroll > 0.3 && scroll < 0.6;
    const targetZ = isInSkills ? -25 : -5;
    const targetX = isInSkills ? 10 : 5;
    const targetY = Math.sin(state.clock.elapsedTime) * 0.2 - (scroll * 10);

    mesh.current.position.z = THREE.MathUtils.lerp(mesh.current.position.z, targetZ, 0.05);
    mesh.current.position.x = THREE.MathUtils.lerp(mesh.current.position.x, targetX, 0.05);
    mesh.current.position.y = THREE.MathUtils.lerp(mesh.current.position.y, targetY, 0.1);
    
    mesh.current.rotation.y = state.clock.elapsedTime * 0.5 + scroll * Math.PI * 2;
    
    const scale = 1 + scroll * 0.5;
    mesh.current.scale.set(scale, scale, scale);
  });

  return (
    <group ref={mesh} position={[5, 0, -5]}>
      <Float speed={5} rotationIntensity={2} floatIntensity={2}>
        <mesh>
          <icosahedronGeometry args={[2, 15]} />
          <MeshDistortMaterial
            color="#00ff41"
            speed={5}
            distort={0.4}
            radius={1}
            wireframe
            opacity={0.15}
            transparent
          />
        </mesh>
        
        <mesh>
          <octahedronGeometry args={[1, 0]} />
          <MeshWobbleMaterial
            color="#9d4edd"
            factor={1}
            speed={5}
            emissive="#9d4edd"
            emissiveIntensity={2}
            opacity={0.4}
            transparent
          />
        </mesh>
      </Float>
      
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3, 0.02, 16, 100]} />
        <meshBasicMaterial color="#00ff41" opacity={0.1} transparent />
      </mesh>
    </group>
  );
}

export default function GlobalBackground() {
  return (
    <div className="global-3d-bg">
      <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
        <color attach="background" args={['#050505']} />
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00ff41" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#9d4edd" />
        
        <Suspense fallback={null}>
          <DigitalGhost />
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          <Environment preset="night" />
        </Suspense>
      </Canvas>
    </div>
  );
}
