import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import MatrixRain from '../../Hero/MatrixRain';
import { personal } from '../../../data/portfolioData';
import './Scene.css';

export default function HeroScene() {
  const titleRef = useRef(null);
  const hudRef   = useRef(null);
  const bootRef  = useRef(null);

  useEffect(() => {
    gsap.fromTo(titleRef.current,
      { opacity: 0, y: 60, skewX: -8 },
      { opacity: 1, y: 0, skewX: 0, duration: 1.4, ease: 'power4.out', delay: 0.3 }
    );
    gsap.fromTo(hudRef.current,
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, duration: 0.8, delay: 0.8 }
    );

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth - 0.5) * 30;
      const yPos = (clientY / window.innerHeight - 0.5) * 30;

      gsap.to(titleRef.current, {
        x: xPos,
        y: yPos,
        duration: 1,
        ease: 'power2.out'
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="scene" id="scene-hero">
      {/* BG layer — slowest parallax (GSAP targets .scene-bg) */}
      <div className="scene-bg">
        <MatrixRain />
        <div className="scene-vignette" />
      </div>

      {/* Deep-space grid floor */}
      <div className="scene-floor-grid" />

      {/* Content — left side */}
      <div className="scene-content hero-content-area" ref={titleRef}>
        <div className="scene-label mono">[ SYSTEM BREACH DETECTED ]</div>

        <h1 className="hero-big-title glitch flicker" data-text="PRANAV">PRANAV</h1>
        <h1 className="hero-big-title hero-outline glitch" data-text="S SHETTY">S SHETTY</h1>

        <div className="hero-role-line mono">
          <span className="role-prompt">$&nbsp;</span>
          <span className="blink-cursor">CS Engineer · AI Researcher · Security Operative</span>
        </div>

        <p className="hero-sub">Neural architect. Building AI weapons for a smarter world.</p>

        <div className="hero-ctas">
          <a href={personal.github} target="_blank" rel="noreferrer" className="btn-terminal">
            <span>GitHub Access</span>
          </a>
          <a href={personal.linkedin} target="_blank" rel="noreferrer" className="btn-terminal btn-outline">
            <span>LinkedIn</span>
          </a>
        </div>
      </div>

      {/* HUD corner panels */}
      <div className="scene-hud-tl mono" ref={hudRef}>
        <div className="hud-row"><span className="hud-k">SYS</span><span className="hud-v green">ONLINE</span></div>
        <div className="hud-row"><span className="hud-k">LOC</span><span className="hud-v">Mangaluru, IND</span></div>
        <div className="hud-row"><span className="hud-k">SEC</span><span className="hud-v red">LVL 5</span></div>
        <div className="hud-row"><span className="hud-k">THREAT</span><span className="hud-v red pulse-text">ACTIVE</span></div>
        <div className="hud-bar-wrap"><div className="hud-bar-inner" /></div>
      </div>

      <div className="scene-hud-tr mono">
        <div className="hud-row rev"><span className="hud-v">PRANAV_SS</span><span className="hud-k">ID</span></div>
        <div className="hud-row rev"><span className="hud-v green">3 PAPERS</span><span className="hud-k">PUB</span></div>
        <div className="hud-row rev"><span className="hud-v">21 REPOS</span><span className="hud-k">GIT</span></div>
        <div className="hud-row rev"><span className="hud-v blue">CSE '22</span><span className="hud-k">EDU</span></div>
      </div>

      {/* Boot log at bottom */}
      <div className="scene-boot mono" ref={bootRef}>
        {[
          '> Initializing neural interface... [OK]',
          '> Bypassing firewall protocols... [OK]',
          '> Subject identified: PRANAV S SHETTY',
          '> Access granted. Welcome, operative.',
        ].map((l, i) => (
          <div key={i} className="boot-ln" style={{ animationDelay: `${0.8 + i * 0.3}s` }}>{l}</div>
        ))}
      </div>

      {/* Corner brackets */}
      <div className="corner tl" /><div className="corner tr" />
      <div className="corner bl" /><div className="corner br" />
    </section>
  );
}
