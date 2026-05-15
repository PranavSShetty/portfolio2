import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { skills } from '../../data/portfolioData';
import './Skills.css';

gsap.registerPlugin(ScrollTrigger);

const SKILL_GROUPS = [
  { key: 'languages', label: 'Languages', color: '#00ff41', icon: '{ }' },
  { key: 'frameworks', label: 'Frameworks', color: '#00d4ff', icon: '⚡' },
  { key: 'aiml', label: 'AI / ML Arsenal', color: '#e63946', icon: '🧠' },
  { key: 'tools', label: 'Tools & Infra', color: '#f4a261', icon: '⚙' },
];

export default function Skills() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const [activeGroup, setActiveGroup] = useState('languages');
  const [scanningSkill, setScanningSkill] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.skill-tab',
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, stagger: 0.1, duration: 0.6, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' }
        }
      );

      gsap.fromTo('.skill-pill',
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1, scale: 1, stagger: 0.04, duration: 0.4, ease: 'back.out(1.5)',
          scrollTrigger: { trigger: gridRef.current, start: 'top 75%' }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [activeGroup]);

  const handleScan = (skill) => {
    setScanningSkill(skill);
    setTimeout(() => setScanningSkill(null), 1500);
  };

  const activeData = SKILL_GROUPS.find(g => g.key === activeGroup);
  const activeSkills = skills[activeGroup] || [];

  return (
    <section className="section skills-section" id="skills" ref={sectionRef}>
      {/* BG grid */}
      <div className="skills-grid-bg" />

      <div className="container">
        <div className="skills-header">
          <span className="section-label">[ OPERATIVE ARSENAL — SKILL DATABASE ]</span>
          <h2 className="skills-heading display-text">
            WEAPONS<br /><span className="outline-text">LOADOUT</span>
          </h2>
        </div>

        {/* Tabs */}
        <div className="skill-tabs">
          {SKILL_GROUPS.map(g => (
            <button
              key={g.key}
              className={`skill-tab mono ${activeGroup === g.key ? 'skill-tab--active' : ''}`}
              style={{ '--tab-color': g.color }}
              onClick={() => setActiveGroup(g.key)}
            >
              <span className="tab-icon">{g.icon}</span>
              {g.label}
              <span className="tab-count">×{skills[g.key]?.length}</span>
            </button>
          ))}
        </div>

        {/* Skill pills */}
        <div className="skill-pills" ref={gridRef}>
          {activeSkills.map((skill, i) => (
            <button
              key={skill}
              className={`skill-pill mono ${scanningSkill === skill ? 'scanning' : ''}`}
              style={{
                '--pill-color': activeData.color,
                '--delay': `${i * 0.04}s`,
              }}
              onClick={() => handleScan(skill)}
            >
              <span className="pill-idx">{String(i + 1).padStart(2, '0')}</span>
              {skill}
              <span className="pill-scan-bar" />
            </button>
          ))}
        </div>

        {/* Scanning overlay */}
        {scanningSkill && (
          <div className="scan-overlay mono">
            <div className="scan-box">
              <div className="scan-line-anim" />
              <div className="scan-label">ANALYZING: {scanningSkill.toUpperCase()}</div>
              <div className="scan-bar-wrap">
                <div className="scan-progress" style={{ '--col': activeData.color }} />
              </div>
              <div className="scan-result">PROFICIENCY: CONFIRMED ✓</div>
            </div>
          </div>
        )}

        {/* Radar visualization */}
        <div className="skills-radar">
          <svg viewBox="-110 -110 220 220" width="220" height="220" className="radar-svg">
            {[1, 2, 3, 4].map(r => (
              <polygon
                key={r}
                points={[0,1,2,3,4,5].map(i => {
                  const angle = (i * 60 - 90) * Math.PI / 180;
                  const rad = r * 25;
                  return `${rad * Math.cos(angle)},${rad * Math.sin(angle)}`;
                }).join(' ')}
                fill="none"
                stroke="rgba(0,255,65,0.12)"
                strokeWidth="0.5"
              />
            ))}
            {[0,1,2,3,4,5].map(i => {
              const angle = (i * 60 - 90) * Math.PI / 180;
              return <line key={i} x1="0" y1="0" x2={100 * Math.cos(angle)} y2={100 * Math.sin(angle)} stroke="rgba(0,255,65,0.1)" strokeWidth="0.5" />;
            })}
            <polygon
              points="0,-80 69,-40 69,40 0,70 -69,40 -69,-40"
              fill="rgba(0,255,65,0.07)"
              stroke="var(--green)"
              strokeWidth="1"
            />
            {['Python', 'AI/ML', 'Security', 'Frontend', 'Cloud', 'DB'].map((label, i) => {
              const angle = (i * 60 - 90) * Math.PI / 180;
              return (
                <text key={label} x={105 * Math.cos(angle)} y={105 * Math.sin(angle)} fill="rgba(0,255,65,0.6)" fontSize="7" fontFamily="JetBrains Mono" textAnchor="middle" dominantBaseline="middle">
                  {label}
                </text>
              );
            })}
          </svg>
          <div className="radar-label mono">SKILL RADAR — ACTIVE</div>
        </div>
      </div>
    </section>
  );
}
