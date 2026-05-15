import { useState, useRef } from 'react';
import { personal } from '../../../data/portfolioData';

const COMMANDS = {
  help: [
    'Available commands:',
    '├── contact   — Get contact info',
    '├── social    — Social links',
    '└── clear     — Clear terminal',
  ],
  contact: [
    `📧 Email : ${personal.email}`,
    `📱 Phone : +91 9902266860`,
    `📍 Loc   : Mangaluru, India`,
  ],
  social: [
    `🔗 LinkedIn : ${personal.linkedin.split('/').pop()}`,
    `🐙 GitHub   : ${personal.github.split('/').pop()}`,
  ]
};

export default function ContactScene() {
  const [history, setHistory] = useState([
     { type: 'sys', text: 'Establishing secure connection...' },
     { type: 'sys', text: 'Terminal ready. Type "help".' }
  ]);
  const [input, setInput] = useState('');
  const termBodyRef = useRef(null);

  const handleCommand = (cmd) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;
    
    setHistory(h => [...h, { type: 'in', text: cmd }]);
    
    if (trimmed === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }
    
    const out = COMMANDS[trimmed];
    if (out) {
       out.forEach((line, i) => {
          setTimeout(() => setHistory(h => [...h, { type: 'out', text: line }]), i * 80);
       });
    } else {
       setHistory(h => [...h, { type: 'err', text: `Command not found: ${trimmed}` }]);
    }
    setInput('');
    setTimeout(() => {
       if (termBodyRef.current) termBodyRef.current.scrollTop = termBodyRef.current.scrollHeight;
    }, 100);
  };

  return (
    <section className="scene" id="scene-contact" style={{ width: '100vw' }}>
      <div className="scene-bg contact-scene-bg" />
      <div className="scene-floor-grid" style={{
         backgroundImage: 'linear-gradient(rgba(230,57,70,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(230,57,70,0.04) 1px, transparent 1px)'
      }} />
      
      <div className="contact-scene-layout">
         
         <div className="contact-terminal-wrap">
            <div className="ct-tb">
               <div className="ct-tb-dots">
                  <span className="aterm-dot" style={{background:'var(--red)'}}/>
                  <span className="aterm-dot" style={{background:'var(--yellow)'}}/>
                  <span className="aterm-dot" style={{background:'var(--green)'}}/>
               </div>
               <span className="ct-tb-title">pranav@secure-shell</span>
               <div className="ct-tb-enc">
                  <span className="ct-tb-enc-dot" /> ENCRYPTED
               </div>
            </div>
            
            <div className="ct-body-wrap" ref={termBodyRef}>
               {history.map((e, i) => (
                  <div key={i} className={`ct-line-${e.type}`}>
                     {e.type === 'in' && <span className="ct-prompt">pranav@~$&nbsp;</span>}
                     {e.text}
                  </div>
               ))}
               <div className="ct-input-row">
                  <span className="ct-prompt">pranav@~$&nbsp;</span>
                  <input
                     className="ct-inp"
                     value={input}
                     onChange={e => setInput(e.target.value)}
                     onKeyDown={e => e.key === 'Enter' && handleCommand(input)}
                     spellCheck={false}
                     autoComplete="off"
                  />
                  <span className="ct-blinker" />
               </div>
            </div>
            
            <div className="ct-quickrow">
               {['help', 'contact', 'social', 'clear'].map(c => (
                  <button key={c} className="ct-qbtn" onClick={() => handleCommand(c)}>{c}</button>
               ))}
            </div>
         </div>
         
         <div className="contact-links-panel">
            <div className="scene-label mono" style={{color:'var(--red)'}}>[ DIRECT ACCESS ]</div>
            <a href={personal.linkedin} target="_blank" rel="noreferrer" className="cl-link">
               <span className="cl-icon">🔗</span>
               <div>
                  <div className="cl-lbl">LinkedIn</div>
                  <div className="cl-val">Connect for Roles</div>
               </div>
               <span className="cl-arr">→</span>
            </a>
            <a href={personal.github} target="_blank" rel="noreferrer" className="cl-link">
               <span className="cl-icon">🐙</span>
               <div>
                  <div className="cl-lbl">GitHub</div>
                  <div className="cl-val">View Repos</div>
               </div>
               <span className="cl-arr">→</span>
            </a>
            <a href={`mailto:${personal.email}`} className="cl-link">
               <span className="cl-icon">📧</span>
               <div>
                  <div className="cl-lbl">Email</div>
                  <div className="cl-val">pranavshetty15@gmail.com</div>
               </div>
               <span className="cl-arr">→</span>
            </a>
         </div>
         
      </div>
    </section>
  );
}
