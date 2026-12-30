<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0B0F19,50:312E81,100:38BDF8&height=210&section=header&text=Cinematic%203D%20Portfolio&fontSize=46&fontColor=FFFFFF&fontAlignY=38&desc=Zero-Framework%20WebGL%20%26%20Custom%20GLSL%20Shader%20Experience&descAlignY=58&descSize=16" width="100%" alt="Cinematic 3D Portfolio Banner"/>

<p>
  <strong>An atmospheric 5-scene WebGL portfolio for Vrishin Ram K — featuring a double-width alpha video compositor, distressed canvas typography, an interactive Chrono timeline dial, and a depth-sorted 3D project arsenal.</strong>
</p>

<p>
  <a href="https://vrishinram.github.io/cinematic-portfolio"><img src="https://img.shields.io/badge/Live%20Experience-GitHub%20Pages-00D4AA?style=for-the-badge&logo=githubpages&logoColor=black" alt="Live Demo"/></a>
  <img src="https://img.shields.io/badge/WebGL-Custom%20GLSL%20Shaders-FF4500?style=for-the-badge&logo=webgl&logoColor=white" alt="WebGL"/>
  <img src="https://img.shields.io/badge/Stack-Vanilla%20JS%20ES%20Modules-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="Vanilla JS"/>
  <img src="https://img.shields.io/badge/Domain-Cybersecurity%20%26%20AI-38BDF8?style=for-the-badge" alt="Cybersecurity & AI"/>
</p>

<p>
  <a href="#-overview">Overview</a> &bull;
  <a href="#-the-5-cinematic-scenes">Scenes</a> &bull;
  <a href="#-architecture">Architecture</a> &bull;
  <a href="#-local-development">Quick Start</a> &bull;
  <a href="#-project-structure">Structure</a>
</p>

</div>

---

## 🌌 Overview

This zero-framework **Cinematic 3D WebGL Portfolio** showcases **Vrishin Ram K** (Cybersecurity Analyst, AI Security &amp; Red Teaming Specialist, SOC Operations). Instead of standard web templates, it renders an interactive five-scene world driven by **custom GLSL shaders**, real-time alpha video compositing, camera tracking, and pointer physics.

---

## 🎬 The 5 Cinematic Scenes

| Scene | Highlights |
| :--- | :--- |
| **01 — The Opening &amp; Wordmark** | Double-width RGB + alpha matte WebGL video compositor, distressed `VRISHIN` canvas wordmark with chromatic dispersion shaders &amp; cyber HUD |
| **02 — The Cyber &amp; AI Universe** | Floating interactive arsenal deck (`Wireshark`, `Splunk`, `Nmap`, `Metasploit`, `Burp Suite`, `Docker`, `Python`, `Kali Linux`, `Claude API`, `Gemini 2.5 Flash`, `Ghidra`, `Snort`) with bezier energy ribbons &amp; ember particles |
| **03 — The Chrono (2023–2026)** | Radial timeline clock dial tracking milestones: DSU B.Tech Genesis (2023), IIT Bombay &amp; Blockchain research (2024), 1st Place IIT Madras Hackathon &amp; Vetri SOC internship (2025), IJNRD paper (IF 8.76, 98.31%) &amp; 5 internships (2026) |
| **04 — Arsenal (3D Gallery)** | Depth-sorted 3D card deck with pointer yaw, scroll dolly &amp; System Record Modal linking to `Cybersicker`, `PromptShield`, `ARGUS`, `GuardRift`, `CyGuard`, `BruteShield`, `CyDetect`, `rootsecuity`, `IGLOO`, `CyAuth`, `Port-Checker` &amp; IoT IDS research |
| **05 — Atmospheric Finale** | WebGL smoke/fog/light-scattering shaders, Bruce Schneier quote (*"Security is not a product, it is a process."*) &amp; interactive command dock |

---

## 🏗️ Architecture

```mermaid
flowchart LR
    HTML["index.html + 5 Scene Stylesheets"] --> MAIN["src/main.js"]
    MAIN --> GL["src/gl/ (renderer, stage, shaders 1-6)"]
    GL --> S1["scene/ (Hero Matte + Wordmark)"]
    GL --> S2["scene2/ (Cyber & AI Universe)"]
    GL --> S3["scene3/ (Chrono 2023-2026 Dial)"]
    GL --> S4["scene4/ (3D Arsenal Gallery)"]
    GL --> S6["scene6/ (Finale & Command Dock)"]
```

---

## 🛠️ Local Development

```bash
git clone https://github.com/Vrishinram/cinematic-portfolio.git
cd cinematic-portfolio

python tools/serve.py 5173
```

Open **`http://localhost:5173`** in your browser.

### Timeline Shortcuts
- `http://localhost:5173/?t=end` — Jump straight to the settled hero composition
- `http://localhost:5173/?t=3.2` — Jump to the `3.2s` timeline beat

---

## 📁 Project Structure

```text
cinematic-portfolio/
├── index.html          # Semantic shell, HUD & bootloader
├── src/
│   ├── main.js         # Entry point & scene orchestration
│   ├── gl/             # WebGL renderer, stage & GLSL shaders (1-6)
│   ├── lib/            # Clip, ease & mat4 math utilities
│   ├── scene/          # Scene 01 (Opening & wordmark)
│   ├── scene2/         # Scene 02 (Cyber & AI Universe)
│   ├── scene3/         # Scene 03 (Chrono dial)
│   ├── scene4/         # Scene 04 (3D Arsenal gallery)
│   ├── scene6/         # Scene 05 (Atmospheric finale)
│   └── styles/         # Scene CSS modules
├── public/             # Fonts, textures, media, tool icons & project cards
├── tools/              # Python asset extraction, matte & local dev server
└── vercel.json
```

---

<div align="center">

<p><strong>Built with 🎬 by Vrishin Ram K</strong></p>

<p>
  <a href="https://github.com/Vrishinram"><img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"/></a>
  <a href="https://linkedin.com/in/vrishin-ram-k"><img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"/></a>
  <a href="https://portfolio-vrishinrams-projects.vercel.app"><img src="https://img.shields.io/badge/Portfolio-00D4AA?style=for-the-badge&logo=googlechrome&logoColor=black" alt="Portfolio"/></a>
</p>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0B0F19,50:312E81,100:38BDF8&height=90&section=footer" width="100%" alt="Footer Wave"/>

</div>
