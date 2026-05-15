import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personal } from '../../data/portfolioData';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

const COMMANDS = {
  help: {
    output: [
      '  Available commands:',
      '  ├── contact   — Get contact information',
      '  ├── hire      — How to hire Pranav',
      '  ├── social    — Social media links',
      '  ├── skills    — Tech stack summary',
      '  ├── mission   — Current objectives',
      '  └── clear     — Clear terminal',
    ]
  },
  contact: {
    output: [
      '  📧 Email    : pranavshetty15@gmail.com',
      '  📱 Phone    : +91 9902266860',
      '  📍 Location : Mangaluru, Karnataka, India',
    ]
  },
  hire: {
    output: [
      '  [HIRING PROTOCOL INITIATED]',
      '',
      '  Pranav is open to:',
      '  ├── Full-time SWE / AI / ML roles',
      '  ├── Research internships (AI / Security)',
      '  ├── Freelance ML/AI project work',
      '  └── Collaborations on research papers',
      '',
      '  → Send message to: pranavshetty15@gmail.com',
      '  → LinkedIn: linkedin.com/in/pranav-s-shetty-b69308260',
    ]
  },
  social: {
    output: [
      '  🔗 LinkedIn : linkedin.com/in/pranav-s-shetty-b69308260',
      '  🐙 GitHub   : github.com/PranavSShetty',
      '  📧 Email    : pranavshetty15@gmail.com',
    ]
  },
  skills: {
    output: [
      '  LANGUAGES  : Python, JavaScript, TypeScript, Java, SQL',
      '  FRAMEWORKS : TensorFlow, PyTorch, React, Node.js',
      '  AI/ML      : GANs, Transformers, LLMs, CNNs, GNNs',
      '  TOOLS      : Docker, AWS, Azure, Git, Kali Linux',
    ]
  },
  mission: {
    output: [
      '  [CURRENT OBJECTIVES]',
      '',
      '  ✓ B.E. CSE @ Sahyadri (2022-2026)',
      '  ✓ Cybersecurity Intern @ Torsecure Cyber LLP',
      '  ✓ 3 Research Papers Published',
      '  → Seeking AI/ML Research or SWE opportunities',
      '  → Building next-gen AI systems',
    ]
  },
};

const BOOT_MSG = [
  'Establishing secure connection...',
  'Encrypting channel... [AES-256]',
  'Terminal ready. Type "help" to begin.',
];

