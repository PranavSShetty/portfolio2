import { skills } from '../../../data/portfolioData';

export default function SkillsScene() {
  return (
    <section className="scene" id="scene-skills" style={{ width: '120vw' }}>
      <div className="scene-bg skills-scene-bg" />
      <div className="scene-floor-grid" />
      
      <div className="skills-scene-layout">
         {Object.entries(skills).map(([category, items], idx) => (
            <div key={category} className="skills-category">
               <div className="sc-cat-header">
                  {`0${idx+1} // ${category.toUpperCase()}`}
               </div>
               <div className="sc-cat-pills">
                  {items.map(skill => (
                     <div key={skill} className="sc-pill">
                        {skill}
                     </div>
                  ))}
               </div>
            </div>
         ))}
      </div>
    </section>
  );
}
