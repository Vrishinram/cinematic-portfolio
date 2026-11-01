// Scene four's measured geometry — every number read off the supplied
// reference (section 4 image.jpg, 1600x900), which is the source of truth.
// The card sprites and the environment plate are cut from that image by
// tools/extract_s4.py; this module records where each piece goes back.
//
// Coordinates are reference-frame pixels. fitCover() maps the frame onto the
// viewport the way the plate shader does (cover: fill, centre-anchored), so
// the DOM cards and the canvas can never drift apart.

export const FRAME = [1600, 900];

export const CARDS = [
  // --------------------------------------------------------------------------
  // TIER 1: PRIMARY FOCAL CARDS (TOP / HERO LEVEL)
  // --------------------------------------------------------------------------
  // Card 1 (Top Left — replaces "Timeless Experiences")
  {
    id: 'p01_timeless',
    type: 'timeline',
    eyebrow: 'CAREER CHRONOLOGY // 5 INDUSTRY INTERNSHIPS',
    title: 'Experience & Roles',
    subtitle: 'Hands-on enterprise defense, threat hunting, SIEM operations & penetration testing',
    desc: '5 industry internships across security operations, SOC telemetry, and ethical red-team assessments.',
    tags: ['Splunk SIEM', 'Vulnerability Assessment', 'Nessus', 'Wireshark', 'OWASP Top 10', 'Snort IDS'],
    timeline: [
      {
        role: 'Cyber Security Intern',
        company: 'Vetri Technologies',
        period: 'Aug 2025 – Sep 2025',
        metrics: '50k+ logs/shift · 15+ CVEs remediated · -25% false positives',
        summary: 'Enterprise vulnerability assessments using Nessus, Nmap, and Wireshark. Monitored 50,000+ security events per shift in Splunk SIEM; tuned detection thresholds to cut false positives by 25%. Penned end-to-end vulnerability remediation reports.',
        skills: ['Splunk', 'Nessus', 'Wireshark', 'Nmap', 'Threat Triage']
      },
      {
        role: 'Cyber Security Intern',
        company: 'Cyber Aura',
        period: 'Dec 2024 – Feb 2025',
        metrics: 'OWASP Top 10 · Metasploit · 35% risk reduction',
        summary: 'Executed web application penetration tests targeting SQLi, XSS, and broken auth. Collaborated in red-teaming simulations and incident response playbook development, driving a 35% reduction in incident reaction latency.',
        skills: ['Burp Suite', 'Metasploit', 'OWASP Top 10', 'Red Teaming']
      },
      {
        role: 'Cyber Security & Ethical Hacking Intern',
        company: 'SkillCraft Technology',
        period: 'Oct 2024 – Nov 2024',
        metrics: 'Snort Rule Synthesis · Deep Packet Inspection · Sandboxing',
        summary: 'Captured live network traffic, analyzed malicious beaconing patterns with Wireshark, and authored custom Snort IDS signatures to block emerging attack vectors.',
        skills: ['Snort IDS', 'Packet Inspection', 'Malware Analysis']
      },
      {
        role: 'Cyber Security Intern',
        company: 'Brainwave Matrix Solutions',
        period: 'Sep 2024 – Oct 2024',
        metrics: 'Cryptographic Audit · TLS 1.3 · Authentication Hardening',
        summary: 'Audited enterprise web endpoints for cryptographic posture, validated TLS 1.3 certificate chains, and verified bcrypt/Argon2 password hashing architectures.',
        skills: ['Cryptographic Audit', 'TLS 1.3', 'Access Control']
      },
      {
        role: 'Network Security Virtual Intern',
        company: 'Fortinet / AICTE',
        period: 'Jun 2024 – Jul 2024',
        metrics: 'FortiGate NGFW · SD-WAN Security · UTM & IPS Inspection',
        summary: 'Configured FortiGate next-gen firewall policies, application control, and SD-WAN routing. Deployed UTM profiles for intrusion prevention (IPS) and SSL/TLS inspection.',
        skills: ['FortiGate', 'UTM / IPS', 'Firewall Policies']
      }
    ],
    box: [213, 72, 384, 273], depth: 0.45,
    tint: [0.309, 0.334, 0.382]
  },

  // --------------------------------------------------------------------------
  // TIER 2: PANORAMIC RIBBON (CENTER RING - FLANK LEFT)
  // --------------------------------------------------------------------------
  // Card 4 (Original: "More Than A Game")
  {
    id: 'p02_game',
    type: 'ctf',
    eyebrow: 'OPERATIONAL VICTORIES // COMPETITIVE INTEL',
    title: 'CTF & Competitions',
    subtitle: 'National hackathon victories, global CTF rankings & red-team benchmarks',
    desc: 'Battle-tested offensive and defensive triage in national hackathons and competitive capture-the-flag leagues.',
    tags: ['IIT Madras 1st Place', 'TryHackMe Top 10%', 'SIH Finalist', 'PicoCTF', 'HTB'],
    stats: [
      { label: '1st Place', value: 'National Hackathon (IIT Madras)' },
      { label: 'Top 10%', value: 'TryHackMe Global' },
      { label: 'Finalist', value: 'Smart India Hackathon' },
      { label: '150+', value: 'Flags Captured' }
    ],
    highlights: [
      {
        event: 'IIT Madras Shaastra / National Hackathon — 1st Place Winner',
        detail: 'Engineered an autonomous defensive triage pipeline responding to live red-team adversary attacks. Outperformed 100+ national engineering teams under time constraints.'
      },
      {
        event: 'Smart India Hackathon (SIH) — Regional Finalist',
        detail: 'Architected an automated IoT device security monitor integrating decentralized anomaly detection for smart municipal infrastructure.'
      },
      {
        event: 'TryHackMe & Hack The Box — Top 10% Global Ranking',
        detail: 'Completed 80+ intensive challenge machines spanning Active Directory attacks, binary exploitation, memory forensics, and web privilege escalation.'
      },
      {
        event: 'Cyber Aura CTF & University Competitions',
        detail: 'Authored challenge architectures, created cryptographic puzzles, and captured first-blood flags in reverse engineering and packet forensics.'
      }
    ],
    box: [63, 251, 428, 269], depth: 0.25,
    tint: [0.249, 0.267, 0.295]
  },

  // --------------------------------------------------------------------------
  // TIER 1: PRIMARY FOCAL CARDS (TOP / HERO LEVEL - MAIN CENTER)
  // --------------------------------------------------------------------------
  // Card 2 (Top Center — replaces "Build Without Limits")
  {
    id: 'p03_build',
    type: 'projects',
    eyebrow: 'PRIMARY ARSENAL // FLAGSHIP DEFENSE SYSTEMS',
    title: 'Featured Projects',
    subtitle: 'Autonomous AI SOCs, real-time LLM firewalls, and enterprise security proxies',
    desc: 'Flagship engineering projects bridging machine learning, generative AI security, and production blue-team infrastructure.',
    tags: ['Autonomous SOC', 'LLM Security', 'Prompt Injection', 'Deep Learning', 'FastAPI'],
    projects: [
      {
        name: 'Cybersicker — Dual-Core Autonomous SOC AI',
        badge: 'Flagship AI Agent',
        summary: 'Dual-core autonomous SOC combining an LLM agentic engine (Gemini 2.5 Flash + LangChain) with a deep learning autoencoder. Detects 5+ IoT attack types with 95%+ accuracy and generates instant containment rules.',
        stack: ['Python', 'LangChain', 'Gemini 2.5', 'TensorFlow', 'ChromaDB', 'Streamlit'],
        github: 'https://github.com/Vrishinram/Cybersicker'
      },
      {
        name: 'PromptShield — LLM Security Middleware & Proxy',
        badge: 'AI Firewall',
        summary: 'Real-time defense proxy sitting between user prompts and foundation models. Intercepts jailbreaks, prompt injections, and system prompt exfiltration attempts with sub-50ms latency.',
        stack: ['AI Security', 'LLM Red Teaming', 'FastAPI', 'Regex Engine'],
        github: 'https://github.com/Vrishinram/PromptShield'
      },
      {
        name: 'ARGUS — Enterprise LLM Gateway & Safety Proxy',
        badge: 'Enterprise Proxy',
        summary: 'Enterprise LLM gateway enforcing real-time PII redaction, token-bucket rate limiting, safety boundary checks, and automated compliance telemetry before payload transmission.',
        stack: ['Docker', 'PII Redaction', 'Safety Proxy', 'Python', 'Redis'],
        github: 'https://github.com/Vrishinram/ARGUS'
      },
      {
        name: 'CyAuth — Production-Grade Auth Platform',
        badge: 'Authentication',
        summary: 'Full-stack authentication platform engineered with bcrypt password hashing, cryptographically signed JWT sessions, and IP-rate limiting conforming to OWASP Top 10 standards.',
        stack: ['Node.js', 'Express', 'React', 'JWT', 'Bcrypt'],
        github: 'https://github.com/Vrishinram/CyAuth'
      }
    ],
    box: [566, 41, 471, 288], depth: 0.6,
    tint: [0.414, 0.291, 0.291]
  },

  // --------------------------------------------------------------------------
  // TIER 1: PRIMARY FOCAL CARDS (TOP / HERO LEVEL - TOP RIGHT)
  // --------------------------------------------------------------------------
  // Card 3 (Top Right — replaces "Driven by Better Design")
  {
    id: 'p04_driven',
    type: 'architecture',
    eyebrow: 'SYSTEM ARCHITECTURE // BLUE TEAM RESILIENCE',
    title: 'Blue Team & Systems Architecture',
    subtitle: 'Dual-core autonomous SOC pipeline, MITRE ATT&CK mapping & threat mitigation',
    desc: 'High-reliability defensive architecture coupling deep learning telemetry anomaly detection with agentic AI incident response.',
    tags: ['Autonomous SOC', 'Splunk SIEM', 'MITRE ATT&CK', 'Zero Trust', 'Agentic Triage'],
    pipeline: [
      {
        stage: '01. Telemetry Ingestion & Normalization',
        detail: 'Continuous stream ingestion of 50,000+ events per shift via Splunk SIEM and Syslog. Data parsed into standardized CEF/JSON vectors for real-time inspection.'
      },
      {
        stage: '02. Hybrid Deep Learning Anomaly Detection',
        detail: 'Trained Autoencoders and IMFOHDL neural models calculate reconstruction error deviations against baseline network traffic, flagging zero-day behavioral anomalies.'
      },
      {
        stage: '03. Agentic Triage (LangChain + Gemini 2.5)',
        detail: 'Autonomous reasoning engine retrieves historical incident memory from ChromaDB vector store, correlates indicators against MITRE ATT&CK TTPs, and establishes blast radius.'
      },
      {
        stage: '04. Automated Mitigation & Rule Synthesis',
        detail: 'Synthesizes iptables/Snort rules on the fly, triggers quarantine policies across firewall edges, and broadcasts human-readable incident briefs to security teams in under 2 seconds.'
      }
    ],
    box: [998, 95, 460, 377], depth: 0.45,
    tint: [0.322, 0.278, 0.261]
  },

  // --------------------------------------------------------------------------
  // TIER 2: PANORAMIC RIBBON (CENTER RING - CARD 5)
  // --------------------------------------------------------------------------
  // Card 5 (Original: "Your Ideas In Motion")
  {
    id: 'p05_ideas',
    type: 'demos',
    eyebrow: 'LIVE DEPLOYMENTS // INTERACTIVE TOOLS',
    title: 'Interactive Demos',
    subtitle: 'Production security applications and web platforms ready for interactive testing',
    desc: 'Live interactive tools accessible directly online without installation.',
    tags: ['Live Tools', 'k-Anonymity', 'Rate Limiting', 'PWA', 'Public Access'],
    demos: [
      {
        title: 'CyGuard — Password Security & Breach Auditor',
        summary: 'Client-side password evaluation suite rating entropy across 5 tiers and checking against 10+ billion breached credentials via Have I Been Pwned k-anonymity API without exposing plaintext.',
        live: 'https://vrishinram.github.io/Cyberguard/',
        github: 'https://github.com/Vrishinram/Cyberguard'
      },
      {
        title: 'BruteShield — Adaptive Brute Defense Simulator',
        summary: 'Interactive authentication defense simulating real-time credential stuffing attacks, progressive lockout escalation, and dynamic delay penalties.',
        live: 'https://vrishinram.github.io/BruteShield/',
        github: 'https://github.com/Vrishinram/BruteShield'
      },
      {
        title: 'IGLOO — Living & Operations Orchestrator',
        summary: 'Progressive Web App (PWA) engineered by Team AURA featuring automated triage, transparent expense tracking, and digitized gate visitor logs.',
        live: 'https://igloo-ruddy.vercel.app',
        github: 'https://github.com/Vrishinram/IGLOO'
      }
    ],
    box: [394, 358, 232, 198], depth: 0.8,
    tint: [0.39, 0.303, 0.234]
  },

  // --------------------------------------------------------------------------
  // TIER 2: PANORAMIC RIBBON (CENTER RING - CARD 6)
  // --------------------------------------------------------------------------
  // Card 6 (Original: "Sound...")
  {
    id: 'p06_sound',
    type: 'tooling',
    eyebrow: 'CUSTOM UTILITIES // DEFENSE SCRIPTS',
    title: 'Custom Tooling & CLI',
    subtitle: 'Bespoke automation tools, high-speed scanners & cryptographic analyzers',
    desc: 'Custom scripts, reconnaissance tools, and automation bots built for defensive and offensive operations.',
    tags: ['Multi-Threading', 'TCP/IP', 'Subnet Recon', 'Python', 'Snort Generator'],
    tools: [
      {
        name: 'Port-Checker (Subnet Scanner)',
        desc: 'High-speed multi-threaded TCP scanner auditing a full Class-C /24 subnet (254 hosts × 100 ports) in under 30 seconds with a real-time web UI, cutting recon time by 70%.',
        github: 'https://github.com/Vrishinram/Port-Checker'
      },
      {
        name: 'XOR & AES Custom Obfuscator',
        desc: 'Security research script demonstrating heuristic evasion and signature bypass analysis for forensic intrusion testing.',
        github: 'https://github.com/Vrishinram'
      },
      {
        name: 'Snort Signature Synthesizer',
        desc: 'Automated Python script parsing PCAP network stream captures into validated Snort 3 rule definitions.',
        github: 'https://github.com/Vrishinram'
      }
    ],
    box: [568, 364, 173, 203], depth: 0.9,
    tint: [0.336, 0.324, 0.333]
  },

  // --------------------------------------------------------------------------
  // TIER 2: PANORAMIC RIBBON (CENTER RING - CARD 7)
  // --------------------------------------------------------------------------
  // Card 7 (Original: "Good Food Brighter Moods")
  {
    id: 'p07_food',
    type: 'bio',
    eyebrow: 'OPERATOR DOSSIER // BACKGROUND',
    title: 'Origin & Bio',
    subtitle: 'Cybersecurity engineer, academic scholar & university tech lead',
    desc: 'Driven by building autonomous defense systems that safeguard digital frontiers.',
    tags: ['B.Tech Cybersecurity', 'DSU Bengaluru', 'NEXUS \'26', 'Cyber Aura \'25'],
    bioData: {
      degree: 'B.Tech in Computer Science & Engineering (Cybersecurity)',
      institution: 'Dayananda Sagar University (DSU), Bengaluru',
      philosophy: '"Security is not a friction layer or a checklist; it is the structural integrity of autonomous systems."',
      leadership: [
        'Student Coordinator & Technical Lead for NEXUS \'26, orchestrating university-wide technical symposia and hackathons.',
        'Core Lead for Cyber Aura \'25, designing CTF challenges and mentoring 120+ undergraduates in hands-on ethical hacking.',
        'Active member of university cybersecurity and ethical hacking clubs, leading workshops on threat intelligence and malware reverse engineering.'
      ]
    },
    box: [698, 366, 211, 204], depth: 1.0,
    tint: [0.336, 0.243, 0.217]
  },

  // --------------------------------------------------------------------------
  // TIER 2: PANORAMIC RIBBON (CENTER RING - CARD 8)
  // --------------------------------------------------------------------------
  // Card 8 (Original: "Travel Explore Belong")
  {
    id: 'p08_travel',
    type: 'research',
    eyebrow: 'PEER-REVIEWED RESEARCH // PUBLICATIONS',
    title: 'Vulnerabilities & Research',
    subtitle: 'Published research in hybrid deep learning for IoT intrusion detection',
    desc: 'First-author peer-reviewed paper in IJNRD (Impact Factor 8.76) introducing IMFOHDL-ID.',
    tags: ['IJNRD IF 8.76', 'BoT-IoT Dataset', '98.31% Accuracy', 'Deep Learning', 'ICIAAIEA \'24'],
    researchData: {
      title: 'Intrusion Detection System in IoT Environment Using Hybrid Deep Learning with Metaheuristic Feature Optimization',
      journal: 'International Journal of Novel Research and Development (IJNRD), Volume 9, Issue 12',
      metrics: [
        { label: '98.31%', key: 'Accuracy' },
        { label: '92.09%', key: 'Precision' },
        { label: '91.90%', key: 'F-Score' },
        { label: '8.76', key: 'Impact Factor' }
      ],
      abstract: 'Proposed IMFOHDL-ID, a novel intrusion detection framework combining hybrid deep learning architectures with metaheuristic feature selection on the comprehensive BoT-IoT dataset. Evaluated against 9 distinct IoT threat categories including DDoS, DoS, reconnaissance, and data theft, outperforming conventional ML baselines.',
      conference: 'Conference presentation at ICIAAIEA \'24 covering adversarial prompt defenses in generative AI.'
    },
    box: [844, 370, 195, 206], depth: 0.9,
    tint: [0.26, 0.32, 0.366]
  },

  // --------------------------------------------------------------------------
  // TIER 2: PANORAMIC RIBBON (CENTER RING - CARD 9)
  // --------------------------------------------------------------------------
  // Card 9 (Original: "Find Your Space")
  {
    id: 'p09_space',
    type: 'certifications',
    eyebrow: 'VERIFIED CREDENTIALS // ACCREDITATIONS',
    title: 'Credentials & Certifications',
    subtitle: 'ISO standards, LLM security expertise, and industry-recognized accreditations',
    desc: 'Formal certifications in Information Security Management, red-teaming, and AI model safety.',
    tags: ['ISO/IEC 27001', 'CLLMSE', 'CCEP', 'COFPS', 'Anthropic AI', 'Fortinet FCF'],
    badges: [
      {
        code: 'ISO/IEC 27001:2022',
        name: 'Lead Auditor — Information Security Management Systems',
        issuer: 'Exemplar Global / BSI',
        desc: 'Mastered ISMS audit principles, compliance frameworks, vulnerability governance, and risk mitigation methodologies.'
      },
      {
        code: 'CLLMSE',
        name: 'Certified Large Language Model Security Expert',
        issuer: 'AI Security Guild',
        desc: 'Specialized in prompt injection defenses, model red-teaming, guardrail engineering, and foundation model safety.'
      },
      {
        code: 'CCEP',
        name: 'Certified Cybersecurity Engineering Professional',
        issuer: 'Cybersecurity Institute',
        desc: 'Comprehensive engineering coverage spanning network defense, endpoint security, and cryptographic architecture.'
      },
      {
        code: 'COFPS',
        name: 'Certified Offensive & Forensic Pentest Specialist',
        issuer: 'Red Team Academy',
        desc: 'Penetration testing methodologies, privilege escalation, forensic log reconstruction, and artifact analysis.'
      },
      {
        code: 'Anthropic AI Fluency',
        name: 'Certified Prompt Engineering & Safety Boundaries',
        issuer: 'Anthropic',
        desc: 'Model capabilities, safety boundaries, prompt engineering, and conversational alignment.'
      },
      {
        code: 'Fortinet FCF',
        name: 'Fortinet Certified Fundamentals in Cybersecurity',
        issuer: 'Fortinet NSE Institute',
        desc: 'Enterprise network security operations, next-gen firewall architectures, and modern threat landscapes.'
      }
    ],
    box: [988, 364, 231, 208], depth: 0.8,
    tint: [0.336, 0.283, 0.269]
  },

  // --------------------------------------------------------------------------
  // TIER 2: PANORAMIC RIBBON (CENTER RING - CARD 10)
  // --------------------------------------------------------------------------
  // Card 10 (Original: "Play Create Repeat")
  {
    id: 'p10_play',
    type: 'opensource',
    eyebrow: 'OPEN REPOSITORIES // COMMUNITY IMPACT',
    title: 'Open Source & Community',
    subtitle: 'Open tools, public security repositories & educational knowledge sharing',
    desc: 'Sharing open-source security tools, reproducible research code, and student mentoring resources.',
    tags: ['12+ Public Repos', 'Open Source', 'Security Research', 'GitHub'],
    repos: [
      {
        name: 'Vrishinram/PromptShield',
        desc: 'Defensive AI security console & prompt injection defense proxy.',
        url: 'https://github.com/Vrishinram/PromptShield'
      },
      {
        name: 'Vrishinram/Cybersicker',
        desc: 'Dual-core autonomous SOC combining LLM agents with deep learning.',
        url: 'https://github.com/Vrishinram/Cybersicker'
      },
      {
        name: 'Vrishinram/GuardRift',
        desc: 'Automated red-teaming framework and jailbreak evaluation suite benchmarking LLM robustness.',
        url: 'https://github.com/Vrishinram/GuardRift'
      },
      {
        name: 'Vrishinram/Port-Checker',
        desc: 'Multi-threaded port scanner covering a full Class-C subnet in under 30 seconds.',
        url: 'https://github.com/Vrishinram/Port-Checker'
      }
    ],
    box: [1181, 251, 355, 242], depth: 0.3,
    tint: [0.448, 0.305, 0.235]
  },

  // --------------------------------------------------------------------------
  // TIER 3: FOUNDATION CARDS (BOTTOM LEVEL - LEFT)
  // --------------------------------------------------------------------------
  // Card 11 (Bottom Left — replaces "Designing A Cleaner Tomorrow")
  {
    id: 'p11_cleaner',
    type: 'skills',
    eyebrow: 'TECHNICAL ARSENAL // CORE COMPETENCIES',
    title: 'Core Arsenal & Skills',
    subtitle: 'Comprehensive matrix of languages, security tools, AI platforms & protocols',
    desc: 'Extensive stack spanning red-team tooling, blue-team SIEM pipelines, machine learning, and systems.',
    tags: ['Python', 'Splunk', 'Wireshark', 'LangChain', 'Burp Suite', 'Docker'],
    skillMatrix: [
      {
        category: 'Security Operations & SIEM',
        items: ['Splunk SIEM (50k+ logs/shift)', 'Wireshark', 'Nessus', 'Nmap', 'Snort IDS', 'Burp Suite', 'Metasploit', 'Kali Linux', 'Ghidra']
      },
      {
        category: 'AI & Machine Learning',
        items: ['LangChain', 'Gemini 2.5 Flash', 'TensorFlow', 'PyTorch', 'Scikit-Learn', 'ChromaDB Vector Store', 'Prompt Injection Defense']
      },
      {
        category: 'Languages & Scripting',
        items: ['Python (Advanced)', 'JavaScript / TypeScript', 'Bash / Shell', 'SQL', 'C / C++', 'HTML5 / CSS3']
      },
      {
        category: 'Cloud, Infrastructure & Protocols',
        items: ['Docker', 'Linux Administration', 'TCP/IP & Subnetting', 'SSL/TLS & Cryptography', 'Git / GitHub', 'REST APIs', 'OWASP Top 10']
      }
    ],
    box: [118, 467, 345, 243], depth: 0.1,
    tint: [0.311, 0.339, 0.263]
  },

  // --------------------------------------------------------------------------
  // TIER 3: FOUNDATION CARDS (BOTTOM LEVEL - RIGHT)
  // --------------------------------------------------------------------------
  // Card 12 (Bottom Right — replaces "Small Steps Big Change")
  {
    id: 'p12_steps',
    type: 'contact',
    eyebrow: 'ESTABLISH LINK // SECURE CHANNEL',
    title: 'Connect & Contact',
    subtitle: 'Open for cybersecurity engineering, AI security, and blue-team roles',
    desc: 'Direct communication channels, professional profiles, and terminal outro navigation.',
    tags: ['Email', 'LinkedIn', 'GitHub', 'Tenkasi, Tamil Nadu, India', 'Terminal Outro'],
    channels: [
      { label: 'Direct Email', value: 'vrishinram4646@gmail.com', href: 'mailto:vrishinram4646@gmail.com' },
      { label: 'LinkedIn', value: 'linkedin.com/in/vrishin-ram-k', href: 'https://linkedin.com/in/vrishin-ram-k' },
      { label: 'GitHub', value: 'github.com/Vrishinram', href: 'https://github.com/Vrishinram' },
      { label: 'Phone', value: '+91 6380434366', href: 'tel:+916380434366' },
      { label: 'Location', value: 'Tenkasi, Tamil Nadu, India', href: null }
    ],
    box: [1139, 478, 325, 234], depth: 0.1,
    tint: [0.31, 0.317, 0.302]
  }
];

