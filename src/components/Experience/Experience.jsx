import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { experience, certifications } from '../../data/portfolioData';
import './Experience.css';

gsap.registerPlugin(ScrollTrigger);

const LOG_LINES = [
  '> SYSTEM: Operative registry loaded',
  '> AUTH: Credentials verified',
  '> LOADING: Work history from secure vault...',
];

export default function Experience() {
  const sectionRef = useRef(null);
  const logRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.exp-log-line',
        { opacity: 0, x: -20 },
        {
          opacity: 1, x: 0, stagger: 0.15, duration: 0.5, ease: 'power2.out',
          scrollTrigger: { trigger: logRef.current, start: 'top 80%' }
        }
      );

      gsap.fromTo('.exp-entry',
        { opacity: 0, x: -60 },
        {
          opacity: 1, x: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: '.exp-entry', start: 'top 75%' }
        }
      );

      gsap.fromTo('.cert-card',
        { opacity: 0, y: 30, scale: 0.95 },
        {
          opacity: 1, y: 0, scale: 1, stagger: 0.12, duration: 0.5, ease: 'back.out(1.5)',
          scrollTrigger: { trigger: '.certs-grid', start: 'top 80%' }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section experience-section" id="experience" ref={sectionRef}>
      <div className="container">
        <div className="exp-header">
          <span className="section-label">[ OPERATIVE LOG — FIELD DEPLOYMENTS ]</span>
          <h2 className="exp-heading display-text">
            MISSION<br /><span className="outline-text">HISTORY</span>
          </h2>
        </div>

        {/* Boot log */}
        <div className="exp-log mono" ref={logRef}>
          {LOG_LINES.map((line, i) => (
            <div key={i} className="exp-log-line">{line}</div>
          ))}
        </div>

        {/* Timeline */}
        <div className="exp-timeline">
          <div className="timeline-line" />

          {experience.map((job, i) => (
            <div key={i} className="exp-entry">
              <div className="entry-dot" />
              <div className="entry-card hacker-card">
                {/* Topbar */}
                <div className="entry-topbar mono">
                  <div className="entry-dates">
                    <span className="date-badge">{job.date}</span>
                  </div>
                  <span className={`status-tag ${job.type === 'ACTIVE OPERATIVE' ? 'status-active' : 'status-complete'}`}>
                    {job.type}
                  </span>
                </div>

                <div className="entry-body">
                  <div className="entry-company mono">{job.company}</div>
                  <h3 className="entry-role">{job.role}</h3>
                  <div className="entry-location mono">📍 {job.location}</div>

                  <ul className="entry-bullets">
                    {job.bullets.map((b, j) => (
                      <li key={j} className="entry-bullet mono">
                        <span style={{ color: 'var(--green)' }}>›</span> {b}
                      </li>
                    ))}
                  </ul>

                  {/* Active indicator */}
                  {job.type === 'ACTIVE OPERATIVE' && (
                    <div className="entry-active-bar">
                      <div className="active-bar-fill" />
                      <span className="mono" style={{ fontSize: '0.58rem', color: 'var(--green)' }}>
                        MISSION IN PROGRESS
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Education */}
        <div className="education-block">
          <div className="edu-label section-label">[ TRAINING GROUND ]</div>
          <div className="edu-card hacker-card">
            <div className="edu-content">
              <div className="edu-degree display-text">B.E. COMPUTER SCIENCE ENGINEERING</div>
              <div className="edu-college mono">Sahyadri College of Engineering & Management</div>
              <div className="edu-meta mono">
                <span>📍 Mangaluru, India</span>
                <span>📅 Nov 2022 – Present</span>
              </div>
            </div>
            <div className="edu-badge">CSE</div>
          </div>
        </div>

        {/* Certifications */}
        <div className="certs-section">
          <div className="certs-label section-label">[ SKILL CERTIFICATIONS ]</div>
          <div className="certs-grid">
            {certifications.map((c, i) => (
              <div key={i} className="cert-card hacker-card mono">
                <div className="cert-icon">🎖</div>
                <div className="cert-name">{c.name}</div>
                <div className="cert-issuer">{c.issuer}</div>
                <div className="cert-date">{c.date}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
