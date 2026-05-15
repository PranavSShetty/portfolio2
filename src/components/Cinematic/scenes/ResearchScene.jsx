import { research } from '../../../data/portfolioData';

export default function ResearchScene() {
  return (
    <section className="scene" id="scene-research" style={{ width: '100vw' }}>
      <div className="scene-bg research-scene-bg" />
      <div className="scene-floor-grid" />
      
      <div className="research-scene-layout">
         <div className="rdossier">
            {research.map((paper, i) => (
               <div key={i} className="rdossier-card">
                  <div className="rdoss-top">
                     <span className="rdoss-id">DOC-{2026 - i}</span>
                     <span>STATUS: PUBLISHED</span>
                  </div>
                  <div className="rdoss-body">
                     <div className="rdoss-conf">{paper.conference}</div>
                     <div className="rdoss-title">{paper.title}</div>
                     <div className="rdoss-abstract">"{paper.description}"</div>
                  </div>
               </div>
            ))}
         </div>
      </div>
    </section>
  );
}
