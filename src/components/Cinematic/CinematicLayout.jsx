import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SceneCharacter from './SceneCharacter';
import './CinematicLayout.css';

// ── scene configs ────────────────────────────────────────────
// widthVW: how many viewport widths this scene occupies
const SCENES = [
  { id: 'hero',       label: '01 // BREACH',         widthVW: 1 },
  { id: 'about',      label: '02 // SUBJECT',        widthVW: 1 },
  { id: 'skills',     label: '03 // ARSENAL',        widthVW: 1.2 },
  { id: 'projects',   label: '04 // HEISTS',         widthVW: 1.5 },
  { id: 'research',   label: '05 // INTEL',          widthVW: 1 },
  { id: 'experience', label: '06 // OPS LOG',        widthVW: 1 },
  { id: 'contact',    label: '07 // CONNECT',        widthVW: 1 },
];

gsap.registerPlugin(ScrollTrigger);

export default function CinematicLayout({ children }) {
  const wrapperRef  = useRef(null);
  const trackRef    = useRef(null);
  const charRef     = useRef(null);
  const cameraRef   = useRef(null);
  const letterTRef  = useRef(null);
  const letterBRef  = useRef(null);
  const sceneNumRef = useRef(null);

  useEffect(() => {
    const vw = window.innerWidth;
    const totalW = SCENES.reduce((s, sc) => s + sc.widthVW * vw, 0);
    const scrollDist = totalW - vw;

    // ── 1. Horizontal scroll (camera pans) ──────────────────
    const hScroll = gsap.to(trackRef.current, {
      x: -scrollDist,
      ease: 'none',
      scrollTrigger: {
        trigger: wrapperRef.current,
        start: 'top top',
        end: `+=${scrollDist}`,
        pin: true,
        scrub: 1.2,
        anticipatePin: 1,
      },
    });

    // ── 2. Character walks across the full track ─────────────
    // Start at hero center, end at contact center
    const charStartX = vw * 0.35;
    const charEndX   = totalW - vw * 0.25;

    gsap.fromTo(charRef.current,
      { x: charStartX },
      {
        x: charEndX,
        ease: 'none',
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: 'top top',
          end: `+=${scrollDist}`,
          scrub: 1.5,
        },
      }
    );

    // ── 3. Character pose changes per scene ──────────────────
    // Build scroll positions for each scene boundary
    let offset = 0;
    const poses = [
      { from: 0,                    pose: 'idle' },
      { from: vw * 0.25,            pose: 'walk' },
      { from: vw * 1.0,             pose: 'read' },
      { from: vw * 1.8,             pose: 'run'  },
      { from: vw * 2.2,             pose: 'walk' },
      { from: vw * 2.8,             pose: 'type' },
      { from: vw * 4.4,             pose: 'read' },
      { from: vw * 5.2,             pose: 'walk' },
      { from: vw * 5.8,             pose: 'type' },
      { from: vw * 6.2,             pose: 'point' },
    ];

    // Use ScrollTrigger.create for pose toggles
    let activePose = 'idle';
    poses.forEach(({ from, pose }) => {
      const progress = from / scrollDist;
      ScrollTrigger.create({
        trigger: wrapperRef.current,
        start: `top+=${from} top`,
        onEnter: () => setPose(pose),
        onLeaveBack: () => {
          // find previous pose
          const prev = [...poses].reverse().find(p => p.from < from);
          if (prev) setPose(prev.pose);
        },
      });
    });

    function setPose(pose) {
      if (!charRef.current) return;
      charRef.current.className = charRef.current.className.replace(
        /sc-(idle|walk|run|type|read|point|punch|crouch)/g, ''
      );
      charRef.current.classList.add(`sc-${pose}`);
    }

    // ── 4. Camera zoom effect on scene entry ─────────────────
    SCENES.forEach((sc, i) => {
      const sceneEl = document.getElementById(`scene-${sc.id}`);
      if (!sceneEl) return;
      const startScroll = SCENES.slice(0, i).reduce((s, s2) => s + s2.widthVW * vw, 0);

      gsap.fromTo(sceneEl.querySelector('.scene-bg'),
        { scale: 1 },
        {
          scale: 1.07,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: `top+=${startScroll} top`,
            end: `top+=${startScroll + sc.widthVW * vw} top`,
            scrub: 1,
          },
        }
      );

      // Update scene counter
      ScrollTrigger.create({
        trigger: wrapperRef.current,
        start: `top+=${startScroll + vw * 0.1} top`,
        onEnter: () => {
          if (sceneNumRef.current) {
            sceneNumRef.current.textContent = sc.label;
            gsap.fromTo(sceneNumRef.current,
              { opacity: 0, y: 10 },
              { opacity: 1, y: 0, duration: 0.4 }
            );
          }
        },
        onLeaveBack: () => {
          const prev = SCENES[i - 1];
          if (prev && sceneNumRef.current) {
            sceneNumRef.current.textContent = prev.label;
          }
        },
      });
    });

    // ── 5. Letterbox bars: appear on scene transitions ───────
    let transitionOffset = 0;
    SCENES.forEach((sc, i) => {
      if (i === 0) { transitionOffset += sc.widthVW * vw; return; }
      const at = transitionOffset - vw * 0.1;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: `top+=${at} top`,
          end:   `top+=${at + vw * 0.2} top`,
          scrub: 0.5,
        },
      });
      tl.to([letterTRef.current, letterBRef.current], { height: '8vh', ease: 'power2.out' })
        .to([letterTRef.current, letterBRef.current], { height: '0vh', ease: 'power2.in' });
      transitionOffset += sc.widthVW * vw;
    });

    // ── 6. Character flip direction ───────────────────────────
    // The character always faces right (we flip with CSS on return paths)
    // We derive facing from the x velocity via scrub
    let lastX = charStartX;
    ScrollTrigger.create({
      trigger: wrapperRef.current,
      start: 'top top',
      end: `+=${scrollDist}`,
      onUpdate: (self) => {
        const newX = charStartX + (charEndX - charStartX) * self.progress;
        if (charRef.current) {
          const goingRight = newX >= lastX;
          charRef.current.classList.toggle('sc-flip', !goingRight);
        }
        lastX = newX;
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
      gsap.killTweensOf([charRef.current, trackRef.current]);
    };
  }, []);

  return (
    <div className="cl-wrapper" ref={wrapperRef}>
      {/* Cinematic letterbox bars */}
      <div className="cl-letter cl-letter-top"  ref={letterTRef} />
      <div className="cl-letter cl-letter-bot"  ref={letterBRef} />

      {/* Scene counter HUD */}
      <div className="cl-scene-hud mono" ref={sceneNumRef}>01 // BREACH</div>

      {/* Progress bar */}
      <div className="cl-progress">
        <div className="cl-progress-fill" id="cl-progress-fill" />
      </div>

      {/* Camera / scene track */}
      <div className="cl-camera" ref={cameraRef}>
        <div className="cl-track" ref={trackRef}>
          {children}
        </div>

        {/* ─── CHARACTER: travels across all scenes ─── */}
        <div className="cl-char-rail">
          <SceneCharacter
            ref={charRef}
            pose="idle"
            size={200}
            glowColor="#00ff41"
            className="cl-char"
          />
        </div>
      </div>

      {/* Scroll prompt */}
      <div className="cl-scroll-hint mono">
        <span>SCROLL TO NAVIGATE</span>
        <span className="cl-hint-arrow">→</span>
      </div>
    </div>
  );
}