export default function Contact() {
  const sectionRef = useRef(null);
  const inputRef = useRef(null);
  const termBodyRef = useRef(null);
  const [history, setHistory] = useState([]);
  const [input, setInput] = useState('');
  const [booted, setBooted] = useState(false);
  const [bootIndex, setBootIndex] = useState(0);

  // Boot sequence
  useEffect(() => {
    if (bootIndex < BOOT_MSG.length) {
      const t = setTimeout(() => {
        setHistory(h => [...h, { type: 'system', text: BOOT_MSG[bootIndex] }]);
        setBootIndex(i => i + 1);
      }, bootIndex * 500 + 500);
      return () => clearTimeout(t);
    } else {
      setBooted(true);
    }
  }, [bootIndex]);

  // Auto-scroll terminal
  useEffect(() => {
    if (termBodyRef.current) {
      termBodyRef.current.scrollTop = termBodyRef.current.scrollHeight;
    }
  }, [history]);

  // GSAP entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.contact-terminal',
        { opacity: 0, y: 60 },
        {
          opacity: 1, y: 0, duration: 1, ease: 'power4.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' }
        }
      );

      gsap.fromTo('.contact-char',
        { opacity: 0, x: 80 },
        {
          opacity: 1, x: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 65%' }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCommand = (cmd) => {
    const trimmed = cmd.trim().toLowerCase();

    setHistory(h => [...h, { type: 'input', text: cmd }]);

    if (trimmed === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    if (trimmed === '') {
      setInput('');
      return;
    }

    const result = COMMANDS[trimmed];
    if (result) {
      result.output.forEach((line, i) => {
        setTimeout(() => {
          setHistory(h => [...h, { type: 'output', text: line }]);
        }, i * 60);
      });
    } else {
      setHistory(h => [...h, {
        type: 'error',
        text: `Command not found: "${trimmed}". Type "help" for available commands.`
      }]);
    }

    setInput('');
  };

  return (
    <section className="section contact-section" id="contact" ref={sectionRef}>
      {/* Red scan overlay */}
      <div className="contact-scan" />

      <div className="container">
        <div className="contact-header">
          <span className="section-label">[ ESTABLISH CONNECTION — SECURE CHANNEL ]</span>
          <h2 className="contact-heading display-text">
            MAKE<br /><span className="outline-text">CONTACT</span>
          </h2>
        </div>

        <div className="contact-layout">
          {/* Terminal */}
          <div className="contact-terminal">
            {/* Topbar */}
            <div className="ct-topbar">
              <div className="ct-dots">
                <span className="terminal-dot red" />
                <span className="terminal-dot yellow" />
                <span className="terminal-dot green" />
              </div>
              <span className="ct-title mono">pranav@secure-shell:~$</span>
              <div className="ct-status">
                <span className="ct-status-dot" />
                <span className="mono" style={{ fontSize: '0.58rem', color: 'var(--green)' }}>ENCRYPTED</span>
              </div>
            </div>

            {/* Body */}
            <div className="ct-body mono" ref={termBodyRef}>
              {/* ASCII header */}
              <div className="ct-ascii">
                <pre className="ascii-art">
{`
  ██████╗  ██████╗ ███╗   ██╗███╗   ██╗███████╗ ██████╗████████╗
 ██╔════╝ ██╔═══██╗████╗  ██║████╗  ██║██╔════╝██╔════╝╚══██╔══╝
 ██║      ██║   ██║██╔██╗ ██║██╔██╗ ██║█████╗  ██║        ██║   
 ██║      ██║   ██║██║╚██╗██║██║╚██╗██║██╔══╝  ██║        ██║   
 ╚██████╗ ╚██████╔╝██║ ╚████║██║ ╚████║███████╗╚██████╗   ██║   
  ╚═════╝  ╚═════╝ ╚═╝  ╚═══╝╚═╝  ╚═══╝╚══════╝ ╚═════╝   ╚═╝   
`}
                </pre>
                <p className="ascii-sub">PRANAV S SHETTY — SECURE TERMINAL v2.0.1</p>
              </div>

              {/* History */}
              {history.map((entry, i) => (
                <div key={i} className={`ct-line ct-line--${entry.type}`}>
                  {entry.type === 'input' && <span className="ct-prompt">pranav@secure:~$ </span>}
                  <span>{entry.text}</span>
                </div>
              ))}

              {/* Input row */}
              {booted && (
                <div className="ct-input-row">
                  <span className="ct-prompt">pranav@secure:~$ </span>
                  <input
                    ref={inputRef}
                    className="ct-input"
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') handleCommand(input); }}
                    autoFocus
                    spellCheck={false}
                    autoComplete="off"
                  />
                  <span className="ct-cursor" />
                </div>
              )}
            </div>

            {/* Quick commands */}
            <div className="ct-quickcmds mono">
              {Object.keys(COMMANDS).map(cmd => (
                <button
                  key={cmd}
                  className="ct-quickbtn"
                  onClick={() => handleCommand(cmd)}
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>

          {/* Right side */}
          <div className="contact-char">
            <ContactChar />
            <div className="contact-links">
              {[
                { icon: '🔗', label: 'LinkedIn', val: 'pranav-s-shetty-b69308260', href: personal.linkedin },
                { icon: '🐙', label: 'GitHub', val: 'PranavSShetty', href: personal.github },
                { icon: '📧', label: 'Email', val: 'pranavshetty15@gmail.com', href: `mailto:${personal.email}` },
              ].map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-link hacker-card mono"
                >
                  <span className="link-icon">{link.icon}</span>
                  <div>
                    <div className="link-label">{link.label}</div>
                    <div className="link-val">{link.val}</div>
                  </div>
                  <span className="link-arrow">→</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="contact-footer mono">
        <div className="footer-line" />
        <div className="footer-text">
          <span>© 2026 PRANAV S SHETTY</span>
          <span style={{ color: 'var(--gray)' }}>|</span>
          <span style={{ color: 'var(--green)' }}>BUILT WITH REACT + GSAP + THREE.JS</span>
          <span style={{ color: 'var(--gray)' }}>|</span>
          <span>ALL SYSTEMS OPERATIONAL</span>
        </div>
      </div>
    </section>
  );
}

function ContactChar() {
  return (
    <div className="contact-char-wrap">
      <svg viewBox="0 0 120 180" width="120" height="180">
        <defs>
          <filter id="contactGlow">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        {/* Body */}
        <rect x="28" y="90" width="64" height="72" rx="5" fill="#0f0f0f" stroke="#1a1a1a" />
        {/* Head */}
        <ellipse cx="60" cy="65" rx="26" ry="27" fill="#1a1414" />
        {/* Hood */}
        <path d="M34 72 Q24 48 42 28 Q60 14 78 28 Q96 48 86 72 Q75 82 60 84 Q45 82 34 72Z" fill="#111" />
        {/* Eyes — red (for contact section) */}
        <ellipse cx="52" cy="65" rx="4" ry="3.5" fill="#e63946" filter="url(#contactGlow)" opacity="0.9">
          <animate attributeName="opacity" values="0.9;0.3;0.9" dur="2s" repeatCount="indefinite" />
        </ellipse>
        <ellipse cx="68" cy="65" rx="4" ry="3.5" fill="#e63946" filter="url(#contactGlow)" opacity="0.9">
          <animate attributeName="opacity" values="0.9;0.3;0.9" dur="2s" repeatCount="indefinite" />
        </ellipse>
        {/* Phone */}
        <rect x="76" y="95" width="22" height="36" rx="3" fill="#111" stroke="#e63946" strokeWidth="0.6" strokeOpacity="0.5" />
        <rect x="78" y="99" width="18" height="26" rx="1" fill="#0a0a0a" />
        <line x1="80" y1="103" x2="94" y2="103" stroke="#e63946" strokeWidth="0.8" opacity="0.6" />
        <line x1="80" y1="107" x2="94" y2="107" stroke="#e63946" strokeWidth="0.7" opacity="0.4" />
        <rect x="84" y="130" width="6" height="2" rx="1" fill="#e63946" fillOpacity="0.4" />
        {/* Arms */}
        <rect x="12" y="93" width="16" height="35" rx="4" fill="#0f0f0f" />
        <rect x="92" y="93" width="16" height="35" rx="4" fill="#0f0f0f" />
      </svg>
      <div className="contact-char-label mono">AWAITING CONNECTION...</div>
      <div className="contact-char-ping" />
    </div>
  );
}
