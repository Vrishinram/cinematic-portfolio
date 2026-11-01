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
    slot: '01',
    shortTitle: 'Experience & Roles',
    type: 'timeline',
    eyebrow: 'CAREER CHRONOLOGY // 5 INDUSTRY INTERNSHIPS',
    title: 'Experience & Roles',
    subtitle: 'SOC operations, threat intelligence, SIEM correlation & AI/LLM security',
    desc: '5 industry internships across SIEM triage, protocol anomaly isolation, AI agent red-teaming, and security automation.',
    tags: ['Splunk SIEM', 'Wireshark DPI', 'LangChain Agents', 'Nmap', 'MITRE ATT&CK', 'BruteShield'],
    timeline: [
      {
        role: 'Cybersecurity Intern',
        company: 'DG Interns Hub',
        period: 'Remote | Aug 2026 – Present',
        metrics: '1,400+ packets DPI · Nmap Attack Surface Mapping · DAI & 802.1X',
        summary: 'Inspected 1,400+ packets across DNS queries, TCP handshakes, and TLS 1.3 sessions using Wireshark deep packet inspection. Mapped attack surfaces via Nmap OS fingerprinting. Hardened perimeter resilience against ARP poisoning and TCP SYN flood DoS via Dynamic ARP Inspection (DAI) and 802.1X controls.',
        skills: ['Wireshark', 'Nmap', 'TLS 1.3', 'DAI', '802.1X', 'TCP/IP']
      },
      {
        role: 'AI Fluency Intern',
        company: 'FlyRank Corp. (FlyRank.ai)',
        period: 'Remote | Jul 2026 – Sep 2026',
        metrics: 'Agentic Workflows · Prompt Injection Red-Teaming · Guardrail Benchmark',
        summary: 'Engineered autonomous reasoning pipelines and agentic AI workflows using LangChain and LLM APIs. Hardened generative AI apps against prompt injection, jailbreaking, and data exfiltration. Mitigated model hallucinations and output drift by establishing automated benchmark suites and guardrails.',
        skills: ['LangChain', 'LLM APIs', 'Red Teaming', 'Guardrails', 'Prompt Defense']
      },
      {
        role: 'Cybersecurity Intern',
        company: 'Virtual Works Lab (by Emogi)',
        period: 'Remote | May 2026 – Jun 2026',
        metrics: 'BruteShield Defense · -70% Recon Duration · 92%+ NLP Precision',
        summary: 'Engineered BruteShield, a login defense mechanism enforcing progressive account lockout and real-time malicious IP flagging. Deployed multi-threaded Python port scanner scanning full Class-C subnet <30s. Built NLP email threat classifier (Random Forest + TF-IDF) with 92%+ precision on 10,000+ samples. Authored layered XOR encryption utility.',
        skills: ['BruteShield', 'Subnet Scanner', 'Random Forest', 'NLP', 'XOR Crypto']
      },
      {
        role: 'Cybersecurity Intern',
        company: 'Thiranex',
        period: 'Hybrid | Apr 2026 – May 2026',
        metrics: '-40% Assessment Overhead · Decreased MTTD · MITRE ATT&CK Alignment',
        summary: 'Cut manual vulnerability assessment effort by 40% with 3+ Python security automation scripts simulating credential spraying, privilege escalation, and port exploitation. Decreased MTTD by prototyping an autonomous log-analysis agent across 5+ heterogeneous log streams aligned with MITRE ATT&CK.',
        skills: ['Security Automation', 'Python', 'MTTD Optimization', 'MITRE ATT&CK']
      },
      {
        role: 'Cybersecurity Analyst Intern',
        company: 'Vetri Technologies',
        period: 'Onsite | Dec 2025 – Jan 2026',
        metrics: '50+ alerts/shift · >60% false-positive suppression · 5+ Splunk rules',
        summary: 'Triaged 50+ security alerts per shift within an active SOC environment, suppressing >60% false-positives through systematic alert validation. Authored and deployed 5+ custom Splunk SIEM correlation rules. Analyzed 100+ MB daily traffic captures with Wireshark and Splunk, isolating 3+ verified anomalies/week.',
        skills: ['Splunk SIEM', 'SOC Triage', 'Correlation Rules', 'Wireshark', 'Log Analysis']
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
    slot: '04',
    shortTitle: 'CTF & Competitions',
    type: 'ctf',
    eyebrow: 'OPERATIONAL VICTORIES // COMPETITIVE INTEL',
    title: 'CTF & Competitions',
    subtitle: 'National hackathon victories, ethical hacking awards & security challenges',
    desc: 'Battle-tested offensive and defensive triage in national hackathons and competitive leagues.',
    tags: ['IIT Madras 1st Place', 'XRVerse 1st Prize', 'ERP-Design 1st Prize', "AVINYA '25", "ICIAAIEA '24"],
    stats: [
      { label: '1st Place', value: 'Ethical Hacking (IIT Madras)' },
      { label: '1st Prize', value: 'XRVerse Security Challenge' },
      { label: '1st Prize', value: 'ERP-Design (DSU)' },
      { label: '1st Prize', value: "AVINYA '25 Strategic Solving" }
    ],
    highlights: [
      {
        event: '1st Place — Ethical Hacking Hackathon (Techgyan @ IIT Madras Research Park)',
        detail: 'Engineered an autonomous defensive triage pipeline and executed red-team exploitation strategies against live targets, securing 1st place among national teams.'
      },
      {
        event: "1st Prize — XRVerse Security Challenge ('City Cruise', VISTAQuest 2K26)",
        detail: 'Recognized for designing resilient cryptographic verification and secure spatial systems under adversarial constraints.'
      },
      {
        event: '1st Prize — ERP-Design Competition (DSU Trichy)',
        detail: 'Architected enterprise resource planning security model enforcing strict role-based access control (RBAC) and audit logging.'
      },
      {
        event: "1st Prize — Strategic Problem Solving (AVINYA '25)",
        detail: 'Won 1st prize resolving complex threat escalation scenarios and designing incident response mitigation playbooks.'
      },
      {
        event: "Paper Presentation — ICIAAIEA '24",
        detail: 'Presented empirical research on adversarial prompt mitigation and hybrid intelligence for network defense.'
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
    slot: '02',
    shortTitle: 'Featured Projects',
    type: 'projects',
    eyebrow: 'PRIMARY ARSENAL // FLAGSHIP DEFENSE SYSTEMS',
    title: 'Featured Projects',
    subtitle: 'Autonomous AI SOCs, real-time LLM firewalls, and enterprise security proxies',
    desc: 'Flagship systems bridging deep learning intrusion detection, agentic SOC triage, and LLM middleware proxies.',
    tags: ['Autonomous SOC', 'LLM Red Teaming', 'PromptShield', 'ARGUS', 'MITRE ATT&CK', 'NIST CSF 2.0'],
    projects: [
      {
        name: 'Cybersicker — Autonomous Agentic SOC AI Platform',
        badge: 'Flagship Agentic SOC',
        summary: 'Dual-core SOC platform combining deep autoencoders with an LLM agentic engine (Gemini + LangChain), achieving 95%+ detection accuracy on NSL-KDD across botnet, DDoS, and ransomware. Features 5 autonomous investigation modules in Streamlit mapped to MITRE ATT&CK & NIST CSF 2.0.',
        stack: ['Python', 'LangChain', 'Gemini', 'TensorFlow', 'Streamlit', 'MITRE ATT&CK'],
        github: 'https://github.com/Vrishinram/Cybersicker'
      },
      {
        name: 'PromptShield — Defensive AI Security Middleware & Telemetry',
        badge: 'AI Firewall Proxy',
        summary: 'Multi-layered defensive security middleware protecting LLMs against prompt injection, jailbreaking, indirect injection, and system prompt leaks with sub-50ms latency. Implements hybrid pattern matching and semantic intent scoring aligned to OWASP Top 10 for LLMs.',
        stack: ['FastAPI', 'Python', 'Docker', 'OWASP Top 10 for LLMs', 'Regex Engine'],
        github: 'https://github.com/Vrishinram/PromptShield'
      },
      {
        name: 'ARGUS — Enterprise LLM Security Gateway & PII Redaction Proxy',
        badge: 'Enterprise Proxy',
        summary: 'High-performance defensive reverse proxy intercepting adversarial queries before model execution, enforcing automated PII egress redaction via regex token masking, fine-grained policies, and dynamic API rate-limiting.',
        stack: ['FastAPI', 'Python', 'Pydantic', 'REST APIs', 'Docker'],
        github: 'https://github.com/Vrishinram/ARGUS'
      },
      {
        name: 'BruteShield & Security Tooling Suite',
        badge: 'Authentication & Recon',
        summary: 'Login defense mechanism enforcing progressive account lockout and real-time IP blacklisting. Coupled with a multi-threaded Python subnet scanner auditing Class-C ranges in under 30 seconds.',
        stack: ['Python', 'Socket', 'Multi-Threading', 'Defense Engineering'],
        github: 'https://github.com/Vrishinram/BruteShield'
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
    slot: '03',
    shortTitle: 'Blue Team Systems',
    type: 'architecture',
    eyebrow: 'SYSTEM ARCHITECTURE // BLUE TEAM RESILIENCE',
    title: 'Blue Team & Systems Architecture',
    subtitle: 'Dual-core autonomous SOC pipeline, MITRE ATT&CK mapping & threat mitigation',
    desc: 'High-reliability defensive architecture coupling deep learning telemetry anomaly detection with agentic AI incident response.',
    tags: ['Autonomous SOC', 'Splunk SIEM', 'MITRE ATT&CK', 'NIST CSF 2.0', 'Agentic Triage'],
    pipeline: [
      {
        stage: '01. Telemetry Ingestion & Deep Packet Normalization',
        detail: 'Continuous stream ingestion of live traffic (DNS queries, TCP handshakes, TLS 1.3) and system logs via Splunk SIEM and Syslog. Data parsed into standardized vectors for real-time inspection.'
      },
      {
        stage: '02. Hybrid Deep Learning Anomaly Detection',
        detail: 'Deep autoencoders calculate reconstruction error deviations against baseline network traffic, flagging zero-day behavioral anomalies and suppressing over 60% of false-positive alarms.'
      },
      {
        stage: '03. Agentic Triage (LangChain + Gemini)',
        detail: 'Autonomous reasoning engine correlates indicators across 5+ heterogeneous log streams, maps techniques directly to MITRE ATT&CK and NIST CSF 2.0, and establishes blast radius.'
      },
      {
        stage: '04. Automated Mitigation & Rule Synthesis',
        detail: 'Synthesizes firewall and Snort rules on the fly, enforces DAI & 802.1X controls, and dispatches actionable incident briefs to security teams in under 2 seconds.'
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
    slot: '05',
    shortTitle: 'Interactive Demos',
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
    slot: '06',
    shortTitle: 'Custom Tooling',
    type: 'tooling',
    eyebrow: 'CUSTOM UTILITIES // DEFENSE SCRIPTS',
    title: 'Custom Tooling & CLI',
    subtitle: 'Bespoke automation tools, high-speed scanners & cryptographic analyzers',
    desc: 'Custom scripts, reconnaissance tools, and automation bots built for defensive and offensive operations.',
    tags: ['Multi-Threading', 'TCP/IP', 'Subnet Recon', 'Python', 'XOR Crypto'],
    tools: [
      {
        name: 'Multi-Threaded Port Scanner',
        desc: 'High-speed Python port scanner capable of enumerating a full Class-C subnet in under 30 seconds, reducing reconnaissance duration by 70%.',
        github: 'https://github.com/Vrishinram/Port-Checker'
      },
      {
        name: 'Layered XOR Encryption Utility',
        desc: 'Security research script demonstrating layered XOR encryption and role-based access control across 3+ internal asset categories.',
        github: 'https://github.com/Vrishinram'
      },
      {
        name: 'Security Automation Suite',
        desc: '3+ Python automation scripts simulating credential spraying, privilege escalation, and port exploitation, cutting assessment overhead by 40%.',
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
    slot: '07',
    shortTitle: 'Origin & Bio',
    type: 'bio',
    eyebrow: 'OPERATOR DOSSIER // BACKGROUND',
    title: 'Origin & Bio',
    subtitle: 'Cybersecurity engineer, academic scholar & university tech fest lead',
    desc: 'Fourth-year B.Tech Cybersecurity student with 5 industry internships and published research.',
    tags: ['B.Tech Cybersecurity', 'DSU Trichy', 'CGPA 7.3', "NEXUS '26 Lead", "Cyber Aura '25"],
    bioData: {
      degree: 'B.Tech in Computer Science and Engineering (Cybersecurity) | Current CGPA: 7.3 / 10.0',
      institution: 'Dhanalakshmi Srinivasan University (DSU), Trichy (Aug 2023 – Expected 2027)',
      philosophy: '"Security is not an afterthought or friction; it is the structural integrity of autonomous systems."',
      leadership: [
        "Event Organizer & Lead Judge, NEXUS '26 National Tech Fest: Led 15+ coordinators across 6 tracks, hosted 200+ attendees, driving +35% YoY growth.",
        "Lead Coordinator, Cyber Aura '25: Directed 4 CTF challenges and 2 expert masterclass sessions for 100+ cybersecurity participants.",
        'Coursework: Network Security, Digital Forensics, Cryptography, Incident Response & Handling, Operating Systems, DBMS, DSA, Cloud Security.'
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
    slot: '08',
    shortTitle: 'Research & Papers',
    type: 'research',
    eyebrow: 'PEER-REVIEWED RESEARCH // PUBLICATIONS',
    title: 'Vulnerabilities & Research',
    subtitle: 'First-author peer-reviewed publication in hybrid deep learning for IoT defense',
    desc: 'Published in IJNRD (Impact Factor 8.76, May 2026) introducing the IMFOHDL-ID architecture.',
    tags: ['IJNRD IF 8.76', 'BoT-IoT Dataset', '98.31% Accuracy', 'Mayfly + LSTM-DSSAE', "ICIAAIEA '24"],
    researchData: {
      title: 'Cyberattacks Detection Through IoT Environment via Hybrid Intelligence',
      journal: 'International Journal of Novel Research and Development (IJNRD), IF: 8.76, Published May 2026',
      metrics: [
        { label: '98.31%', key: 'Accuracy' },
        { label: '92.09%', key: 'Precision' },
        { label: '91.90%', key: 'F1-Score' },
        { label: '8.76', key: 'Impact Factor' }
      ],
      abstract: 'Engineered IMFOHDL-ID, a novel IoT intrusion detection architecture integrating Improved Mayfly Optimization with an LSTM-DSSAE deep autoencoder. Outperformed 6 baseline models on the comprehensive BoT-IoT benchmark dataset across 9 distinct cyberattack categories including botnet, DDoS, and ransomware.',
      conference: "Paper presentation at ICIAAIEA '24 covering adversarial mitigation and threat intelligence in autonomous AI architectures."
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
    slot: '09',
    shortTitle: 'Credentials & Certs',
    type: 'certifications',
    eyebrow: 'VERIFIED CREDENTIALS // ACCREDITATIONS',
    title: 'Credentials & Certifications',
    subtitle: 'ISO 27001 Lead Auditor, LLM security expert, and industry credentials',
    desc: 'Certified in Information Security Management Systems, LLM red teaming, and fraud prevention.',
    tags: ['ISO/IEC 27001', 'CLLMSE', 'CCEP', 'COFPS', 'Anthropic AI Fluency'],
    badges: [
      {
        code: 'ISO/IEC 27001:2022',
        name: 'Lead Auditor — Information Security Management Systems',
        issuer: 'Exemplar Global',
        desc: 'Mastered ISMS audit principles, compliance frameworks, vulnerability governance, and risk mitigation methodologies.'
      },
      {
        code: 'CLLMSE',
        name: 'Certified Large Language Model Security Expert',
        issuer: 'Global AI Security Council',
        desc: 'Specialized in prompt injection mitigation, LLM red-teaming, output drift prevention, and model guardrails.'
      },
      {
        code: 'CCEP',
        name: 'Certified Cybersecurity Educator Professional',
        issuer: 'Cybersecurity Education Institute',
        desc: 'Verified expertise in cybersecurity pedagogical instruction, laboratory defense setups, and incident scenarios.'
      },
      {
        code: 'COFPS',
        name: 'Certified Online Fraud Prevention Specialist',
        issuer: 'Fraud Defense Alliance',
        desc: 'Credential stuffing mitigation, authentication bypass prevention, and transactional security architecture.'
      },
      {
        code: 'Anthropic AI Fluency',
        name: 'AI Fluency (Foundations, Capabilities, Builders)',
        issuer: 'Anthropic',
        desc: 'Comprehensive validation in foundation models, safety boundaries, prompt engineering, and conversational alignment.'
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
    slot: '10',
    shortTitle: 'Open Source',
    type: 'opensource',
    eyebrow: 'OPEN REPOSITORIES // COMMUNITY IMPACT',
    title: 'Open Source & Community',
    subtitle: 'Open tools, public security repositories & educational knowledge sharing',
    desc: 'Sharing open-source security tools, reproducible research code, and student mentoring resources.',
    tags: ['GitHub Repos', 'Open Source', 'Security Research', 'Community'],
    repos: [
      {
        name: 'Vrishinram/Cybersicker',
        desc: 'Autonomous agentic SOC platform combining deep autoencoders with an LLM reasoning engine.',
        url: 'https://github.com/Vrishinram/Cybersicker'
      },
      {
        name: 'Vrishinram/PromptShield',
        desc: 'Defensive AI security middleware protecting LLMs against prompt injection with sub-50ms latency.',
        url: 'https://github.com/Vrishinram/PromptShield'
      },
      {
        name: 'Vrishinram/ARGUS',
        desc: 'Enterprise LLM security gateway enforcing automated PII egress redaction via regex token masking.',
        url: 'https://github.com/Vrishinram/ARGUS'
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
    slot: '11',
    shortTitle: 'Core Arsenal & Skills',
    type: 'skills',
    eyebrow: 'TECHNICAL ARSENAL // CORE COMPETENCIES',
    title: 'Core Arsenal & Skills',
    subtitle: 'Comprehensive matrix of languages, security tools, AI platforms & frameworks',
    desc: 'Extensive stack spanning SOC operations, AI/LLM security, industry frameworks, and development.',
    tags: ['Splunk SIEM', 'Wireshark', 'Python', 'LangChain', 'MITRE ATT&CK', 'NIST CSF 2.0'],
    skillMatrix: [
      {
        category: 'Security Operations & Defense',
        items: ['SOC Analysis', 'Incident Response', 'Threat Intelligence', 'Digital Forensics', 'SIEM Operations (Splunk)', 'Network Traffic Analysis (Wireshark)', 'Vulnerability Assessment (Nmap)', 'ICS/SCADA Basics', 'Kali Linux']
      },
      {
        category: 'AI & LLM Security',
        items: ['LLM Red Teaming', 'Prompt Injection Mitigation', 'Jailbreak Defense', 'LLM Safety Evaluation', 'Agentic AI Architectures', 'RAG Architectures', 'OWASP Top 10 for LLMs', 'Guardrail Implementation']
      },
      {
        category: 'Frameworks & Standards',
        items: ['MITRE ATT&CK', 'NIST CSF 2.0', 'ISO/IEC 27001:2022 (Lead Auditor)', 'OWASP Top 10']
      },
      {
        category: 'Languages & Tools',
        items: ['Python', 'Bash/Shell Scripting', 'C', 'JavaScript (ES6+)', 'SQL', 'Docker', 'Autopsy', 'Cisco Packet Tracer', 'VMware', 'Metasploit', 'Git', 'VS Code']
      },
      {
        category: 'AI & Development Frameworks',
        items: ['LangChain', 'HuggingFace', 'Scikit-learn', 'TensorFlow/Keras', 'FastAPI', 'Flask', 'REST APIs', 'MongoDB']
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
    slot: '12',
    shortTitle: 'Connect & Contact',
    type: 'contact',
    eyebrow: 'ESTABLISH LINK // SECURE CHANNEL',
    title: 'Connect & Contact',
    subtitle: 'Targeting SOC Analyst, Cyber Analyst, or AI Security Engineer roles',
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
