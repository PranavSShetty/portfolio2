import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import MatrixRain from './MatrixRain';
import HackerCharacter from './HackerCharacter';
import { personal } from '../../data/portfolioData';
import './Hero.css';

const BOOT_LINES = [
  '> Initializing secure connection...',
  '> Loading neural interface... [OK]',
  '> Bypassing firewall protocols... [OK]',
  '> Decrypting identity matrix...',
  '> Subject identified: PRANAV S SHETTY',
  '> Access granted. Welcome.',
];

const ROLES = [
  'CS Engineer',
  'AI Researcher',
  'Security Operative',
  'GAN Architect',
  'Neural Hacker',
];

export default function Hero() {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const charRef = useRef(null);
  const bootRef = useRef(null);
  const hudTopLeftRef = useRef(null);
  const hudTopRightRef = useRef(null);
  const roleRef = useRef(null);

  const [bootLines, setBootLines] = useState([]);
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayRole, setDisplayRole] = useState('');

  // Boot sequence — capture line before setState to avoid stale closure
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < BOOT_LINES.length) {
        const line = BOOT_LINES[i];
        if (line !== undefined) {
          setBootLines(prev => [...prev, line]);
        }
        i++;
      } else {
        clearInterval(interval);
      }
    }, 320);
    return () => clearInterval(interval);
  }, []);

  // Typewriter for roles
  useEffect(() => {
    const role = ROLES[roleIndex];
    let j = 0;
    let deleting = false;
    setDisplayRole('');

    const type = setInterval(() => {
      if (!deleting) {
        setDisplayRole(role.slice(0, j + 1));
        j++;
        if (j === role.length) {
          deleting = true;
          setTimeout(() => {}, 1200);
        }
      } else {
        setDisplayRole(role.slice(0, j - 1));
        j--;
        if (j === 0) {
          deleting = false;
          setRoleIndex(p => (p + 1) % ROLES.length);
          clearInterval(type);
        }
      }
    }, deleting ? 60 : 90);

    return () => clearInterval(type);
  }, [roleIndex]);

  // GSAP entrance
  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });

    tl.fromTo(titleRef.current,
      { opacity: 0, y: 80, skewX: -5 },
      { opacity: 1, y: 0, skewX: 0, duration: 1.2, ease: 'power4.out' }
    )
    .fromTo(charRef.current,
      { opacity: 0, x: 120, rotateY: -20 },
      { opacity: 1, x: 0, rotateY: 0, duration: 1, ease: 'power3.out' },
      '-=0.6'
    )
    .fromTo(hudTopLeftRef.current,
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, duration: 0.6, ease: 'power2.out' },
      '-=0.3'
    )
    .fromTo(hudTopRightRef.current,
      { opacity: 0, x: 30 },
      { opacity: 1, x: 0, duration: 0.6, ease: 'power2.out' },
      '<'
    );
  }, []);

  const scrollToNext = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" ref={heroRef} id="hero">
      {/* Matrix rain BG */}
      <MatrixRain />

      {/* Vignette */}
      <div className="hero-vignette" />

      {/* HUD — top left */}
      <div className="hero-hud hero-hud--tl" ref={hudTopLeftRef}>
        <div className="hud-line"><span className="hud-label">SYS</span><span className="hud-val hud-val--green">ONLINE</span></div>
        <div className="hud-line"><span className="hud-label">LOC</span><span className="hud-val">Mangaluru, IND</span></div>
        <div className="hud-line"><span className="hud-label">SEC</span><span className="hud-val hud-val--red">LEVEL 5</span></div>
        <div className="hud-bar">
          <div className="hud-bar-fill" style={{ width: '73%' }} />
        </div>
        <div className="hud-line"><span className="hud-label">THREAT</span><span className="hud-val hud-val--red">ACTIVE</span></div>
      </div>

      {/* HUD — top right */}
      <div className="hero-hud hero-hud--tr" ref={hudTopRightRef}>
        <div className="hud-line jc-end"><span className="hud-val">PRANAV_SS</span><span className="hud-label">ID</span></div>
        <div className="hud-line jc-end"><span className="hud-val hud-val--green">3 PAPERS</span><span className="hud-label">PUB</span></div>
        <div className="hud-line jc-end"><span className="hud-val">21 REPOS</span><span className="hud-label">GIT</span></div>
        <div className="hud-line jc-end"><span className="hud-val hud-val--blue">CSE '22</span><span className="hud-label">EDU</span></div>
      </div>

      {/* Main content */}
      <div className="hero-content">
        {/* Left: title */}
        <div className="hero-left" ref={titleRef}>
          <div className="hero-label section-label">[ SYSTEM BREACH DETECTED ]</div>

          <h1 className="hero-title glitch flicker" data-text="PRANAV">PRANAV</h1>
          <h1 className="hero-title hero-title--outline glitch" data-text="S SHETTY">S SHETTY</h1>

          <div className="hero-role mono">
            <span className="hero-prompt">$ </span>
            <span className="hero-role-text">{displayRole}</span>
            <span className="hero-cursor blink-cursor" />
          </div>

          <p className="hero-desc">
            Neural architect. Security operative.<br />
            Building AI weapons for a smarter world.
          </p>

          <div className="hero-ctas">
            <button className="btn-terminal" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
              <span>View Missions</span>
            </button>
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="btn-terminal btn-terminal--ghost"
            >
              <span>GitHub Access</span>
            </a>
          </div>

          {/* Boot log */}
          <div className="hero-boot" ref={bootRef}>
            {bootLines.filter(Boolean).map((line, i) => (
              <div
                key={i}
                className={`boot-line mono ${line?.includes('PRANAV') ? 'boot-line--highlight' : ''}`}
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                {line}
              </div>
            ))}
          </div>
        </div>

        {/* Right: character */}
        <div className="hero-right" ref={charRef}>
          <HackerCharacter />

          <div className="hero-char-label mono">
            <span className="char-label-dot" />
            OPERATIVE ONLINE
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <button className="hero-scroll" onClick={scrollToNext}>
        <div className="scroll-text mono">SCROLL TO INFILTRATE</div>
        <div className="scroll-arrow">
          <svg width="20" height="30" viewBox="0 0 20 30">
            <line x1="10" y1="0" x2="10" y2="20" stroke="#00ff41" strokeWidth="1.5" />
            <polyline points="4,14 10,22 16,14" fill="none" stroke="#00ff41" strokeWidth="1.5" />
          </svg>
        </div>
      </button>

      {/* Corner brackets */}
      <div className="corner corner--tl" />
      <div className="corner corner--tr" />
      <div className="corner corner--bl" />
      <div className="corner corner--br" />
    </section>
  );
}
