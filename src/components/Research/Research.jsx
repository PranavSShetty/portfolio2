import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { research } from '../../data/portfolioData';
import './Research.css';

gsap.registerPlugin(ScrollTrigger);

export default function Research() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      document.querySelectorAll('.dossier-card').forEach((el, i) => {
        gsap.fromTo(el,
          { opacity: 0, y: 60, rotateX: -15 },
          {
            opacity: 1, y: 0, rotateX: 0, duration: 0.8, ease: 'power3.out',
            delay: i * 0.15,
            scrollTrigger: { trigger: el, start: 'top 80%', toggleActions: 'play none none reverse' }
          }
        );
      });

      gsap.fromTo('.research-char',
        { x: -100, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 60%' }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section research-section" id="research" ref={sectionRef}>
      {/* Animated background lines */}
      <div className="research-bg-lines">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="bg-line" style={{ '--delay': `${i * 0.4}s` }} />
        ))}
      </div>

      <div className="container">
        <div className="research-header">
          <span className="section-label">[ CLASSIFIED RESEARCH — PUBLISHED INTELLIGENCE ]</span>
          <h2 className="research-heading display-text">
            FIELD<br /><span className="outline-text">REPORTS</span>
          </h2>
        </div>

        <div className="research-layout">
          {/* Character */}
          <div className="research-char">
            <ResearchChar />
          </div>

          {/* Dossier cards */}
          <div className="dossier-list">
            {research.map((paper, i) => (
              <div key={paper.id} className="dossier-card hacker-card" style={{ '--ri': i }}>
                {/* Folder tab */}
                <div className="dossier-tab mono">
                  <span className="dossier-id">{paper.id}</span>
                  <span className={`status-tag ${paper.status.includes('PRESENTED') ? 'status-complete' : 'status-active'}`}>
                    {paper.status}
                  </span>
                </div>

                <div className="dossier-body">
                  <div className="dossier-conf mono">{paper.conference}</div>
                  <div className="dossier-meta mono">
                    <span>📍 {paper.location}</span>
                    <span>📅 {paper.date}</span>
                  </div>

                  <h3 className="dossier-title">{paper.title}</h3>
                  <p className="dossier-abstract">{paper.abstract}</p>

                  {/* Classified bar */}
                  <div className="dossier-bar">
                    <div className="dossier-bar-fill" />
                  </div>
                  <div className="dossier-clearance mono">
                    PEER-REVIEWED · ACADEMICALLY CLEARED
                  </div>
                </div>

                {/* Corner stamp */}
                <div className="dossier-stamp">
                  <span>PUBLISHED</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ResearchChar() {
  return (
    <div className="research-char-wrap">
      <svg viewBox="0 0 120 200" width="120" height="200">
        <defs>
          <filter id="resGlow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        {/* Body */}
        <rect x="30" y="100" width="60" height="80" rx="5" fill="#0f0f0f" stroke="#1a1a1a" />
        {/* Head */}
        <ellipse cx="60" cy="72" rx="26" ry="28" fill="#1a1414" />
        {/* Hood */}
        <path d="M34 80 Q24 55 40 35 Q60 20 80 35 Q96 55 86 80 Q75 90 60 92 Q45 90 34 80Z" fill="#111" />
        {/* Eyes */}
        <ellipse cx="52" cy="72" rx="4" ry="3.5" fill="#00d4ff" filter="url(#resGlow)" opacity="0.9">
          <animate attributeName="opacity" values="0.9;0.4;0.9" dur="2s" repeatCount="indefinite" />
        </ellipse>
        <ellipse cx="68" cy="72" rx="4" ry="3.5" fill="#00d4ff" filter="url(#resGlow)" opacity="0.9">
          <animate attributeName="opacity" values="0.9;0.4;0.9" dur="2s" repeatCount="indefinite" />
        </ellipse>
        {/* Paper/document held */}
        <rect x="72" y="108" width="36" height="46" rx="2" fill="#111" stroke="#00d4ff" strokeWidth="0.8" strokeOpacity="0.5" />
        {/* Lines on paper */}
        <line x1="76" y1="116" x2="104" y2="116" stroke="#00d4ff" strokeWidth="0.8" opacity="0.6" />
        <line x1="76" y1="121" x2="104" y2="121" stroke="#00d4ff" strokeWidth="0.7" opacity="0.4" />
        <line x1="76" y1="126" x2="96" y2="126" stroke="#00d4ff" strokeWidth="0.7" opacity="0.4" />
        <line x1="76" y1="131" x2="104" y2="131" stroke="#00d4ff" strokeWidth="0.7" opacity="0.3" />
        <line x1="76" y1="136" x2="88" y2="136" stroke="#00d4ff" strokeWidth="0.7" opacity="0.3" />
        {/* Left arm */}
        <rect x="14" y="103" width="16" height="38" rx="4" fill="#0f0f0f" />
        {/* Right arm holding paper */}
        <rect x="90" y="103" width="16" height="38" rx="4" fill="#0f0f0f" />
        {/* IEEE badge */}
        <rect x="34" y="108" width="28" height="18" rx="2" fill="#00d4ff" fillOpacity="0.08" stroke="#00d4ff" strokeWidth="0.5" strokeOpacity="0.4" />
        <text x="48" y="120" textAnchor="middle" fill="#00d4ff" fontSize="5" fontFamily="JetBrains Mono" opacity="0.8">IEEE</text>
      </svg>
      <div className="research-char-label mono">ANALYST — ACTIVE</div>
      <div className="research-char-dot" />
    </div>
  );
}
