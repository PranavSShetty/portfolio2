import { forwardRef } from 'react';
import './SceneCharacter.css';

// pose: 'walk' | 'run' | 'idle' | 'type' | 'read' | 'point' | 'punch' | 'crouch'
const SceneCharacter = forwardRef(function SceneCharacter(
  { pose = 'idle', size = 220, glowColor = '#00ff41', flip = false, style = {}, className = '' },
  ref
) {
  const h = size * 1.5;
  return (
    <div
      ref={ref}
      className={`sc-wrap sc-${pose} ${flip ? 'sc-flip' : ''} ${className}`}
      style={{ width: size, height: h, '--gc': glowColor, ...style }}
    >
      <svg viewBox="0 0 100 150" width={size} height={h} overflow="visible">
        <defs>
          <filter id="scGlow">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <radialGradient id="scFace" cx="50%" cy="35%">
            <stop offset="0%" stopColor="#d4a574" />
            <stop offset="100%" stopColor="#8a5c35" />
          </radialGradient>
          <radialGradient id="scFloor" cx="50%" cy="0%">
            <stop offset="0%" stopColor={glowColor} stopOpacity="0.25" />
            <stop offset="100%" stopColor={glowColor} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Shadow / floor glow */}
        <ellipse cx="50" cy="148" rx="28" ry="5" fill="url(#scFloor)" />

        {/* ── LEGS ── */}
        <g className="sc-leg-left">
          <rect x="34" y="104" width="13" height="36" rx="5" fill="#111" />
          <ellipse cx="40.5" cy="142" rx="10" ry="5" fill="#0a0a0a" />
        </g>
        <g className="sc-leg-right">
          <rect x="53" y="104" width="13" height="36" rx="5" fill="#141414" />
          <ellipse cx="59.5" cy="142" rx="10" ry="5" fill="#111" />
        </g>

        {/* ── BODY ── */}
        <path d="M22 72 Q16 96 14 130 L86 130 Q84 96 78 72 Q64 58 50 56 Q36 58 22 72Z"
          fill="#0d0d0d" stroke="#1e1e1e" strokeWidth="1" />

        {/* ── HOOD ── */}
        <path d="M26 66 Q20 46 32 26 Q50 10 68 26 Q80 46 74 66 Q62 78 50 80 Q38 78 26 66Z"
          fill="#111" stroke="#1c1c1c" strokeWidth="0.8" />
        {/* Hood shadow */}
        <path d="M38 76 Q50 84 62 76 Q55 90 50 92 Q45 90 38 76Z" fill="#090909" />

        {/* ── FACE ── */}
        <ellipse cx="50" cy="46" rx="21" ry="24" fill="url(#scFace)" />

        {/* ── MASK ── */}
        <rect x="31" y="56" width="38" height="18" rx="5" fill="#1a1a1a" stroke="#252525" strokeWidth="0.6" />
        <line x1="35" y1="63" x2="65" y2="63" stroke="#252525" strokeWidth="0.6" />
        <line x1="35" y1="69" x2="65" y2="69" stroke="#252525" strokeWidth="0.6" />

        {/* ── EYES ── */}
        <g filter="url(#scGlow)">
          <ellipse className="sc-eye-l" cx="41" cy="44" rx="5.5" ry="4.5" fill={glowColor} opacity="0.95">
            <animate attributeName="opacity" values="0.95;0.35;0.95" dur="2.8s" repeatCount="indefinite" />
          </ellipse>
          <ellipse className="sc-eye-r" cx="59" cy="44" rx="5.5" ry="4.5" fill={glowColor} opacity="0.95">
            <animate attributeName="opacity" values="0.95;0.35;0.95" dur="2.8s" begin="0.5s" repeatCount="indefinite" />
          </ellipse>
          <circle cx="41" cy="45" r="2.2" fill="#001400" />
          <circle cx="59" cy="45" r="2.2" fill="#001400" />
        </g>

        {/* ── LEFT ARM ── */}
        <g className="sc-arm-left">
          <path d="M22 72 Q8 86 6 108" fill="none" stroke="#0d0d0d" strokeWidth="13" strokeLinecap="round" />
          <circle cx="6" cy="109" r="7" fill="#d4a574" />
        </g>

        {/* ── RIGHT ARM ── */}
        <g className="sc-arm-right">
          <path d="M78 72 Q92 86 94 108" fill="none" stroke="#0f0f0f" strokeWidth="13" strokeLinecap="round" />
          <circle className="sc-fist" cx="94" cy="109" r="7" fill="#d4a574" />
          {/* punch spark */}
          <circle className="sc-spark" cx="94" cy="109" r="0" fill="none" stroke={glowColor} strokeWidth="1.5" opacity="0" />
        </g>

        {/* ── LAPTOP (idle/type poses) ── */}
        <g className="sc-laptop">
          <rect x="18" y="112" width="64" height="18" rx="3" fill="#0a0a0a" stroke={glowColor} strokeWidth="0.5" strokeOpacity="0.4" />
          <rect x="20" y="114" width="60" height="14" rx="2" fill={glowColor} fillOpacity="0.05" />
          <line x1="22" y1="119" x2="48" y2="119" stroke={glowColor} strokeWidth="0.9" opacity="0.8" />
          <line x1="22" y1="123" x2="68" y2="123" stroke={glowColor} strokeWidth="0.8" opacity="0.5" />
          <rect x="22" y="127" width="7" height="3" fill={glowColor} opacity="0.9">
            <animate attributeName="opacity" values="0.9;0;0.9" dur="1s" repeatCount="indefinite" />
          </rect>
        </g>

        {/* ── HOODIE STRINGS ── */}
        <line x1="46" y1="80" x2="44" y2="100" stroke="#222" strokeWidth="1.5" />
        <line x1="54" y1="80" x2="56" y2="100" stroke="#222" strokeWidth="1.5" />

        {/* ── MOTION LINES (run) ── */}
        <g className="sc-motion-lines" opacity="0">
          {[-18, -12, -6].map((y, i) => (
            <line key={i} x1="-20" y1={80 + y} x2="0" y2={80 + y}
              stroke={glowColor} strokeWidth="1.2" opacity={0.6 - i * 0.15} />
          ))}
        </g>
      </svg>
    </div>
  );
});

export default SceneCharacter;
