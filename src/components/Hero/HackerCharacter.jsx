import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './HackerCharacter.css';

export default function HackerCharacter({ scrollY = 0 }) {
  const charRef = useRef(null);
  const eyeRef = useRef(null);
  const typingRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const el = charRef.current;
    if (!el) return;

    // Idle breathing animation
    gsap.to(el, {
      y: -8,
      duration: 2,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    });

    // Eye glow pulse
    gsap.to(eyeRef.current, {
      opacity: 0.4,
      duration: 0.8,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    });

    // Typing hand animation
    gsap.to(typingRef.current, {
      y: -3,
      duration: 0.15,
      ease: 'none',
      yoyo: true,
      repeat: -1,
    });

    // Screen glow
    gsap.to(glowRef.current, {
      opacity: 0.6,
      scale: 1.05,
      duration: 1.5,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    });
  }, []);

  return (
    <div className="hacker-char-wrapper" ref={charRef}>
      <div className="char-glow" ref={glowRef} />
      <svg
        viewBox="0 0 200 320"
        width="200"
        height="320"
        className="hacker-char-svg"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Hoodie body */}
        <defs>
          <radialGradient id="faceGrad" cx="50%" cy="40%">
            <stop offset="0%" stopColor="#c8a882" />
            <stop offset="100%" stopColor="#8a6548" />
          </radialGradient>
          <radialGradient id="screenGlow" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#00ff41" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#00ff41" stopOpacity="0" />
          </radialGradient>
          <filter id="glowFilter">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Shadow */}
        <ellipse cx="100" cy="315" rx="55" ry="6" fill="rgba(0,0,0,0.4)" />

        {/* Hoodie / body */}
        <path d="M45 170 Q30 200 25 280 L175 280 Q170 200 155 170 Q140 155 100 150 Q60 155 45 170Z"
          fill="#0f0f0f" stroke="#1a1a1a" strokeWidth="1" />

        {/* Hood up */}
        <path d="M55 135 Q45 100 60 75 Q80 45 100 40 Q120 45 140 75 Q155 100 145 135 Q130 145 100 150 Q70 145 55 135Z"
          fill="#111111" stroke="#222" strokeWidth="1" />

        {/* Hood shadow */}
        <path d="M70 140 Q100 155 130 140 Q115 165 100 168 Q85 165 70 140Z"
          fill="#0a0a0a" />

        {/* Face */}
        <ellipse cx="100" cy="105" rx="32" ry="35" fill="url(#faceGrad)" />

        {/* Eyes — hacker glow */}
        <g ref={eyeRef} filter="url(#glowFilter)">
          <ellipse cx="88" cy="102" rx="5" ry="4" fill="#00ff41" opacity="0.9" />
          <ellipse cx="112" cy="102" rx="5" ry="4" fill="#00ff41" opacity="0.9" />
          {/* Pupils */}
          <circle cx="88" cy="103" r="2" fill="#003310" />
          <circle cx="112" cy="103" r="2" fill="#003310" />
        </g>

        {/* Mask / lower face covered */}
        <rect x="70" y="115" width="60" height="28" rx="4" fill="#1a1a1a" stroke="#333" strokeWidth="0.5" />
        <line x1="75" y1="122" x2="125" y2="122" stroke="#333" strokeWidth="0.5" />
        <line x1="75" y1="128" x2="125" y2="128" stroke="#333" strokeWidth="0.5" />
        <line x1="75" y1="134" x2="125" y2="134" stroke="#333" strokeWidth="0.5" />

        {/* Left arm / sleeve */}
        <path d="M45 170 Q30 190 28 230 Q35 235 55 225 Q58 195 65 175Z"
          fill="#0f0f0f" stroke="#1a1a1a" strokeWidth="1" />

        {/* Right arm / sleeve */}
        <path d="M155 170 Q170 190 172 230 Q165 235 145 225 Q142 195 135 175Z"
          fill="#0f0f0f" stroke="#1a1a1a" strokeWidth="1" />

        {/* Laptop */}
        <g ref={typingRef}>
          {/* Laptop base */}
          <rect x="30" y="228" width="140" height="8" rx="2" fill="#1a1a1a" stroke="#333" strokeWidth="0.5" />
          {/* Laptop screen */}
          <rect x="42" y="188" width="116" height="42" rx="3" fill="#0a0f0a" stroke="#00ff41" strokeWidth="0.8" />
          {/* Screen glow */}
          <rect x="42" y="188" width="116" height="42" rx="3" fill="url(#screenGlow)" opacity="0.4" />
          {/* Terminal text lines */}
          <line x1="52" y1="197" x2="80" y2="197" stroke="#00ff41" strokeWidth="1.2" opacity="0.9" />
          <line x1="52" y1="203" x2="110" y2="203" stroke="#00ff41" strokeWidth="1" opacity="0.7" />
          <line x1="52" y1="209" x2="92" y2="209" stroke="#00ff41" strokeWidth="1" opacity="0.5" />
          <line x1="52" y1="215" x2="140" y2="215" stroke="#00ff41" strokeWidth="0.8" opacity="0.4" />
          {/* Blinking cursor on screen */}
          <rect x="52" y="221" width="6" height="8" fill="#00ff41" opacity="0.9">
            <animate attributeName="opacity" values="0.9;0;0.9" dur="1s" repeatCount="indefinite" />
          </rect>
          {/* Hinge */}
          <rect x="42" y="228" width="116" height="3" rx="1" fill="#222" />
        </g>

        {/* Left hand on keyboard */}
        <ellipse cx="65" cy="232" rx="12" ry="5" fill="#c8a882" />
        {/* Right hand on keyboard */}
        <ellipse cx="135" cy="232" rx="12" ry="5" fill="#c8a882" />

        {/* Fingers */}
        {[60, 65, 70, 75].map((x, i) => (
          <rect key={i} x={x - 2} y={226} width="3" height="7" rx="1.5" fill="#c8a882">
            <animate attributeName="y" values={`${226};${224};${226}`} dur={`${0.1 + i * 0.05}s`} repeatCount="indefinite" />
          </rect>
        ))}
        {[124, 129, 134, 139].map((x, i) => (
          <rect key={i} x={x - 2} y={226} width="3" height="7" rx="1.5" fill="#c8a882">
            <animate attributeName="y" values={`${226};${224};${226}`} dur={`${0.1 + i * 0.07}s`} repeatCount="indefinite" />
          </rect>
        ))}

        {/* Hoodie string */}
        <line x1="95" y1="155" x2="90" y2="200" stroke="#333" strokeWidth="1.5" />
        <line x1="105" y1="155" x2="110" y2="200" stroke="#333" strokeWidth="1.5" />

        {/* Code text floating */}
        <text x="168" y="100" fill="#00ff41" fontSize="7" opacity="0.6" fontFamily="monospace">
          {'0x4f3'}
        </text>
        <text x="168" y="112" fill="#00ff41" fontSize="7" opacity="0.4" fontFamily="monospace">
          {'./hack'}
        </text>
        <text x="168" y="124" fill="#e63946" fontSize="7" opacity="0.5" fontFamily="monospace">
          {'[sudo]'}
        </text>
      </svg>

      {/* Floating data particles */}
      <div className="char-particles">
        {['01', 'AI', '///', 'GAN', 'NET', '∑', '</>'].map((t, i) => (
          <span key={i} className="char-particle" style={{ '--delay': `${i * 0.7}s`, '--x': `${(i % 3 - 1) * 60}px` }}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
