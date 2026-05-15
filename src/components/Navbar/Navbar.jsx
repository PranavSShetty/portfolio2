import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './Navbar.css';

const NAV_ITEMS = [
  { label: 'Home', id: 'scene-hero' },
  { label: 'Profile', id: 'about-scene' },
  { label: 'Arsenal', id: 'skills-section' },
  { label: 'Missions', id: 'scene-projects' },
  { label: 'Ops Log', id: 'experience-scene' },
  { label: 'Connect', id: 'contact-scene' },
];

export default function Navbar() {
  const navRef = useRef(null);
  const [active, setActive] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    gsap.fromTo(navRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.5 }
    );

    const onScroll = () => {
      setScrolled(window.scrollY > 50);

      // Update active section
      const sections = NAV_ITEMS.map(n => document.getElementById(n.id));
      const scrollPos = window.scrollY + 200;

      sections.forEach((sec, i) => {
        if (sec && scrollPos >= sec.offsetTop) {
          setActive(NAV_ITEMS[i].id);
        }
      });
    };

    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} ref={navRef}>
      <div className="nav-logo mono" onClick={() => scrollTo('scene-hero')}>
        <span className="logo-bracket">[</span>
        <span className="logo-text">PSS</span>
        <span className="logo-bracket">]</span>
        <span className="logo-dot" />
      </div>

      <ul className="nav-links">
        {NAV_ITEMS.map(item => (
          <li key={item.id}>
            <button
              className={`nav-link mono ${active === item.id ? 'nav-link--active' : ''}`}
              onClick={() => scrollTo(item.id)}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>

      <a
        href="mailto:pranavshetty15@gmail.com"
        className="nav-cta btn-terminal"
      >
        <span>Hire Me</span>
      </a>

      <button
        className={`nav-hamburger ${menuOpen ? 'open' : ''}`}
        onClick={() => setMenuOpen(o => !o)}
      >
        <span /><span /><span />
      </button>

      {menuOpen && (
        <div className="nav-mobile">
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              className="nav-mobile-link mono"
              onClick={() => scrollTo(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
