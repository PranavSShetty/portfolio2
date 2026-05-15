import { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import './GlobalHacker.css';

// States the character can be in
const STATES = {
  IDLE: 'idle',
  WALK: 'walk',
  RUN: 'run',
  JUMP: 'jump',
  CLICK: 'click',
  LOOK: 'look',
};

export default function GlobalHacker() {
  const charRef = useRef(null);
  const wrapRef = useRef(null);
  const bubbleRef = useRef(null);

  // Smooth position state
  const targetX = useRef(window.innerWidth / 2);
  const currentX = useRef(window.innerWidth / 2);
  const animId = useRef(null);
  const lastScrollY = useRef(window.scrollY);
  const scrollVelRef = useRef(0);

  const [charState, setCharState] = useState(STATES.IDLE);
  const [facingRight, setFacingRight] = useState(true);
  const [bubble, setBubble] = useState('');

  const stateRef = useRef(STATES.IDLE);
  const facingRef = useRef(true);
  const clickCooldown = useRef(false);
  const scrollTimer = useRef(null);

  const FLOOR = 20; // px from bottom
  const CHAR_W = 80; // character width for clamping

  // Quips for clicks
  const QUIPS = [
    'sudo click!', 'ACCESS GRANTED', './hack.sh', 'breach!',
    'target acquired', 'rm -rf fear', 'executing...', '[OK]',
    'ping received', 'node hacked'
  ];

  const showBubble = useCallback((text) => {
    setBubble(text);
    setTimeout(() => setBubble(''), 1800);
  }, []);

  const setState = useCallback((s) => {
    stateRef.current = s;
    setCharState(s);
  }, []);

  // Main RAF loop — smooth follow
  useEffect(() => {
    const lerp = (a, b, t) => a + (b - a) * t;

    const tick = () => {
      // Only update position if not jumping
      if (stateRef.current !== STATES.JUMP && stateRef.current !== STATES.CLICK) {
        const dx = targetX.current - currentX.current;
        const speed = Math.abs(dx) > 80 ? 0.1 : 0.07;
        currentX.current = lerp(currentX.current, targetX.current, speed);

        if (wrapRef.current) {
          wrapRef.current.style.left = `${currentX.current}px`;
        }

        // Set facing direction based on movement
        if (Math.abs(dx) > 2) {
          const goRight = dx > 0;
          if (goRight !== facingRef.current) {
            facingRef.current = goRight;
            setFacingRight(goRight);
          }
        }
      }

      animId.current = requestAnimationFrame(tick);
    };

    tick();
    return () => cancelAnimationFrame(animId.current);
  }, []);

  // Mouse follow
  useEffect(() => {
    const onMouseMove = (e) => {
      const clampedX = Math.max(CHAR_W / 2, Math.min(window.innerWidth - CHAR_W / 2, e.clientX));
      targetX.current = clampedX;

      // Look state when near idle
      if (stateRef.current === STATES.IDLE) {
        setState(STATES.LOOK);
        clearTimeout(scrollTimer.current);
        scrollTimer.current = setTimeout(() => {
          if (stateRef.current === STATES.LOOK) setState(STATES.IDLE);
        }, 300);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, [setState]);

  // Scroll — walk/run
  useEffect(() => {
    const onScroll = () => {
      const dy = Math.abs(window.scrollY - lastScrollY.current);
      scrollVelRef.current = dy;
      lastScrollY.current = window.scrollY;

      if (stateRef.current === STATES.JUMP || stateRef.current === STATES.CLICK) return;

      if (dy > 20) {
        setState(STATES.RUN);
      } else if (dy > 4) {
        setState(STATES.WALK);
      }

      clearTimeout(scrollTimer.current);
      scrollTimer.current = setTimeout(() => {
        if (stateRef.current === STATES.WALK || stateRef.current === STATES.RUN) {
          setState(STATES.IDLE);
        }
      }, 200);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      clearTimeout(scrollTimer.current);
    };
  }, [setState]);

  // Click — jump + action
  useEffect(() => {
    const onClick = (e) => {
      if (clickCooldown.current) return;
      clickCooldown.current = true;

      const prevState = stateRef.current;
      setState(STATES.CLICK);

      // Move toward click target X
      const clickX = Math.max(CHAR_W / 2, Math.min(window.innerWidth - CHAR_W / 2, e.clientX));
      targetX.current = clickX;

      // Jump arc animation
      if (wrapRef.current) {
        gsap.timeline()
          .to(wrapRef.current, {
            bottom: 120,
            duration: 0.28,
            ease: 'power2.out',
          })
          .to(wrapRef.current, {
            bottom: FLOOR,
            duration: 0.22,
            ease: 'bounce.out',
          })
          .then(() => {
            setState(STATES.IDLE);
            clickCooldown.current = false;
          });
      } else {
        setTimeout(() => {
          setState(STATES.IDLE);
          clickCooldown.current = false;
        }, 600);
      }

      // Show quip
      const quip = QUIPS[Math.floor(Math.random() * QUIPS.length)];
      showBubble(quip);
    };

    window.addEventListener('click', onClick);
    return () => window.removeEventListener('click', onClick);
  }, [setState, showBubble]);

  return (
    <div
      className="global-hacker-wrap"
      ref={wrapRef}
      style={{ bottom: FLOOR }}
    >
      {/* Speech bubble */}
      {bubble && (
        <div className="hacker-bubble mono" ref={bubbleRef}>
          {bubble}
        </div>
      )}

      {/* The character SVG */}
      <div
        className={`hacker-puppet ${charState} ${facingRight ? 'face-right' : 'face-left'}`}
        ref={charRef}
      >
        <HackerSVG state={charState} />
      </div>

      {/* Shadow */}
      <div className={`puppet-shadow ${charState === STATES.JUMP || charState === STATES.CLICK ? 'shadow-far' : ''}`} />
    </div>
  );
}

// ── Full animated SVG character ──────────────────────────────────────────
function HackerSVG({ state }) {
  return (
    <svg
      viewBox="0 0 80 120"
      width="80"
      height="120"
      className="puppet-svg"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="gpGlow">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="gpGlowRed">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="gpFaceGrad" cx="50%" cy="40%">
          <stop offset="0%" stopColor="#c8a882" />
          <stop offset="100%" stopColor="#8a6548" />
        </radialGradient>
      </defs>

      {/* ── LEFT LEG ── */}
      <g className="leg-left">
        <rect x="28" y="88" width="10" height="24" rx="4" fill="#111" />
        {/* Shoe */}
        <ellipse cx="33" cy="113" rx="8" ry="4" fill="#0a0a0a" />
      </g>

      {/* ── RIGHT LEG ── */}
      <g className="leg-right">
        <rect x="42" y="88" width="10" height="24" rx="4" fill="#0f0f0f" />
        {/* Shoe */}
        <ellipse cx="47" cy="113" rx="8" ry="4" fill="#151515" />
      </g>

      {/* ── BODY / HOODIE ── */}
      <path
        d="M18 62 Q14 80 12 105 L68 105 Q66 80 62 62 Q52 52 40 50 Q28 52 18 62Z"
        fill="#0d0d0d"
        stroke="#1c1c1c"
        strokeWidth="0.8"
      />

      {/* ── HOOD ── */}
      <path
        d="M22 55 Q18 38 28 22 Q40 10 52 22 Q62 38 58 55 Q50 64 40 66 Q30 64 22 55Z"
        fill="#111"
        stroke="#1c1c1c"
        strokeWidth="0.5"
      />

      {/* ── FACE ── */}
      <ellipse cx="40" cy="40" rx="18" ry="20" fill="url(#gpFaceGrad)" />

      {/* ── MASK ── */}
      <rect x="24" y="46" width="32" height="18" rx="4" fill="#1a1a1a" stroke="#2a2a2a" strokeWidth="0.5" />
      <line x1="27" y1="52" x2="53" y2="52" stroke="#2a2a2a" strokeWidth="0.5" />
      <line x1="27" y1="57" x2="53" y2="57" stroke="#2a2a2a" strokeWidth="0.5" />

      {/* ── EYES ── glow based on state */}
      <g filter="url(#gpGlow)">
        <ellipse
          cx="33" cy="38" rx="4.5" ry="3.8"
          fill={state === 'click' ? '#e63946' : '#00ff41'}
          opacity="0.95"
        >
          {(state === 'idle' || state === 'look') && (
            <animate attributeName="opacity" values="0.95;0.4;0.95" dur="2.5s" repeatCount="indefinite" />
          )}
          {state === 'click' && (
            <animate attributeName="opacity" values="0.95;1;0.95;1" dur="0.15s" repeatCount="indefinite" />
          )}
        </ellipse>
        <ellipse
          cx="47" cy="38" rx="4.5" ry="3.8"
          fill={state === 'click' ? '#e63946' : '#00ff41'}
          opacity="0.95"
        >
          {(state === 'idle' || state === 'look') && (
            <animate attributeName="opacity" values="0.95;0.4;0.95" dur="2.5s" repeatCount="indefinite" />
          )}
        </ellipse>
        {/* Pupils */}
        <circle cx="33" cy="38.5" r="1.8" fill="#001a00" />
        <circle cx="47" cy="38.5" r="1.8" fill="#001a00" />
      </g>

      {/* ── LEFT ARM ── */}
      <g className="arm-left">
        <path
          d="M18 62 Q8 72 6 88"
          fill="none"
          stroke="#0d0d0d"
          strokeWidth="10"
          strokeLinecap="round"
        />
        {/* Hand */}
        <circle cx="7" cy="89" r="5" fill="#c8a882" />
      </g>

      {/* ── RIGHT ARM ── (punches on click) */}
      <g className="arm-right">
        <path
          className="arm-right-path"
          d="M62 62 Q72 72 74 88"
          fill="none"
          stroke="#0f0f0f"
          strokeWidth="10"
          strokeLinecap="round"
        />
        {/* Fist */}
        <circle className="fist-right" cx="73" cy="89" r="5.5" fill="#c8a882" />
        {/* Click spark */}
        {state === 'click' && (
          <g className="click-spark">
            <circle cx="73" cy="89" r="8" fill="none" stroke="#e63946" strokeWidth="1.5" opacity="0.8">
              <animate attributeName="r" values="5;14;20" dur="0.4s" fill="freeze" />
              <animate attributeName="opacity" values="1;0.5;0" dur="0.4s" fill="freeze" />
            </circle>
            <circle cx="73" cy="89" r="3" fill="#ff6b6b" opacity="0.9">
              <animate attributeName="r" values="3;6;2" dur="0.3s" repeatCount="2" />
            </circle>
          </g>
        )}
      </g>

      {/* ── LAPTOP / SCREEN (idle/look only) ── */}
      {(state === 'idle' || state === 'look') && (
        <g className="puppet-laptop">
          <rect x="14" y="90" width="52" height="14" rx="2" fill="#0a0a0a" stroke="#00ff41" strokeWidth="0.4" strokeOpacity="0.5" />
          <line x1="17" y1="94" x2="38" y2="94" stroke="#00ff41" strokeWidth="0.7" opacity="0.7" />
          <line x1="17" y1="97" x2="50" y2="97" stroke="#00ff41" strokeWidth="0.6" opacity="0.4" />
          <rect x="17" y="100" width="5" height="3" fill="#00ff41" opacity="0.8">
            <animate attributeName="opacity" values="0.8;0;0.8" dur="1s" repeatCount="indefinite" />
          </rect>
        </g>
      )}

      {/* ── HOODIE STRINGS ── */}
      <line x1="37" y1="66" x2="35" y2="82" stroke="#222" strokeWidth="1.2" />
      <line x1="43" y1="66" x2="45" y2="82" stroke="#222" strokeWidth="1.2" />

      {/* ── SCREEN GLOW (run state) ── */}
      {state === 'run' && (
        <ellipse cx="40" cy="55" rx="20" ry="8" fill="rgba(0,255,65,0.08)">
          <animate attributeName="rx" values="20;25;20" dur="0.3s" repeatCount="indefinite" />
        </ellipse>
      )}
    </svg>
  );
}
