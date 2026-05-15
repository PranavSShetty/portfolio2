import { projects } from '../../../data/portfolioData';

export default function ProjectsScene() {
  return (
    <section className="scene" id="scene-projects">
      {/* No floor grid here to give it a "deep space tunnel" feel */}
      
      <div className="projects-scene-track">
         {projects.map((proj, i) => (
            <div key={proj.id} className="proj-scene-panel" style={{ '--proj-col': i%2===0 ? 'var(--green)' : 'var(--blue)' }}>
               <div className="proj-num">0{i+1}</div>
               <div className="proj-code">OP: {proj.title.split(' ')[0].toUpperCase()}</div>
               
               {proj.conference && (
                  <div className="proj-conf">
                     <span style={{ fontSize: '0.6rem', color: '#111', background: 'var(--proj-col)', padding: '2px 6px', fontFamily: 'var(--font-mono)' }}>
                        {proj.conference}
                     </span>
                  </div>
               )}
               
               <h3 className="proj-title">{proj.title}</h3>
               <p className="proj-desc">{proj.description}</p>
               
               <div className="proj-tags">
                  {proj.tags?.map(tag => (
                     <span key={tag} className="proj-tag">{tag}</span>
                  ))}
               </div>
            </div>
         ))}
      </div>
    </section>
  );
}
