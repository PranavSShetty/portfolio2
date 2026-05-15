import { experience } from '../../../data/portfolioData';

export default function ExperienceScene() {
  return (
    <section className="scene" id="scene-experience" style={{ width: '100vw' }}>
      <div className="scene-bg about-scene-bg" />
      <div className="scene-floor-grid" />
      
      <div className="exp-scene-layout">
         
         <div className="exp-timeline-scene">
            <div className="scene-label mono">[ CAREER TIMELINE ]</div>
            
            {experience.map((exp, i) => (
               <div key={i} className="exp-entry-s">
                  <div className="exp-role-s">{exp.role}</div>
                  <div className="exp-co-s">{exp.company}</div>
                  <div className="exp-date-s">{exp.date}</div>
                  <div className="exp-bullet-s">{exp.description}</div>
               </div>
            ))}
         </div>
         
         <div className="exp-edu-panel">
            <div className="scene-label mono" style={{ color: 'var(--blue)' }}>[ EDUCATION & CERTS ]</div>
            <div className="exp-degree">B.E. Computer Science</div>
            <div className="exp-college">Sahyadri College of Engineering & Management</div>
            <div className="exp-date-s">2022 - 2026</div>
            
            <div className="exp-certs">
               <div className="exp-cert"><span>&gt;</span> AWS Academy Cloud Foundations</div>
               <div className="exp-cert"><span>&gt;</span> Infosys Springboard - Python & AI</div>
               <div className="exp-cert"><span>&gt;</span> Torsecure Cybersecurity Training</div>
            </div>
         </div>
         
      </div>
    </section>
  );
}
