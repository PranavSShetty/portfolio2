import { useEffect } from 'react';
import Lenis from 'lenis';
import './styles/globals.css';
import Navbar from './components/Navbar/Navbar';

// Sections
import HeroScene from './components/Cinematic/scenes/HeroScene';
import AboutScene from './components/Cinematic/scenes/AboutScene';
import Skills3D from './components/Cinematic/scenes/Skills3D'; 
import ProjectsScene from './components/Cinematic/scenes/ProjectsScene';
import ExperienceTimeline from './components/Cinematic/scenes/ExperienceTimeline';
import ContactScene from './components/Cinematic/scenes/ContactScene';

import CustomCursor from './components/shared/CustomCursor';
import GlobalBackground from './components/Cinematic/GlobalBackground';

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <GlobalBackground />
      <div className="scanlines" aria-hidden="true" />
      <div className="noise" aria-hidden="true" />
      <CustomCursor />

      <Navbar />

      <main className="vertical-cinematic-flow">
         <HeroScene />
         <AboutScene />
         <div id="skills-section">
            <Skills3D />
         </div>
         <ProjectsScene />
         <ExperienceTimeline />
         <ContactScene />
      </main>
    </>
  );
}
