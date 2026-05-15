import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { experience } from '../../../data/portfolioData';
import './ExperienceTimeline.css';

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceTimeline() {
  const containerRef = useRef(null);
  
  useEffect(() => {
    // Animate timeline nodes as they scroll into view
    const nodes = gsap.utils.toArray('.et-node');
    
    nodes.forEach((node) => {
      gsap.fromTo(node, 
        { opacity: 0, y: 50 },
        {
          opacity: 1, 
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: node,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );
    });

  }, []);

  return (
    <section className="experience-scene" id="experience" ref={containerRef}>
      <div className="et-header">
         <h2 className="et-title">MY CAREER & EXPERIENCE</h2>
      </div>

      <div className="et-timeline-wrapper">
         <div className="et-line"></div>
         
         {experience.map((exp, idx) => (
            <div key={idx} className="et-node">
               {/* Left side: Role & Company & Year */}
               <div className="et-left">
                  <div className="et-left-info">
                     <h3 className="et-role">{exp.role}</h3>
                     <div className="et-company">{exp.company}</div>
                  </div>
                  <div className="et-year">{exp.date.split('–')[0].trim()}</div>
               </div>

               {/* Center: Glow Dot */}
               <div className="et-center">
                  <div className="et-dot-wrapper">
                     <div className="et-dot"></div>
                     <div className="et-dot-glow"></div>
                  </div>
               </div>

               {/* Right side: Description */}
               <div className="et-right">
                  <p className="et-desc">
                     {exp.bullets.join('. ')}.
                  </p>
               </div>
            </div>
         ))}
         
         {/* Dummy entry */}
         <div className="et-node">
            <div className="et-left">
               <div className="et-left-info">
                  <h3 className="et-role">B.E. Computer Science</h3>
                  <div className="et-company">Sahyadri College of Engineering</div>
               </div>
               <div className="et-year">2022</div>
            </div>
            <div className="et-center">
               <div className="et-dot-wrapper">
                  <div className="et-dot" style={{background: 'var(--blue)'}}></div>
                  <div className="et-dot-glow" style={{background: 'var(--blue)'}}></div>
               </div>
            </div>
            <div className="et-right">
               <p className="et-desc">
                  Started formal education in Computer Science. Focus on algorithms, data structures, full-stack web development, and artificial intelligence fundamentals.
               </p>
            </div>
         </div>

      </div>
    </section>
  );
}
