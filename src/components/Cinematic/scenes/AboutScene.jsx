import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { personal } from '../../../data/portfolioData';

export default function AboutScene() {
  const contentRef = useRef(null);
  const termBodyRef = useRef(null);
  const [stamp, setStamp] = useState(false);

  useEffect(() => {
    // Reveal content when in view
    gsap.fromTo(contentRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0, duration: 1,
        scrollTrigger: {
          trigger: '#scene-about',
          start: 'left center', // since we are scrolling horizontally
          containerAnimation: gsap.getById('hScroll'), // need to bind to the horizontal scroll if possible, but actually we will just use basic intersection observer or let the scroll trigger work if configured properly in CinematicLayout
        }
      }
    );
    
    // Simulate typing in terminal
    const timer = setTimeout(() => {
       if (termBodyRef.current) {
          termBodyRef.current.innerHTML += '<br/><span class="aterm-out">Loading identity matrix...</span>';
          setTimeout(() => {
             termBodyRef.current.innerHTML += '<br/><span class="aterm-out">[OK] PRANAV S SHETTY profile loaded.</span>';
             setStamp(true);
          }, 800);
       }
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="scene" id="scene-about" style={{ width: '100vw' }}>
      <div className="scene-bg about-scene-bg" />
      <div className="scene-floor-grid" />
      
      <div className="about-scene-layout" ref={contentRef}>
        
        {/* Left: Bio / File */}
        <div className="about-file">
          <div className="file-header">
            <span>CLASSIFIED DOSSIER</span>
            <span>ID: PSS-2026</span>
          </div>
          
          <div className="file-rows">
            <div className="file-row">
              <span className="fr-key">NAME</span>
              <span className="fr-val">Pranav S Shetty</span>
            </div>
            <div className="file-row">
              <span className="fr-key">ROLE</span>
              <span className="fr-val fr-green">AI Researcher & Sec Operative</span>
            </div>
            <div className="file-row">
              <span className="fr-key">BASE</span>
              <span className="fr-val">Mangaluru, India</span>
            </div>
            <div className="file-row">
              <span className="fr-key">STATUS</span>
              <span className="fr-val fr-green">ACTIVE SEEKING OPPORTUNITIES</span>
            </div>
            <div className="file-row" style={{ marginTop: '10px', border: 'none' }}>
               <span className="fr-key">BIO</span>
               <span className="fr-val" style={{ lineHeight: 1.5 }}>
                 {personal.about}
               </span>
            </div>
          </div>
          
          {stamp && (
            <div style={{
              position: 'absolute', top: '50%', right: '20%', transform: 'rotate(-15deg) translateY(-50%)',
              color: 'var(--red)', border: '3px solid var(--red)', padding: '5px 15px',
              fontFamily: 'var(--font-display)', fontSize: '2.5rem', letterSpacing: '5px',
              opacity: 0.8, pointerEvents: 'none',
              animation: 'stampDown 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards'
            }}>
              DECLASSIFIED
            </div>
          )}
        </div>

        {/* Right: Terminal Stats */}
        <div className="about-terminal">
          <div className="aterm-bar">
            <div className="aterm-dot" style={{ background: 'var(--red)' }}/>
            <div className="aterm-dot" style={{ background: 'var(--yellow)' }}/>
            <div className="aterm-dot" style={{ background: 'var(--green)' }}/>
            <span className="aterm-title">stats.sh</span>
          </div>
          <div className="aterm-body" ref={termBodyRef}>
             <span className="aterm-cmd">$ ./fetch_stats --target PSS</span>
             <br/>
             <span className="aterm-out">Analyzing target...</span>
          </div>
        </div>

      </div>
      
      <style>{`
        @keyframes stampDown {
           0% { transform: scale(3) rotate(-15deg) translateY(-50%); opacity: 0; }
           100% { transform: scale(1) rotate(-15deg) translateY(-50%); opacity: 0.8; }
        }
      `}</style>
    </section>
  );
}
