import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects } from '../../data/portfolioData';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Each project card animates in
      document.querySelectorAll('.project-scene').forEach((el, i) => {
        const isEven = i % 2 === 0;

        gsap.fromTo(el,
          {
            opacity: 0,
            x: isEven ? -100 : 100,
            rotateY: isEven ? 15 : -15,
          },
          {
            opacity: 1, x: 0, rotateY: 0, duration: 1.2, ease: 'power4.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 80%',
              end: 'top 40%',
              toggleActions: 'play none none reverse',
            }
          }
        );

        // Character moves when project in view
        const char = el.querySelector('.proj-char');
        if (char) {
          gsap.fromTo(char,
            { x: isEven ? -60 : 60, opacity: 0 },
            {
              x: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
              scrollTrigger: { trigger: el, start: 'top 70%' }
            }
          );
        }

        // Tech tags stagger
        const tags = el.querySelectorAll('.proj-tag');
        gsap.fromTo(tags,
          { opacity: 0, y: 10 },
          {
            opacity: 1, y: 0, stagger: 0.07, duration: 0.4,
            scrollTrigger: { trigger: el, start: 'top 65%' }
          }
        );

        // Progress bar
        const bar = el.querySelector('.proj-progress-fill');
        if (bar) {
          gsap.fromTo(bar,
            { scaleX: 0 },
            {
              scaleX: 1, duration: 1.5, ease: 'power2.out', transformOrigin: 'left center',
              scrollTrigger: { trigger: el, start: 'top 60%' }
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section projects-section" id="projects" ref={sectionRef}>
      <div className="container">
        <div className="projects-header">
          <span className="section-label">[ ACTIVE MISSIONS — PROJECT DOSSIERS ]</span>
          <h2 className="projects-heading display-text">
            THE<br /><span className="outline-text">HEISTS</span>
          </h2>
        </div>

        <div className="projects-list">
          {projects.map((proj, i) => (
            <div
              key={proj.id}
              className={`project-scene ${i % 2 === 0 ? 'proj-left' : 'proj-right'}`}
              style={{ '--proj-color': proj.color }}
            >
              {/* Number */}
              <div className="proj-number display-text">{proj.id}</div>

              {/* Card */}
              <div className="proj-card hacker-card">
                {/* Top bar */}
                <div className="proj-topbar mono">
                  <span className="proj-codename">{proj.codename}</span>
                  {proj.conference && (
                    <span className="status-tag status-active">{proj.conference}</span>
                  )}
                </div>

                {/* Content grid */}
                <div className="proj-content">
                  {/* Character silhouette */}
                  <div className="proj-char">
                    <MiniHacker color={proj.color} index={i} />
                  </div>

                  {/* Info */}
                  <div className="proj-info">
                    <div className="proj-subtitle mono">{proj.subtitle}</div>
                    <h3 className="proj-title">{proj.title}</h3>
                    <p className="proj-desc">{proj.description}</p>

                    <ul className="proj-bullets">
                      {proj.bullets.map((b, j) => (
                        <li key={j} className="proj-bullet mono">
                          <span className="bullet-arrow">›</span> {b}
                        </li>
                      ))}
                    </ul>

                    {/* Tech tags */}
                    <div className="proj-tags">
                      {proj.tech.map(t => (
                        <span key={t} className="proj-tag mono">{t}</span>
                      ))}
                    </div>

                    {/* Meta */}
                    <div className="proj-meta mono">
                      <span className="proj-date">{proj.date}</span>
                      {proj.conference && (
                        <span className="proj-conf">⬡ {proj.conference}</span>
                      )}
                    </div>

                    {/* Progress */}
                    <div className="proj-progress">
                      <div className="proj-progress-fill" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Mini animated hacker character per project
function MiniHacker({ color, index }) {
  const actions = ['🔍', '⚡', '🧬', '📊'];
  return (
    <div className="mini-hacker" style={{ '--char-color': color }}>
      <svg viewBox="0 0 80 120" width="80" height="120">
        <defs>
          <filter id={`glow-${index}`}>
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        {/* Body */}
        <rect x="20" y="55" width="40" height="50" rx="4" fill="#0f0f0f" stroke="#1a1a1a" />
        {/* Head */}
        <ellipse cx="40" cy="38" rx="18" ry="20" fill="#1a1414" />
        {/* Hood */}
        <path d="M22 40 Q15 25 30 12 Q40 6 50 12 Q65 25 58 40 Q50 48 40 50 Q30 48 22 40Z" fill="#111" />
        {/* Glowing eyes */}
        <ellipse cx="34" cy="38" rx="3.5" ry="3" fill={color} filter={`url(#glow-${index})`} opacity="0.9">
          <animate attributeName="opacity" values="0.9;0.4;0.9" dur="1.5s" repeatCount="indefinite" />
        </ellipse>
        <ellipse cx="46" cy="38" rx="3.5" ry="3" fill={color} filter={`url(#glow-${index})`} opacity="0.9">
          <animate attributeName="opacity" values="0.9;0.4;0.9" dur="1.5s" repeatCount="indefinite" />
        </ellipse>
        {/* Arms */}
        <rect x="8" y="58" width="12" height="30" rx="3" fill="#0f0f0f" />
        <rect x="60" y="58" width="12" height="30" rx="3" fill="#0f0f0f" />
        {/* Laptop */}
        <rect x="14" y="86" width="52" height="18" rx="2" fill="#0a0a0a" stroke={color} strokeWidth="0.5" strokeOpacity="0.5" />
        <rect x="16" y="88" width="48" height="14" rx="1" fill={color} fillOpacity="0.06" />
        <line x1="18" y1="91" x2="36" y2="91" stroke={color} strokeWidth="0.8" opacity="0.7" />
        <line x1="18" y1="94" x2="52" y2="94" stroke={color} strokeWidth="0.8" opacity="0.5" />
        <line x1="18" y1="97" x2="44" y2="97" stroke={color} strokeWidth="0.8" opacity="0.4" />
      </svg>
      <div className="mini-hacker-action">{actions[index % actions.length]}</div>
    </div>
  );
}
