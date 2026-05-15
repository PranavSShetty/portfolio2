import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personal, about } from '../../data/portfolioData';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const FILE_FIELDS = [
  { label: 'SUBJECT', value: personal.name.toUpperCase() },
  { label: 'CLEARANCE', value: 'LEVEL-5 / AI & CYBERSECURITY' },
  { label: 'AFFILIATION', value: 'SAHYADRI COLLEGE OF ENGINEERING' },
  { label: 'LOCATION', value: personal.location.toUpperCase() },
  { label: 'STATUS', value: 'ACTIVE OPERATIVE', highlight: 'green' },
  { label: 'SPECIALIZATION', value: 'NEURAL NETWORKS · GAN · TRANSFORMERS' },
  { label: 'THREAT LEVEL', value: 'HIGH — KNOWN AI RESEARCHER', highlight: 'red' },
];

export default function About() {
  const sectionRef = useRef(null);
  const fileRef = useRef(null);
  const charRef = useRef(null);
  const fieldsRef = useRef([]);
  const stampRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // File slides in
      gsap.fromTo(fileRef.current,
        { x: -120, opacity: 0, rotateY: -15 },
        {
          x: 0, opacity: 1, rotateY: 0, duration: 1.2, ease: 'power4.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none reverse' }
        }
      );

      // Character walks in from right
      gsap.fromTo(charRef.current,
        { x: 200, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 65%', toggleActions: 'play none none reverse' }
        }
      );

      // Fields reveal one by one
      fieldsRef.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(el,
          { opacity: 0, x: -20 },
          {
            opacity: 1, x: 0, duration: 0.5, ease: 'power2.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 60%' },
            delay: i * 0.12,
          }
        );
      });

      // Stamp drops
      gsap.fromTo(stampRef.current,
        { scale: 3, opacity: 0, rotate: -15 },
        {
          scale: 1, opacity: 1, rotate: -12, duration: 0.5, ease: 'back.out(2)',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 45%', toggleActions: 'play none none reverse' }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section about-section" id="about" ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <div className="about-header">
          <span className="section-label">[ CLASSIFIED DOSSIER — SUBJECT FILE #001 ]</span>
          <h2 className="about-heading display-text">SUBJECT<br /><span className="outline-text">PROFILE</span></h2>
        </div>

        <div className="about-layout">
          {/* Left: File card */}
          <div className="about-file hacker-card" ref={fileRef}>
            <div className="file-top-bar">
              <span className="mono" style={{ fontSize: '0.6rem', color: 'var(--gray)' }}>CLASSIFIED</span>
              <span className="mono" style={{ fontSize: '0.6rem', color: 'var(--red)' }}>TOP SECRET</span>
              <span className="mono" style={{ fontSize: '0.6rem', color: 'var(--gray)' }}>FILE-001-PSS</span>
            </div>

            <div className="file-photo-wrap">
              <div className="file-photo-placeholder">
                <div className="photo-glitch-text mono">PRANAV_SS</div>
                <div className="photo-scanline" />
              </div>
              <div className="file-photo-label mono">BIOMETRIC SCAN: CONFIRMED</div>
            </div>

            <div className="file-fields">
              {FILE_FIELDS.map((f, i) => (
                <div
                  key={f.label}
                  className="file-field"
                  ref={el => fieldsRef.current[i] = el}
                >
                  <span className="field-label mono">{f.label}:</span>
                  <span className={`field-val mono ${f.highlight ? `field-val--${f.highlight}` : ''}`}>
                    {f.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Declassified stamp */}
            <div className="declassified-stamp" ref={stampRef}>
              <span>DECLASSIFIED</span>
            </div>
          </div>

          {/* Right: narrative */}
          <div className="about-narrative" ref={charRef}>
            <div className="narrative-terminal">
              <div className="terminal-topbar">
                <span className="terminal-dot red" />
                <span className="terminal-dot yellow" />
                <span className="terminal-dot green" />
                <span className="terminal-title mono">about.sh — bash</span>
              </div>
              <div className="terminal-body mono">
                <p className="terminal-cmd">$ cat /subjects/pranav/about.txt</p>
                <div className="terminal-output">
                  <p>{about}</p>
                </div>
                <p className="terminal-cmd" style={{ marginTop: '24px' }}>$ ls /missions</p>
                <div className="terminal-output">
                  <p className="green-text">3 research papers published</p>
                  <p className="green-text">4 major projects deployed</p>
                  <p className="green-text">1 active cybersecurity role</p>
                  <p className="green-text">IEEE · AIDE · AICoNS conferences</p>
                </div>
                <p className="terminal-cmd blink-cursor" style={{ marginTop: '16px' }}>$ _</p>
              </div>
            </div>

            {/* Stats grid */}
            <div className="about-stats">
              {[
                { label: 'Research Papers', value: '3', color: 'var(--green)' },
                { label: 'Conferences', value: '3', color: 'var(--blue)' },
                { label: 'Projects', value: '4+', color: 'var(--red)' },
                { label: 'Tech Stack', value: '20+', color: 'var(--orange)' },
              ].map(s => (
                <div key={s.label} className="stat-card hacker-card">
                  <div className="stat-val display-text" style={{ color: s.color }}>{s.value}</div>
                  <div className="stat-label mono">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
