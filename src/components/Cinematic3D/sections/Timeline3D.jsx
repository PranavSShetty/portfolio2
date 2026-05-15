import { useRef } from 'react';
import { Html, Text, Line } from '@react-three/drei';
import { experience } from '../../../data/portfolioData';

export default function Timeline3D() {
  const linePoints = [
    [0, 5, 0],
    [0, -10, 0]
  ];

  return (
    <group>
      <Text
        position={[0, 6, 0]}
        fontSize={2}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfMZhrib2Bg-4.ttf"
      >
        OPERATIONS LOG
      </Text>

      {/* Central glowing line */}
      <Line points={linePoints} color="#9d4edd" lineWidth={5} />

      {experience.map((exp, i) => {
        const yPos = 3 - (i * 4);
        return (
          <group key={i} position={[0, yPos, 0]}>
            {/* Glowing dot */}
            <mesh>
              <sphereGeometry args={[0.2, 16, 16]} />
              <meshBasicMaterial color="#e0aaff" />
            </mesh>

            {/* Left side text */}
            <Html transform distanceFactor={12} position={[-2, 0, 0]} center>
              <div style={{ textAlign: 'right', color: 'white', fontFamily: 'var(--font-mono)', width: '300px' }}>
                <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{exp.role}</h3>
                <div style={{ color: '#9d4edd', fontSize: '0.8rem' }}>{exp.company}</div>
                <div style={{ fontSize: '2rem', opacity: 0.8, marginTop: '10px' }}>{exp.date.split('–')[0].trim()}</div>
              </div>
            </Html>

            {/* Right side text */}
            <Html transform distanceFactor={12} position={[2, 0, 0]} center>
              <div style={{ textAlign: 'left', color: '#aaa', fontFamily: 'var(--font-mono)', width: '350px', fontSize: '0.8rem', lineHeight: 1.6 }}>
                {exp.bullets.join('. ')}.
              </div>
            </Html>
          </group>
        );
      })}

      {/* Dummy entry for visual depth */}
      <group position={[0, -5, 0]}>
        <mesh>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshBasicMaterial color="#00d4ff" />
        </mesh>
        <Html transform distanceFactor={12} position={[-2, 0, 0]} center>
          <div style={{ textAlign: 'right', color: 'white', fontFamily: 'var(--font-mono)', width: '300px' }}>
            <h3 style={{ margin: 0, fontSize: '1.2rem' }}>B.E. Computer Science</h3>
            <div style={{ color: '#00d4ff', fontSize: '0.8rem' }}>Sahyadri College</div>
            <div style={{ fontSize: '2rem', opacity: 0.8, marginTop: '10px' }}>2022</div>
          </div>
        </Html>
        <Html transform distanceFactor={12} position={[2, 0, 0]} center>
          <div style={{ textAlign: 'left', color: '#aaa', fontFamily: 'var(--font-mono)', width: '350px', fontSize: '0.8rem', lineHeight: 1.6 }}>
            Started formal education. Focus on algorithms and full-stack web development.
          </div>
        </Html>
      </group>

    </group>
  );
}
