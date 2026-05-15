import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useScroll, Stars, Environment, Html } from '@react-three/drei';
import * as THREE from 'three';

// 3D Sections
import Navbar from '../Navbar/Navbar';
import Hero3D from './sections/Hero3D';
import Skills3DCloud from './sections/Skills3DCloud';
import Projects3D from './sections/Projects3D';
import Timeline3D from './sections/Timeline3D';

export default function Experience3D() {
  const scroll = useScroll();
  const sceneGroup = useRef();

  useFrame((state, delta) => {
    // Scroll offset goes from 0 to 1
    const offset = scroll.offset;
    
    // Total distance is 180 units on the Z axis (0, -60, -120, -180).
    const targetZ = (offset * 180);
    
    // Smoothly interpolate the scene group's position
    sceneGroup.current.position.z = THREE.MathUtils.damp(
      sceneGroup.current.position.z,
      targetZ,
      4, // Damping factor
      delta
    );
  });

  return (
    <>
      <Environment preset="city" />
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      
      <Html wrapperClass="navbar-html-wrapper" fixed style={{ width: '100vw', pointerEvents: 'none' }}>
         <div style={{ pointerEvents: 'auto' }}>
            <Navbar scrollControls={scroll} />
         </div>
      </Html>

      {/* Static lights */}
      <ambientLight intensity={0.5} />
      <pointLight position={[0, 2, 5]} intensity={2} color="#00ff41" distance={30} />
      <pointLight position={[2, -2, 5]} intensity={2} color="#9d4edd" distance={30} />

      {/* 
        Sections distributed along the Z-axis.
        As sceneGroup moves positive Z, these fly past the fixed camera.
      */}
      <group ref={sceneGroup}>
        <group position={[0, 0, 0]}>
           <Hero3D />
        </group>

        <group position={[0, 0, -60]}>
           <Skills3DCloud />
        </group>

        <group position={[0, 0, -120]}>
           <Projects3D />
        </group>

        <group position={[0, 0, -180]}>
           <Timeline3D />
        </group>
      </group>
    </>
  );
}