// the central figure: crop box in frame px (his lighting is baked in)
export const PERSON = { x: 718, y: 483, w: 160, h: 335 };

// the floor's lit ellipses (centre x, centre y, rx, ry) and the overhead ring,
// used by the live glints the canvas draws over the baked plate
export const FLOOR_OUT = [798, 735, 372, 80];
export const FLOOR_IN = [798, 741, 240, 57];
export const RING = [802, 34, 392, 148];

/** Cover-fit the reference frame onto a viewport. */
export function fitCover(w, h) {
  const s = Math.max(w / FRAME[0], h / FRAME[1]);
  return { s, ox: (w - FRAME[0] * s) / 2, oy: (h - FRAME[1] * s) / 2 };
}

// --------------------------------------------------------------------------
// Portrait is a recomposition, not a crop: cover-fitting a 16:9 amphitheatre
// to a phone leaves only the centre quarter on screen. The plate still cover-
// fits (floor, circle and haze survive centred), and a curated set of cards
// restacks into a column that keeps the reference hierarchy: hero screen up
// top, the small row over the figure, the two green closers at his feet.
// Entries: card index -> centre x/y (viewport fractions), width (vw fraction).
// --------------------------------------------------------------------------
export const PORTRAIT = new Map([
  [2, { cx: 0.50, cy: 0.235, w: 0.80 }],   // build
  [0, { cx: 0.235, cy: 0.385, w: 0.50 }],  // timeless
  [3, { cx: 0.77, cy: 0.39, w: 0.48 }],    // driven
  [6, { cx: 0.325, cy: 0.53, w: 0.29 }],   // food
  [7, { cx: 0.675, cy: 0.53, w: 0.29 }],   // travel
  [10, { cx: 0.20, cy: 0.815, w: 0.48 }],  // cleaner
  [11, { cx: 0.80, cy: 0.815, w: 0.48 }],  // steps
]);
