export const personal = {
  name: "Pranav S Shetty",
  title: "CS Engineer · AI Researcher · Security Intern",
  email: "pranavshetty15@gmail.com",
  phone: "+91 9902266860",
  location: "Mangaluru, India",
  linkedin: "https://www.linkedin.com/in/pranav-s-shetty-b69308260/",
  github: "https://github.com/PranavSShetty",
  college: "Sahyadri College of Engineering & Management",
  degree: "B.E. in Computer Science Engineering",
  dob: "31/05/2004",
};

export const about = `Computer Science Engineering student with a strong foundation in deep learning, applied machine learning, and secure software development. Experienced in designing, training, and optimizing advanced AI models, including Transformer architectures and Generative Adversarial Networks (GANs). Adept at full-stack system design, model fine-tuning, and translating innovative AI research into practical, scalable solutions.`;

export const skills = {
  languages: ["Python", "SQL", "Java", "JavaScript", "TypeScript", "PHP"],
  frameworks: ["TensorFlow", "PyTorch", "Keras", "React", "Node.js", "Tailwind", "Express.js"],
  aiml: ["GANs", "Transformer Architectures", "LLMs", "Computer Vision", "NLP", "CNN", "RNN", "LSTM", "GRU", "Random Forest", "Graph Neural Networks"],
  tools: ["NumPy", "Pandas", "Scikit-learn", "Matplotlib", "Git", "Docker", "AWS", "Azure", "Linux", "Kali Linux", "MySQL", "MongoDB"],
};

export const projects = [
  {
    id: "01",
    codename: "OPERATION: BABEL",
    title: "Machine Translation: Tulu → English",
    subtitle: "Deep Learning Project",
    tech: ["Python", "PyTorch", "Transformers"],
    date: "Feb 2025 – Dec 2025",
    conference: "AIDE 2026",
    description: "Developed a Transformer-based neural machine translation system utilizing a self-attention mechanism to translate Tulu to English.",
    bullets: [
      "Trained on manually curated parallel corpus of 9,464 sentence pairs with sinusoidal positional encoding",
      "Achieved 10-fold reduction in training computational power compared to LSTM/GRU",
      "Research showcased at AIDE 2026",
    ],
    color: "#00ff41",
    icon: "🌐",
  },
  {
    id: "02",
    codename: "OPERATION: PHANTOM KEY",
    title: "Conditional Password Generation via FILM-Enhanced WGAN",
    subtitle: "Generative AI & Cybersecurity",
    tech: ["Python", "TensorFlow", "GANs"],
    date: "Feb 2025 – Dec 2025",
    conference: "IEEE ICAIC 2026",
    description: "Designed a FILM-enhanced Conditional Wasserstein GAN to achieve superior length control and structural consistency.",
    bullets: [
      "Optimized training stability through Wasserstein objective with gradient penalty",
      "Superior length control over standard baselines",
      "Exhibited at IEEE ICAIC 2026, Houston TX",
    ],
    color: "#e63946",
    icon: "🔐",
  },
  {
    id: "03",
    codename: "OPERATION: CARDIAC SHIELD",
    title: "AI Agents for Early Beta-Blocker Drug Detection",
    subtitle: "AI & Healthcare",
    tech: ["Python", "GNN", "LLM", "ReAct"],
    date: "Aug 2025 – Present",
    conference: "Pending",
    description: "Theoretical framework utilizing Autonomous AI agents on the ReAct paradigm to enable early detection of beta-blocker-induced cardiotoxicity.",
    bullets: [
      "Chain-of-Thought reasoning system for hemodynamic trend analysis",
      "Correlates real-time heart rate variability with pharmacokinetic parameters",
      "Identifies temporal evolutions in vitals before pharmacological thresholds are breached",
    ],
    color: "#00d4ff",
    icon: "🧬",
  },
  {
    id: "04",
    codename: "OPERATION: PAPER TRAIL",
    title: "College Stationary Management System",
    subtitle: "Full-Stack Engineering",
    tech: ["Java", "JSP", "MySQL", "HTML", "CSS", "JavaScript"],
    date: "Dec 2024 – Jun 2025",
    conference: null,
    description: "Full-stack College Stationary Management System to streamline procurement and inventory tracking with dynamic content rendering.",
    bullets: [
      "Secure authentication modules for administrators and faculty",
      "Dynamic content rendering with JSP (JavaServer Pages)",
      "Efficient internal resource management with real-time status tracking",
    ],
    color: "#f4a261",
    icon: "📋",
  },
];

export const research = [
  {
    id: "R01",
    title: "Conditional Password Generation Using a FILM-Enhanced WGAN",
    conference: "IEEE ICAIC 2026 — 5th International Conference on AI in Cybersecurity",
    location: "Houston, TX, USA",
    date: "18/02/2026 – 20/02/2026",
    status: "ACCEPTED & PRESENTED",
    abstract: "Designed a FILM-WGAN (cGAN) for synthetic password generation, integrating Feature-wise Linear Modulation to achieve superior length control and structural consistency compared to standard baselines like PassGAN.",
  },
  {
    id: "R02",
    title: "Machine Translation from Tulu to English using Transformer Architecture",
    conference: "AIDE 2026 — International Conference on AI and Data Engineering",
    location: "Dubai, UAE",
    date: "05/04/2026 – 07/04/2026",
    status: "ACCEPTED & PRESENTED",
    abstract: "Designed a Transformer-based neural machine translation system for Tulu—a low-resource Dravidian language—achieving 10-fold reduction in training computation vs LSTM baselines.",
  },
  {
    id: "R03",
    title: "AI And ML-Driven Lead Optimization Of Drugs",
    conference: "AICoNS 2026 — 2nd Conference on AI, Computation, Communication and Network Security",
    location: "International",
    date: "28/04/2026 – 30/04/2026",
    status: "ACCEPTED FOR PRESENTATION",
    abstract: "Integrated Random Forest and Graph Neural Network architectures to predict partition coefficient (LogP). Curated a dataset of 1,177 pharmaceutical compounds with SRR²(23) and RMSE metrics significantly outperforming GNN baselines.",
  },
];

export const experience = [
  {
    role: "Web and Cybersecurity Intern",
    company: "Torsecure Cyber LLP",
    location: "Mangaluru, India",
    date: "Jan 2026 – Present",
    type: "ACTIVE OPERATIVE",
    bullets: [
      "Developed front-end and back-end architectures for 3 core web applications",
      "Implemented secure coding practices and managed databases supporting active user sessions",
      "Conducted vulnerability assessments, basic security analysis, and monitoring",
      "Assisted in deployment and hosting of applications for secure and reliable performance",
    ],
  },
];

export const certifications = [
  { name: "Google Cloud Computing Foundations Certificate", issuer: "Google Cloud", date: "2024-07-17" },
  { name: "Google Cybersecurity", issuer: "Coursera", date: "2024-12-20" },
  { name: "Python for Data Science and ML Bootcamp", issuer: "Udemy", date: "2024-10-31" },
  { name: "Database and SQL", issuer: "Infosys Springboard", date: "2026-01-20" },
];
