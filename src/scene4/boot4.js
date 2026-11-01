// Scene four's lifecycle: rebuild the reference as living layers, then run
// the assembly. The environment is canvas (gallery.js); the twelve project
// cards are DOM buttons wearing sprites cut from the reference itself; the
// figure is the reference's own pixels, matted. Everything is placed through
// one fitCover() mapping, so the layers agree to the pixel.
//
// Interaction model:
//   pointer  -> a damped -1..1 pair; the deck yaws a couple of degrees, each
//               card drifts by its depth (near flanks move most, the far row
//               least), the figure counters gently, the plate slides opposite
//   hover    -> the card lifts toward the camera; its siblings ease back
//   scroll   -> past the intro, the whole universe dollies subtly toward you

import { createGL } from '../gl/renderer.js';
import { Gallery } from './gallery.js';
import { CARDS, PERSON, PORTRAIT, fitCover } from './layout4.js';
import { sample4, cardIn, popEase, T4 } from './timeline4.js';

const damp = (v, to, k, dt) => v + (to - v) * (1 - Math.exp(-k * dt));

export async function initGallery() {
  const section = document.getElementById('gallery');
  const canvas = document.getElementById('galleryStage');
  const deck = document.getElementById('galleryDeck');
  const person = document.getElementById('galleryPerson');
  if (!section || !canvas || !deck || !person) return null;

  const gl = createGL(canvas);
  if (!gl) {
    section.classList.add('is-fallback', 'is-set');
    return null;
  }
  const gallery = new Gallery(canvas, gl);
  await gallery.load();

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const labels = [...section.querySelectorAll('.g-label')];
  const num = document.getElementById('galleryNum');

  // ---- cards ---------------------------------------------------------------
  // far row surfaces first: entrance order is depth-sorted, back to front
  const order = CARDS.map((c, i) => i)
    .sort((a, b) => CARDS[b].depth - CARDS[a].depth);
  const rank = [];
  order.forEach((ci, k) => { rank[ci] = k; });

  const cards = CARDS.map((c, i) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'g-card';
    el.dataset.i = String(i);
    el.setAttribute('aria-label', `Sector ${c.slot || i + 1} — ${c.title}`);
    el.style.setProperty('--tint',
      `rgba(${c.tint.map((v, k) => k < 3 ? Math.round(v * 255) : v)}, 0.5)`);
    el.style.zIndex = String(10 + Math.round((1 - c.depth) * 20));
    el.style.setProperty('--i', String(i));   // float dephasing
    el.innerHTML = `<span class="g-card__in">`
      + `<img src="public/projects/${c.id}.png" alt="" draggable="false" loading="eager" decoding="async">`
      + `<span class="g-card__hud">`
      + `<span class="g-card__hud-num">${c.slot || String(i + 1).padStart(2, '0')}</span>`
      + `<span class="g-card__hud-title">${c.shortTitle || c.title}</span>`
      + `</span></span>`;
    deck.appendChild(el);
    return el;
  });
  person.style.zIndex = '34';

  // ---- project details modal -----------------------------------------------
  const pinEl = section.querySelector('.gallery__pin') || section;
  const modal = document.createElement('aside');
  modal.className = 'g-modal';
  modal.setAttribute('aria-hidden', 'true');
  modal.innerHTML = `
    <div class="g-modal__backdrop"></div>
    <div class="g-modal__box" role="dialog" aria-modal="true">
      <button type="button" class="g-modal__close" aria-label="Close details">&times;</button>
      <div class="g-modal__scrollable">
        <div class="g-modal__header">
          <span class="g-modal__eyebrow"></span>
          <h3 class="g-modal__title"></h3>
          <p class="g-modal__subtitle"></p>
        </div>
        <div class="g-modal__body"></div>
        <div class="g-modal__footer">
          <div class="g-modal__tags"></div>
          <div class="g-modal__actions"></div>
        </div>
      </div>
    </div>
  `;
  pinEl.appendChild(modal);

  const eyebrowEl = modal.querySelector('.g-modal__eyebrow');
  const titleEl = modal.querySelector('.g-modal__title');
  const subtitleEl = modal.querySelector('.g-modal__subtitle');
  const bodyEl = modal.querySelector('.g-modal__body');
  const tagsBox = modal.querySelector('.g-modal__tags');
  const actionsBox = modal.querySelector('.g-modal__actions');
  const closeBtn = modal.querySelector('.g-modal__close');
  const backdrop = modal.querySelector('.g-modal__backdrop');

  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  };
  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
  });

  cards.forEach((el, i) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const c = CARDS[i];
      modal.style.setProperty('--card-tint',
        `rgba(${c.tint.map((v, k) => k < 3 ? Math.round(v * 255) : v)}, 0.6)`);
      modal.style.setProperty('--card-tint-solid',
        `rgb(${c.tint.slice(0, 3).map(v => Math.round(v * 255)).join(',')})`);

      eyebrowEl.innerHTML = `<span class="g-modal__slot-badge">SECTOR ${c.slot || String(i + 1).padStart(2, '0')}</span> // ${c.eyebrow || 'SYSTEM DOSSIER'}`;
      titleEl.textContent = c.title;
      subtitleEl.textContent = c.subtitle || c.desc || '';

      bodyEl.innerHTML = '';
      tagsBox.innerHTML = '';
      actionsBox.innerHTML = '';

      (c.tags || []).forEach((tag) => {
        const sp = document.createElement('span');
        sp.className = 'g-modal__tag';
        sp.textContent = tag;
        tagsBox.appendChild(sp);
      });

      if (c.type === 'timeline' && c.timeline) {
        const wrap = document.createElement('div');
        wrap.className = 'g-view g-view--timeline';
        c.timeline.forEach((item) => {
          const card = document.createElement('div');
          card.className = 'g-titem';
          card.innerHTML = `
            <div class="g-titem__head">
              <div class="g-titem__role-co">
                <h4 class="g-titem__role">${item.role}</h4>
                <span class="g-titem__company">${item.company}</span>
              </div>
              <span class="g-titem__period">${item.period}</span>
            </div>
            <div class="g-titem__metrics">${item.metrics}</div>
            <p class="g-titem__summary">${item.summary}</p>
            <div class="g-titem__skills">
              ${(item.skills || []).map(s => `<span class="g-titem__pill">${s}</span>`).join('')}
            </div>
          `;
          wrap.appendChild(card);
        });
        bodyEl.appendChild(wrap);

        const lnk = document.createElement('a');
        lnk.className = 'g-modal__btn';
        lnk.href = 'https://linkedin.com/in/vrishin-ram-k';
        lnk.target = '_blank';
        lnk.rel = 'noopener noreferrer';
        lnk.innerHTML = `<span>Connect on LinkedIn</span><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 12 L12 4 M6 4 H12 V10"/></svg>`;
        actionsBox.appendChild(lnk);

        const gh = document.createElement('a');
        gh.className = 'g-modal__btn g-modal__btn--sec';
        gh.href = 'https://github.com/Vrishinram';
        gh.target = '_blank';
        gh.rel = 'noopener noreferrer';
        gh.innerHTML = `<span>Explore GitHub</span><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 12 L12 4 M6 4 H12 V10"/></svg>`;
        actionsBox.appendChild(gh);
      }
      else if (c.type === 'projects' && c.projects) {
        const wrap = document.createElement('div');
        wrap.className = 'g-view g-view--projects';
        c.projects.forEach((proj) => {
          const pCard = document.createElement('div');
          pCard.className = 'g-pcard';
          pCard.innerHTML = `
            <div class="g-pcard__header">
              <span class="g-pcard__badge">${proj.badge}</span>
              <h4 class="g-pcard__name">${proj.name}</h4>
            </div>
            <p class="g-pcard__summary">${proj.summary}</p>
            <div class="g-pcard__stack">
              ${proj.stack.map(st => `<span class="g-pcard__chip">${st}</span>`).join('')}
            </div>
            <div class="g-pcard__actions">
              <a class="g-pcard__link" href="${proj.github}" target="_blank" rel="noopener noreferrer">
                <span>View Repository</span>
                <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 12 L12 4 M6 4 H12 V10"/></svg>
              </a>
            </div>
          `;
          wrap.appendChild(pCard);
        });
        bodyEl.appendChild(wrap);

        const mainRepo = document.createElement('a');
        mainRepo.className = 'g-modal__btn';
        mainRepo.href = 'https://github.com/Vrishinram';
        mainRepo.target = '_blank';
        mainRepo.rel = 'noopener noreferrer';
        mainRepo.innerHTML = `<span>All Repositories on GitHub</span><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 12 L12 4 M6 4 H12 V10"/></svg>`;
        actionsBox.appendChild(mainRepo);
      }
      else if (c.type === 'architecture' && c.pipeline) {
        const wrap = document.createElement('div');
        wrap.className = 'g-view g-view--arch';
        const flowBox = document.createElement('div');
        flowBox.className = 'g-arch-flow';
        c.pipeline.forEach((step, idx) => {
          const stepEl = document.createElement('div');
          stepEl.className = 'g-arch-step';
          stepEl.innerHTML = `
            <div class="g-arch-step__indicator">
              <span class="g-arch-step__num">0${idx + 1}</span>
              ${idx < c.pipeline.length - 1 ? '<span class="g-arch-step__line"></span>' : ''}
            </div>
            <div class="g-arch-step__content">
              <h4 class="g-arch-step__stage">${step.stage}</h4>
              <p class="g-arch-step__detail">${step.detail}</p>
            </div>
          `;
          flowBox.appendChild(stepEl);
        });
        wrap.appendChild(flowBox);

        const callout = document.createElement('div');
        callout.className = 'g-arch-callout';
        callout.innerHTML = `
          <div class="g-arch-callout__title">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#d8b183" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            <span>Autonomous Defensive Resilience Engine</span>
          </div>
          <p class="g-arch-callout__text">
            Engineered to bridge enterprise SIEM log ingestion (50k+ logs/shift in Splunk) with zero-day deep learning threat categorization and real-time LLM agent incident response under 2 seconds.
          </p>
        `;
        wrap.appendChild(callout);
        bodyEl.appendChild(wrap);

        const rep = document.createElement('a');
        rep.className = 'g-modal__btn';
        rep.href = 'https://github.com/Vrishinram/Cybersicker';
        rep.target = '_blank';
        rep.rel = 'noopener noreferrer';
        rep.innerHTML = `<span>Inspect Architecture Source</span><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 12 L12 4 M6 4 H12 V10"/></svg>`;
        actionsBox.appendChild(rep);
      }
      else if (c.type === 'ctf') {
        const wrap = document.createElement('div');
        wrap.className = 'g-view g-view--ctf';
        if (c.stats) {
          const statsGrid = document.createElement('div');
          statsGrid.className = 'g-stat-grid';
          c.stats.forEach(st => {
            const sc = document.createElement('div');
            sc.className = 'g-stat-card';
            sc.innerHTML = `
              <span class="g-stat-card__val">${st.value}</span>
              <span class="g-stat-card__lbl">${st.label}</span>
            `;
            statsGrid.appendChild(sc);
          });
          wrap.appendChild(statsGrid);
        }
        if (c.highlights) {
          const hlist = document.createElement('div');
          hlist.className = 'g-highlight-list';
          c.highlights.forEach(hl => {
            const hitem = document.createElement('div');
            hitem.className = 'g-hitem';
            hitem.innerHTML = `
              <h4 class="g-hitem__event">${hl.event}</h4>
              <p class="g-hitem__detail">${hl.detail}</p>
            `;
            hlist.appendChild(hitem);
          });
          wrap.appendChild(hlist);
        }
        bodyEl.appendChild(wrap);

        const thm = document.createElement('a');
        thm.className = 'g-modal__btn';
        thm.href = 'https://tryhackme.com/p/Vrishinram';
        thm.target = '_blank';
        thm.rel = 'noopener noreferrer';
        thm.innerHTML = `<span>TryHackMe Profile</span><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 12 L12 4 M6 4 H12 V10"/></svg>`;
        actionsBox.appendChild(thm);
      }
      else if (c.type === 'demos' && c.demos) {
        const wrap = document.createElement('div');
        wrap.className = 'g-view g-view--demos';
        c.demos.forEach(d => {
          const dCard = document.createElement('div');
          dCard.className = 'g-dcard';
          dCard.innerHTML = `
            <div class="g-dcard__head">
              <h4 class="g-dcard__title">${d.title}</h4>
              <span class="g-dcard__pulse">LIVE ONLINE</span>
            </div>
            <p class="g-dcard__desc">${d.summary}</p>
            <div class="g-dcard__links">
              <a class="g-modal__btn g-modal__btn--live" href="${d.live}" target="_blank" rel="noopener noreferrer">
                <span>Launch Tool</span>
                <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="3" fill="#ff9d42"/><path d="M4 12 L12 4 M6 4 H12 V10"/></svg>
              </a>
              <a class="g-pcard__link" href="${d.github}" target="_blank" rel="noopener noreferrer">
                <span>GitHub Source</span>
              </a>
            </div>
          `;
          wrap.appendChild(dCard);
        });
        bodyEl.appendChild(wrap);
      }
      else if (c.type === 'tooling' && c.tools) {
        const wrap = document.createElement('div');
        wrap.className = 'g-view g-view--tooling';
        c.tools.forEach(t => {
          const tCard = document.createElement('div');
          tCard.className = 'g-tcard';
          tCard.innerHTML = `
            <div class="g-tcard__head">
              <span class="g-tcard__icon">⚡</span>
              <h4 class="g-tcard__name">${t.name}</h4>
            </div>
            <p class="g-tcard__desc">${t.desc}</p>
            <a class="g-pcard__link" href="${t.github}" target="_blank" rel="noopener noreferrer">
              <span>View Tool Source</span>
              <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 12 L12 4 M6 4 H12 V10"/></svg>
            </a>
          `;
          wrap.appendChild(tCard);
        });
        bodyEl.appendChild(wrap);
      }
      else if (c.type === 'bio' && c.bioData) {
        const wrap = document.createElement('div');
        wrap.className = 'g-view g-view--bio';
        wrap.innerHTML = `
          <div class="g-bio-section">
            <h5 class="g-bio-section__title">ACADEMIC FOUNDATION</h5>
            <div class="g-bio-card">
              <div class="g-bio-card__deg">${c.bioData.degree}</div>
              <div class="g-bio-card__inst">${c.bioData.institution}</div>
            </div>
          </div>
          <blockquote class="g-bio-quote">
            ${c.bioData.philosophy}
          </blockquote>
          <div class="g-bio-section">
            <h5 class="g-bio-section__title">LEADERSHIP &amp; COMMUNITY</h5>
            <ul class="g-bio-list">
              ${c.bioData.leadership.map(l => `<li>${l}</li>`).join('')}
            </ul>
          </div>
        `;
        bodyEl.appendChild(wrap);

        const conn = document.createElement('a');
        conn.className = 'g-modal__btn';
        conn.href = 'https://linkedin.com/in/vrishin-ram-k';
        conn.target = '_blank';
        conn.rel = 'noopener noreferrer';
        conn.innerHTML = `<span>Connect on LinkedIn</span><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 12 L12 4 M6 4 H12 V10"/></svg>`;
        actionsBox.appendChild(conn);
      }
      else if (c.type === 'research' && c.researchData) {
        const wrap = document.createElement('div');
        wrap.className = 'g-view g-view--research';
        const rd = c.researchData;
        wrap.innerHTML = `
          <div class="g-research-paper">
            <span class="g-research-badge">PEER-REVIEWED PUBLICATION</span>
            <h4 class="g-research-title">${rd.title}</h4>
            <div class="g-research-journal">${rd.journal}</div>
          </div>
          <div class="g-stat-grid g-stat-grid--res">
            ${rd.metrics.map(m => `
              <div class="g-stat-card">
                <span class="g-stat-card__val g-stat-card__val--cyan">${m.label}</span>
                <span class="g-stat-card__lbl">${m.key}</span>
              </div>
            `).join('')}
          </div>
          <div class="g-research-abstract">
            <div class="g-research-abstract__lbl">RESEARCH ABSTRACT &amp; CONTRIBUTIONS</div>
            <p>${rd.abstract}</p>
          </div>
          <div class="g-research-conf">
            <span class="g-research-conf__badge">CONFERENCE</span>
            <p>${rd.conference}</p>
          </div>
        `;
        bodyEl.appendChild(wrap);

        const paperBtn = document.createElement('a');
        paperBtn.className = 'g-modal__btn';
        paperBtn.href = 'https://ijnrd.org';
        paperBtn.target = '_blank';
        paperBtn.rel = 'noopener noreferrer';
        paperBtn.innerHTML = `<span>View Journal Reference (IJNRD)</span><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 12 L12 4 M6 4 H12 V10"/></svg>`;
        actionsBox.appendChild(paperBtn);
      }
      else if (c.type === 'certifications' && c.badges) {
        const wrap = document.createElement('div');
        wrap.className = 'g-view g-view--certs';
        const grid = document.createElement('div');
        grid.className = 'g-cert-grid';
        c.badges.forEach(b => {
          const bCard = document.createElement('div');
          bCard.className = 'g-cert-card';
          bCard.innerHTML = `
            <div class="g-cert-card__top">
              <span class="g-cert-card__code">${b.code}</span>
              <span class="g-cert-card__issuer">${b.issuer}</span>
            </div>
            <h4 class="g-cert-card__name">${b.name}</h4>
            <p class="g-cert-card__desc">${b.desc}</p>
          `;
          grid.appendChild(bCard);
        });
        wrap.appendChild(grid);
        bodyEl.appendChild(wrap);

        const vBtn = document.createElement('a');
        vBtn.className = 'g-modal__btn';
        vBtn.href = 'https://linkedin.com/in/vrishin-ram-k';
        vBtn.target = '_blank';
        vBtn.rel = 'noopener noreferrer';
        vBtn.innerHTML = `<span>Verify Badges on LinkedIn</span><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 12 L12 4 M6 4 H12 V10"/></svg>`;
        actionsBox.appendChild(vBtn);
      }
      else if (c.type === 'opensource' && c.repos) {
        const wrap = document.createElement('div');
        wrap.className = 'g-view g-view--opensource';
        c.repos.forEach(rp => {
          const rCard = document.createElement('div');
          rCard.className = 'g-rpcard';
          rCard.innerHTML = `
            <div class="g-rpcard__head">
              <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5v-9zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8V1.5z"/></svg>
              <h4 class="g-rpcard__name">${rp.name}</h4>
            </div>
            <p class="g-rpcard__desc">${rp.desc}</p>
            <a class="g-pcard__link" href="${rp.url}" target="_blank" rel="noopener noreferrer">
              <span>Inspect Codebase</span>
              <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 12 L12 4 M6 4 H12 V10"/></svg>
            </a>
          `;
          wrap.appendChild(rCard);
        });
        bodyEl.appendChild(wrap);

        const ghProfile = document.createElement('a');
        ghProfile.className = 'g-modal__btn';
        ghProfile.href = 'https://github.com/Vrishinram';
        ghProfile.target = '_blank';
        ghProfile.rel = 'noopener noreferrer';
        ghProfile.innerHTML = `<span>View Full GitHub Profile</span><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 12 L12 4 M6 4 H12 V10"/></svg>`;
        actionsBox.appendChild(ghProfile);
      }
      else if (c.type === 'skills' && c.skillMatrix) {
        const wrap = document.createElement('div');
        wrap.className = 'g-view g-view--skills';
        c.skillMatrix.forEach(sm => {
          const sSec = document.createElement('div');
          sSec.className = 'g-sm-sec';
          sSec.innerHTML = `
            <h5 class="g-sm-sec__title">${sm.category}</h5>
            <div class="g-sm-sec__chips">
              ${sm.items.map(it => `<span class="g-sm-sec__chip">${it}</span>`).join('')}
            </div>
          `;
          wrap.appendChild(sSec);
        });
        bodyEl.appendChild(wrap);
      }
      else if (c.type === 'contact') {
        const wrap = document.createElement('div');
        wrap.className = 'g-view g-view--contact';
        const chList = document.createElement('div');
        chList.className = 'g-channel-list';
        (c.channels || []).forEach(ch => {
          const elCh = document.createElement('div');
          elCh.className = 'g-channel-card';
          elCh.innerHTML = `
            <span class="g-channel-card__lbl">${ch.label}</span>
            ${ch.href ? `<a class="g-channel-card__val" href="${ch.href}" target="_blank" rel="noopener noreferrer">${ch.value}</a>` : `<span class="g-channel-card__val">${ch.value}</span>`}
          `;
          chList.appendChild(elCh);
        });
        wrap.appendChild(chList);
        bodyEl.appendChild(wrap);

        const outroBtn = document.createElement('button');
        outroBtn.type = 'button';
        outroBtn.className = 'g-modal__btn g-modal__btn--outro';
        outroBtn.style.background = 'linear-gradient(135deg, #d8b183, #ff9d42)';
        outroBtn.style.color = '#04080F';
        outroBtn.style.fontWeight = '700';
        outroBtn.innerHTML = `
          <span>Navigate to Terminal Outro</span>
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 2 L8 14 M3 9 L8 14 L13 9"/></svg>
        `;
        outroBtn.addEventListener('click', () => {
          closeModal();
          const fin = document.getElementById('fin');
          if (fin) {
            fin.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
          }
        });
        actionsBox.appendChild(outroBtn);

        const emailBtn = document.createElement('a');
        emailBtn.className = 'g-modal__btn';
        emailBtn.href = 'mailto:vrishinram4646@gmail.com';
        emailBtn.innerHTML = `<span>Send Direct Email</span><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 4 L8 9 L14 4"/></svg>`;
        actionsBox.appendChild(emailBtn);
      }
      else {
        const descP = document.createElement('p');
        descP.className = 'g-modal__desc';
        descP.textContent = c.desc || 'Cybersecurity engineering intelligence dossier.';
        bodyEl.appendChild(descP);

        if (c.live) {
          const liveBtn = document.createElement('a');
          liveBtn.className = 'g-modal__btn g-modal__btn--live';
          liveBtn.href = c.live;
          liveBtn.target = '_blank';
          liveBtn.rel = 'noopener noreferrer';
          liveBtn.innerHTML = `<span>Launch Live Demo</span>`;
          actionsBox.appendChild(liveBtn);
        }
        const repoBtn = document.createElement('a');
        repoBtn.className = 'g-modal__btn';
        repoBtn.href = c.github || 'https://github.com/Vrishinram';
        repoBtn.target = '_blank';
        repoBtn.rel = 'noopener noreferrer';
        repoBtn.innerHTML = `<span>Source Code</span>`;
        actionsBox.appendChild(repoBtn);
      }

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  // ---- placement -----------------------------------------------------------
  let portrait = false;
  function place() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const f = gallery.resize(w, h, dpr);
    portrait = w / h < 0.75;
    section.classList.toggle('is-portrait', portrait);

    for (let i = 0; i < cards.length; i++) {
      const c = CARDS[i];
      const el = cards[i];
      if (portrait) {
        const p = PORTRAIT.get(i);
        if (!p) { el.style.display = 'none'; continue; }
        el.style.display = '';
        const cw = p.w * w;
        el.style.width = `${cw}px`;
        el.style.left = `${p.cx * w - cw / 2}px`;
        el.style.top = `${p.cy * h - (cw * c.box[3] / c.box[2]) / 2}px`;
      } else {
        el.style.display = '';
        el.style.width = `${c.box[2] * f.s}px`;
        el.style.left = `${c.box[0] * f.s + f.ox}px`;
        el.style.top = `${c.box[1] * f.s + f.oy}px`;
      }
    }

    // the red 01 belongs to the composition, not the viewport corners: it
    // rides just over the hero screen's top-left, where the reference puts it
    if (num && !portrait) {
      num.style.left = `${588 * f.s + f.ox}px`;
      num.style.top = `${46 * f.s + f.oy}px`;
      num.style.fontSize = `${Math.max(10, 15 * f.s)}px`;
    }

    // The figure keeps the plate's own cover mapping in EVERY orientation:
    // he must sit exactly over the hole the extractor filled behind him, or
    // the fill's soft edge reads as a box around his silhouette.
    person.style.width = `${PERSON.w * f.s}px`;
    person.style.left = `${PERSON.x * f.s + f.ox}px`;
    person.style.top = `${PERSON.y * f.s + f.oy}px`;
  }
  place();
  let resizeId;
  window.addEventListener('resize', () => {
    clearTimeout(resizeId);
    resizeId = setTimeout(place, 140);
  });

  // ---- pointer -------------------------------------------------------------
  const ptr = { tx: 0, ty: 0, x: 0, y: 0, inside: false };
  section.addEventListener('pointermove', (e) => {
    const r = section.getBoundingClientRect();
    ptr.tx = ((e.clientX - r.left) / r.width) * 2 - 1;
    ptr.ty = ((e.clientY - r.top) / r.height) * 2 - 1;
    ptr.inside = true;
  }, { passive: true });
  section.addEventListener('pointerleave', () => { ptr.inside = false; });

  // hover: the deck learns something is hot so siblings can ease back
  deck.addEventListener('pointerover', (e) => {
    if (e.target.closest('.g-card')) deck.classList.add('is-hot');
  });
  deck.addEventListener('pointerout', (e) => {
    if (!e.relatedTarget || !e.relatedTarget.closest('.g-card')) {
      deck.classList.remove('is-hot');
    }
  });

  // ---- the clock -----------------------------------------------------------
  const state = { started: 0, running: false, visible: false, raf: 0, last: 0, set: false };

  const frame = (now) => {
    if (!state.running) return;
    const dt = Math.min(0.05, (now - state.last) / 1000 || 0.016);
    state.last = now;
    const t = reduced ? T4.live + 2 : (now - state.started) / 1000;
    const s = sample4(t);

    // scroll dolly: progress of the pin through its extra scroll room
    const r = section.getBoundingClientRect();
    const room = section.offsetHeight - window.innerHeight;
    const sp = room > 4 ? Math.min(1, Math.max(0, -r.top / room)) : 0;

    ptr.x = damp(ptr.x, ptr.inside ? ptr.tx : 0, 2.8, dt);
    ptr.y = damp(ptr.y, ptr.inside ? ptr.ty : 0, 2.8, dt);
    gallery.par.x = ptr.x;
    gallery.par.y = ptr.y;
    gallery.dolly = sp;
    gallery.render(t, s);

    // the deck yaws with the pointer - the "looking around the room" degree
    const live = s.live ? 1 : 0;
    deck.style.transform =
      `rotateY(${(ptr.x * 2.1 * live).toFixed(3)}deg) `
      + `rotateX(${(-ptr.y * 1.4 * live).toFixed(3)}deg) `
      + `scale(${(1 + sp * 0.045).toFixed(4)})`;

    for (let i = 0; i < cards.length; i++) {
      if (portrait && !PORTRAIT.get(i)) continue;
      const el = cards[i];
      const d = CARDS[i].depth;
      const e = popEase(cardIn(s.deck, rank[i], cards.length));
      const rise = (1 - e) * (0.42 * window.innerHeight);
      const str = (6 + (1 - d) * 26) * live;
      const tx = ptr.x * str;
      const ty = ptr.y * str * 0.55;
      el.style.transform =
        `translate3d(${tx.toFixed(2)}px, ${(ty + rise).toFixed(2)}px, 0) `
        + `rotateX(${((1 - e) * -24).toFixed(2)}deg) `
        + `rotateZ(${((1 - e) * (i % 2 ? 3.5 : -3.5)).toFixed(2)}deg) `
        + `scale(${(0.84 + e * 0.16).toFixed(4)})`;
      const op = Math.min(1, Math.max(0, e * 2.4));
      el.style.opacity = op.toFixed(3);
      // blur -> sharp is part of the pop; cleared once settled so hover and
      // floating never pay for a live filter
      if (e < 0.995) {
        el.style.filter = `blur(${((1 - Math.min(1, e)) * 7).toFixed(2)}px)`;
      } else if (el.style.filter) {
        el.style.filter = '';
      }
    }

    // the figure: rises into the light after his gallery is mostly up
    const pe = s.person;
    person.style.transform =
      `translate3d(${(ptr.x * -9 * live).toFixed(2)}px, `
      + `${(ptr.y * -5 * live + (1 - pe) * 34).toFixed(2)}px, 0) `
      + `scale(${(0.985 + pe * 0.015 + sp * 0.03).toFixed(4)})`;
    person.style.opacity = pe.toFixed(3);

    if (s.labels > 0 && !state.set) {
      state.set = true;
      section.classList.add('is-labels');
    }
    if (s.live) section.classList.add('is-live');

    state.raf = requestAnimationFrame(frame);
  };

  const start = () => {
    if (state.running) return;
    state.running = true;
    state.last = performance.now();
    if (!state.started) state.started = performance.now();
    state.raf = requestAnimationFrame(frame);
  };
  const stop = () => { state.running = false; cancelAnimationFrame(state.raf); };

  new IntersectionObserver((entries) => {
    for (const e of entries) {
      state.visible = e.isIntersecting;
      if (e.isIntersecting) start(); else stop();
    }
  }, { threshold: 0.22 }).observe(section);

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') stop();
    else if (state.visible) start();
  });

  labels.forEach((el, i) => el.style.setProperty('--li', String(i)));

  // review hook: canvas only (the cards are DOM; screenshot the pane for those)
  window.__shot4 = async (name = 'gallery', at = null) => {
    const t = at !== null ? at : (performance.now() - state.started) / 1000;
    gallery.render(t, sample4(t));
    const url = canvas.toDataURL('image/png');
    await fetch(`/__shot?name=${encodeURIComponent(name)}`, { method: 'POST', body: url });
    return `${canvas.width}x${canvas.height} @ t=${t.toFixed(2)}`;
  };
  window.__gallery = { gallery, state, section };

  return { gallery, section };
}
