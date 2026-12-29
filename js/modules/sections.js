(function () {
  'use strict';
  window.JJK = window.JJK || {};

  function moveGlide(bar, glide, activeBtn) {
    if (!bar || !glide || !activeBtn) return;
    const bRect = bar.getBoundingClientRect();
    const tRect = activeBtn.getBoundingClientRect();
    const x = tRect.left - bRect.left + bar.scrollLeft;
    glide.style.transform = `translate3d(${x}px, 0, 0) scaleX(${tRect.width})`;
  }

  function initSections(getScope) {
    const { ERAS, SHIBUYA_ZONES, SHIBUYA_BEATS, COLONIES, CG_RULES, CAUSAL_NODES, CAUSAL_EDGES, FINGERS, CURSED_TOOLS } = window.JJK;

    /* -----------------------------------------------------------
       SECTION 01: SIX ERAS CHRONICLE
       ----------------------------------------------------------- */
    let activeEraIdx = 0;
    const eraBar = document.getElementById('era-bar');
    const eraGlide = document.getElementById('era-glide');
    const eraStage = document.getElementById('era-stage');
    const unlockedEras = new Set();

    function renderEraContent(e) {
      const scope = getScope();
      const locked = e.spoilerLevel === 's3' && scope === 's2' && !unlockedEras.has(e.id);
      return `
        <div class="era-meta-bar">
          <h3 class="display-serif" style="font-size:clamp(1.6rem, 3vw, 2.3rem);">${e.title}</h3>
          <span class="mono-meta" style="color:var(--brass);">${e.span}</span>
        </div>
        <div style="position:relative;">
          <div class="era-rows ${locked ? 'cg-blur-content is-locked' : ''}">
            ${e.rows.map(r => `
              <div class="era-row">
                <div class="era-row-head">
                  <h4 class="era-row-title">${r.t}</h4>
                  <span class="mono-meta" style="color:var(--crimson-bright);">${r.tag}</span>
                </div>
                <p>${r.p}</p>
              </div>
            `).join('')}
          </div>
          ${locked ? `
            <div class="spoiler-shield" id="era-unlock-btn" role="button" tabindex="0">
              <span class="spoiler-pill">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                SEASON 3 SPOILER
              </span>
              <span class="spoiler-sub">Click to unblur Culling Game Pt. 1 timeline</span>
            </div>` : ''}
        </div>`;
    }

    function swapEra(idx) {
      const e = ERAS[idx];
      eraStage.classList.add('is-exiting');
      setTimeout(() => {
        eraStage.innerHTML = renderEraContent(e);
        const ub = document.getElementById('era-unlock-btn');
        if (ub) ub.addEventListener('click', () => { unlockedEras.add(e.id); swapEra(idx); });
        eraStage.classList.remove('is-exiting');
      }, 190);
    }

    ERAS.forEach((e, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'tab-btn momentum-btn' + (i === 0 ? ' is-active' : '');
      b.textContent = e.label;
      b.setAttribute('role', 'tab');
      b.addEventListener('click', () => {
        activeEraIdx = i;
        eraBar.querySelectorAll('.tab-btn').forEach((btn, bi) => btn.classList.toggle('is-active', bi === i));
        moveGlide(eraBar, eraGlide, b);
        swapEra(i);
      });
      eraBar.insertBefore(b, eraGlide);
    });
    eraStage.innerHTML = renderEraContent(ERAS[0]);
    requestAnimationFrame(() => moveGlide(eraBar, eraGlide, eraBar.querySelector('.tab-btn.is-active')));

    /* -----------------------------------------------------------
       SECTION 02: SHIBUYA 285-MIN SCHEMATIC
       ----------------------------------------------------------- */
    let curBeat = 0, playTimer = null, playSpeed = 1;
    const mapNodesG = document.getElementById('map-nodes');
    Object.entries(SHIBUYA_ZONES).forEach(([id, z]) => {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.style.cursor = 'pointer';
      g.innerHTML = `<circle cx="${z.x}" cy="${z.y}" r="5.5" fill="#050405" stroke="#F2EDE4" stroke-width="1.4"/><text x="${z.x}" y="${z.y - 12}" text-anchor="middle" fill="#B4ABA2" font-family="IBM Plex Mono" font-size="8.5" letter-spacing="0.8">${z.label}</text>`;
      g.addEventListener('click', () => {
        const idx = SHIBUYA_BEATS.findIndex(b => b.z === id);
        if (idx >= 0) { stopPlay(); setBeat(idx); }
      });
      mapNodesG.appendChild(g);
    });

    function setBeat(idx) {
      curBeat = Math.max(0, Math.min(SHIBUYA_BEATS.length - 1, idx));
      const b = SHIBUYA_BEATS[curBeat];
      const rb = document.getElementById('readout-body');
      rb.classList.add('is-swapping');
      setTimeout(() => {
        document.getElementById('ev-time').textContent = b.t;
        document.getElementById('ev-ep').textContent = b.ep;
        document.getElementById('ev-idx').textContent = `BEAT ${String(curBeat + 1).padStart(2, '0')} / ${SHIBUYA_BEATS.length}`;
        document.getElementById('ev-zone').textContent = SHIBUYA_ZONES[b.z].label;
        document.getElementById('ev-title').textContent = b.title;
        document.getElementById('ev-desc').textContent = b.d;
        document.getElementById('ev-actors').textContent = b.a;
        document.getElementById('ev-impact').textContent = b.i;
        document.getElementById('tele-gojo').textContent = b.g;
        document.getElementById('tele-fingers').textContent = b.f;
        document.getElementById('tele-curses').textContent = b.c;
        document.getElementById('tele-secrecy').textContent = b.s;
        rb.classList.remove('is-swapping');
      }, 110);

      const z = SHIBUYA_ZONES[b.z];
      document.getElementById('orbital-reticle').style.transform = `translate3d(${z.x}px, ${z.y}px, 0)`;
      document.getElementById('shrine-hazard').classList.toggle('is-active', b.sh);
      const pct = curBeat / (SHIBUYA_BEATS.length - 1);
      document.getElementById('scrub-fill').style.transform = `scaleX(${pct})`;
      const railW = document.getElementById('scrub-rail').clientWidth;
      document.getElementById('scrub-thumb').style.transform = `translate3d(${Math.max(0, pct * railW - 6)}px, -50%, 0) rotate(45deg)`;
      document.getElementById('scrub-rail').setAttribute('aria-valuenow', curBeat + 1);
    }

    function stopPlay() {
      if (playTimer) { clearInterval(playTimer); playTimer = null; }
      document.getElementById('shibuya-play').textContent = 'Play';
    }
    document.getElementById('shibuya-prev').addEventListener('click', () => { stopPlay(); setBeat(curBeat - 1); });
    document.getElementById('shibuya-next').addEventListener('click', () => { stopPlay(); setBeat(curBeat + 1); });
    document.getElementById('shibuya-speed').addEventListener('click', e => {
      playSpeed = playSpeed === 1 ? 2 : 1;
      e.target.textContent = playSpeed + '×';
      if (playTimer) { stopPlay(); document.getElementById('shibuya-play').click(); }
    });
    document.getElementById('shibuya-play').addEventListener('click', () => {
      if (playTimer) { stopPlay(); return; }
      document.getElementById('shibuya-play').textContent = 'Pause';
      playTimer = setInterval(() => setBeat(curBeat >= SHIBUYA_BEATS.length - 1 ? 0 : curBeat + 1), playSpeed === 1 ? 2200 : 1100);
    });
    const rail = document.getElementById('scrub-rail');
    rail.addEventListener('click', ev => {
      const r = rail.getBoundingClientRect();
      const pct = Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width));
      stopPlay();
      setBeat(Math.round(pct * (SHIBUYA_BEATS.length - 1)));
    });
    setBeat(0);

    /* -----------------------------------------------------------
       SECTION 03: CULLING GAME COLONY CONSOLE & RULES 1–10
       ----------------------------------------------------------- */
    let activeColony = COLONIES[0].id;
    const unlockedColonies = new Set();
    const cgLinksG = document.getElementById('cg-links');
    const cgNodesG = document.getElementById('cg-nodes');
    const cgReadout = document.getElementById('cg-readout');

    function isColonyLocked(col) {
      const scope = getScope();
      if (unlockedColonies.has(col.id)) return false;
      if (scope === 's4') return false;
      if (scope === 's2') return col.spoilerLevel === 's3' || col.spoilerLevel === 's4';
      return col.spoilerLevel === 's4';
    }

    function renderColonyMap() {
      const hub = COLONIES[0]; // Tokyo No. 1 hub
      cgLinksG.innerHTML = COLONIES.slice(1).map(c =>
        `<line x1="${hub.x}" y1="${hub.y}" x2="${c.x}" y2="${c.y}" stroke="${c.spoilerLevel === 's4' ? 'rgba(255,59,48,0.28)' : 'rgba(179,142,77,0.22)'}" stroke-width="1" stroke-dasharray="4 4"/>`
      ).join('');

      cgNodesG.innerHTML = COLONIES.map(c => {
        const isSel = c.id === activeColony;
        const locked = isColonyLocked(c);
        const col = c.spoilerLevel === 's4' ? '#FF3B30' : (c.id === 'tokyo1' ? '#B38E4D' : '#6BA3BF');
        const label = (locked && c.spoilerLevel === 's4') ? 'LOCKED [S4]' : c.name.replace(' Colony', '');
        const ly = c.id === 'tokyo2' ? c.y + 18 : c.y - 12;
        return `<g class="cg-node" data-cid="${c.id}">
          ${isSel ? `<circle cx="${c.x}" cy="${c.y}" r="14" fill="none" stroke="${col}" stroke-width="1.4" class="colony-ring"/>` : ''}
          <circle cx="${c.x}" cy="${c.y}" r="${isSel ? 7 : 5}" fill="${isSel ? col : '#050405'}" stroke="${col}" stroke-width="1.8"/>
          <text x="${c.x}" y="${ly}" text-anchor="middle" fill="${isSel ? '#F2EDE4' : '#B4ABA2'}" font-family="IBM Plex Mono" font-size="8.5" letter-spacing="0.6">${label}</text>
        </g>`;
      }).join('');

      cgNodesG.querySelectorAll('.cg-node').forEach(g => {
        g.addEventListener('click', () => {
          activeColony = g.dataset.cid;
          renderColonyMap();
          renderColonyReadout();
        });
      });
    }

    function renderColonyReadout() {
      const col = COLONIES.find(c => c.id === activeColony) || COLONIES[0];
      const locked = isColonyLocked(col);
      const badgeColor = col.spoilerLevel === 's4' ? 'var(--crimson-bright)' : 'var(--brass)';
      cgReadout.innerHTML = `
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-bottom:14px; border-bottom:1px solid var(--rule);">
            <span class="mono-meta" style="color:${badgeColor};">${col.status}</span>
            <span class="mono-meta">${col.spoilerLevel.toUpperCase()}</span>
          </div>
          <h3 class="display-serif" style="font-size:1.9rem; margin-top:16px;">${col.name}</h3>
          <div class="mono-meta" style="margin-top:4px; color:var(--ink-secondary);">${col.region}</div>

          <div class="cg-blur-wrap" style="margin-top:20px;">
            <div class="cg-blur-content ${locked ? 'is-locked' : ''}">
              <div class="mono-meta" style="color:var(--brass);">Key Players</div>
              <p style="margin:6px 0 14px; font-size:0.86rem; color:var(--ink-primary); line-height:1.5;">${col.keyPlayers}</p>
              <div class="mono-meta" style="color:var(--crimson-bright);">Status / Events</div>
              <p style="margin:6px 0 12px; font-size:0.88rem; color:var(--ink-secondary); line-height:1.6;">${col.summary}</p>
              <div class="mono-meta" style="color:var(--slate-bright);">Outcome</div>
              <p style="margin:6px 0 0; font-size:0.85rem; color:var(--ink-primary);">${col.outcome}</p>
            </div>
            ${locked ? `
              <div class="spoiler-shield" id="cg-unlock-btn" role="button" tabindex="0">
                <span class="spoiler-pill">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                  ${col.spoilerLevel === 's4' ? 'S4 / MANGA SPOILER' : 'S3 SPOILER'}
                </span>
                <span class="spoiler-sub">Click to unblur ${col.name}</span>
              </div>` : ''}
          </div>
        </div>
        <div class="mono-meta" style="margin-top:18px; display:flex; justify-content:space-between;">
          <span>SELECT ANY BARRIER ON MAP</span>
          <span>10 COLONIES TOTAL</span>
        </div>`;
      const btn = document.getElementById('cg-unlock-btn');
      if (btn) btn.addEventListener('click', () => { unlockedColonies.add(col.id); renderColonyMap(); renderColonyReadout(); });
    }

    function renderRules() {
      const scope = getScope();
      document.getElementById('cg-rules-grid').innerHTML = CG_RULES.map(r => {
        const redact = scope === 's2' && (r.num === '09' || r.num === '10');
        return `<div class="cg-rule-card">
          <div class="cg-rule-num">${r.num}</div>
          <div>
            <div class="cg-rule-title">${r.title} · <span style="color:var(--crimson-bright);">${r.tag}</span></div>
            <p class="cg-rule-body ${redact ? 'spoiler-text-blur' : ''}" ${redact ? 'title="Click to reveal S3 rule"' : ''}>${r.body}</p>
          </div>
        </div>`;
      }).join('');
      document.querySelectorAll('#cg-rules-grid .spoiler-text-blur').forEach(el => {
        el.addEventListener('click', () => el.classList.toggle('is-revealed'));
      });
    }

    renderColonyMap();
    renderColonyReadout();
    renderRules();

    /* -----------------------------------------------------------
       SECTION 04: 16-NODE CAUSALITY DOMINO WEB
       ----------------------------------------------------------- */
    const cSvg = document.getElementById('causality-svg');
    const cMap = Object.fromEntries(CAUSAL_NODES.map(n => [n.id, n]));
    const eHtml = CAUSAL_EDGES.map(([a, b]) => {
      const na = cMap[a], nb = cMap[b];
      const x1 = na.x + (na.w || 168) / 2, y1 = na.y + 27;
      const x2 = nb.x + (nb.w || 168) / 2, y2 = nb.y + 27;
      const mx = (x1 + x2) / 2;
      return `<path class="causal-edge" data-f="${a}" data-t="${b}" d="M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}" fill="none" stroke="rgba(242,237,228,0.16)" stroke-width="1.4"/>`;
    }).join('');
    const nHtml = CAUSAL_NODES.map(n => {
      const w = n.w || 168;
      const sc = n.tier === 's3' ? '#FF3B30' : '#B38E4D';
      return `<g class="causal-node" data-id="${n.id}" transform="translate(${n.x},${n.y})">
        <rect width="${w}" height="54" fill="#140c0e" stroke="${n.tier === 's3' ? 'rgba(255,59,48,0.45)' : 'rgba(242,237,228,0.26)'}" stroke-width="1"/>
        <text x="12" y="20" fill="${sc}" font-family="IBM Plex Mono" font-size="8.8" letter-spacing="0.9">${n.s}</text>
        <text x="12" y="38" fill="#F2EDE4" font-family="IBM Plex Sans" font-size="11.2" font-weight="500">${n.t}</text>
      </g>`;
    }).join('');
    cSvg.innerHTML = `<g>${eHtml}</g><g>${nHtml}</g>`;

    function selectCausal(id) {
      const up = new Set([id]), down = new Set([id]);
      const wu = c => CAUSAL_EDGES.forEach(([a, b]) => { if (b === c && !up.has(a)) { up.add(a); wu(a); } });
      const wd = c => CAUSAL_EDGES.forEach(([a, b]) => { if (a === c && !down.has(b)) { down.add(b); wd(b); } });
      wu(id); wd(id);
      const rel = new Set([...up, ...down]);
      cSvg.querySelectorAll('.causal-node').forEach(g => {
        const nid = g.dataset.id;
        g.style.opacity = rel.has(nid) ? '1' : '0.16';
        g.querySelector('rect').setAttribute('stroke', nid === id ? '#F2EDE4' : up.has(nid) ? '#6BA3BF' : down.has(nid) ? '#FF3B30' : 'rgba(242,237,228,0.2)');
      });
      cSvg.querySelectorAll('.causal-edge').forEach(p => {
        const f = p.dataset.f, t = p.dataset.t;
        const isUp = up.has(f) && up.has(t), isDown = down.has(f) && down.has(t);
        p.classList.toggle('is-flow', isUp || isDown);
        p.setAttribute('stroke', isUp ? '#6BA3BF' : isDown ? '#FF3B30' : 'rgba(242,237,228,0.12)');
        p.style.opacity = (isUp || isDown) ? '1' : '0.12';
      });
      const node = cMap[id];
      document.getElementById('causal-tag').textContent = `${node.s} // ${node.t.toUpperCase()}`;
      document.getElementById('causal-desc').textContent = `Tracing ${up.size - 1} upstream causes (Slate) and ${down.size - 1} downstream consequences (Crimson).`;
    }
    cSvg.querySelectorAll('.causal-node').forEach(g => g.addEventListener('click', () => selectCausal(g.dataset.id)));
    document.getElementById('causal-reset').addEventListener('click', () => {
      cSvg.querySelectorAll('.causal-node').forEach(g => { g.style.opacity = '1'; g.querySelector('rect').setAttribute('stroke', 'rgba(242,237,228,0.26)'); });
      cSvg.querySelectorAll('.causal-edge').forEach(p => { p.classList.remove('is-flow'); p.setAttribute('stroke', 'rgba(242,237,228,0.16)'); p.style.opacity = '1'; });
      document.getElementById('causal-tag').textContent = 'CLICK ANY NODE TO TRACE LINEAGE';
      document.getElementById('causal-desc').textContent = 'A millennium-old scheme fused with a single 2006 assassination—snowballing from Geto’s defection through Shibuya, Tengen’s truth, and the ten colonies.';
    });

    /* -----------------------------------------------------------
       SECTION 05: 20-FINGER LEDGER & SPECIAL GRADE TOOLS
       ----------------------------------------------------------- */
    const fGrid = document.getElementById('finger-grid');
    FINGERS.forEach((meta, i) => {
      const ok = i < 15;
      const cell = document.createElement('button');
      cell.type = 'button';
      cell.className = 'finger-cell momentum-btn' + (ok ? '' : ' is-missing');
      cell.style.border = ok ? '0' : '1px dashed rgba(242,237,228,0.18)';
      cell.innerHTML = `<svg width="18" height="28" viewBox="0 0 18 28" aria-hidden="true"><rect x="5" y="2" width="8" height="24" rx="3" fill="${ok ? 'rgba(204,41,41,0.24)' : 'none'}" stroke="${ok ? '#FF3B30' : '#756B66'}" stroke-width="1.2"/><line x1="5" y1="11" x2="13" y2="11" stroke="${ok ? '#B38E4D' : '#756B66'}" stroke-width="1"/></svg><span class="mono-meta" style="color:${ok ? 'var(--ink-primary)' : 'var(--ink-faint)'};">F-${String(i+1).padStart(2,'0')}</span><span class="mono-meta" style="font-size:8.5px; color:${ok ? 'var(--crimson-bright)' : 'var(--ink-faint)'};">${ok ? 'CONSUMED' : 'UNKNOWN'}</span>`;
      const show = () => {
        document.getElementById('finger-detail-title').textContent = `RELIC F-${String(i+1).padStart(2,'0')} // ${ok ? 'CONSUMED' : 'UNACCOUNTED'}`;
        document.getElementById('finger-detail-meta').textContent = meta;
      };
      cell.addEventListener('mouseenter', show);
      cell.addEventListener('click', show);
      fGrid.appendChild(cell);
    });

    function renderTools() {
      const scope = getScope();
      document.getElementById('tools-grid').innerHTML = CURSED_TOOLS.map(t => {
        const blur = scope === 's2' && t.tier === 's3';
        return `<div class="tool-card">
          <div style="display:flex; justify-content:space-between; gap:8px;">
            <span class="mono-meta" style="color:var(--brass);">${t.jp}</span>
            <span class="mono-meta" style="color:${t.tier === 's3' ? 'var(--crimson-bright)' : 'var(--ink-faint)'};">${t.tier.toUpperCase()}</span>
          </div>
          <h4 class="tool-name">${t.name}</h4>
          <div class="mono-meta" style="color:var(--slate-bright); font-size:9px;">${t.status}</div>
          <p class="tool-desc ${blur ? 'spoiler-text-blur' : ''}">${t.desc}</p>
        </div>`;
      }).join('');
      document.querySelectorAll('#tools-grid .spoiler-text-blur').forEach(el => {
        el.addEventListener('click', () => el.classList.toggle('is-revealed'));
      });
    }
    renderTools();

    /* -----------------------------------------------------------
       SECTION 06: GRADES & THREAT HIERARCHY
       ----------------------------------------------------------- */
    const RANKS = [
      { g: 'GRADE 4', eq: 'Wooden Bat', s: 0.16, c: '#756B66', ex: 'Maki Zenin (prior clan suppression)' },
      { g: 'GRADE 3', eq: 'Handgun', s: 0.28, c: '#756B66', ex: 'Nobara Kugisaki, Mai Zenin, Kasumi Miwa' },
      { g: 'GRADE 2', eq: 'Shotgun', s: 0.44, c: '#B38E4D', ex: 'Megumi Fushiguro, Takuma Ino, Panda (Semi-2)' },
      { g: 'GRADE 1', eq: 'Tank', s: 0.68, c: '#B38E4D', ex: 'Kento Nanami, Aoi Todo, Mei Mei, Atsuya Kusakabe, Hiromi Higuruma (Tokyo #1)' },
      { g: 'SPECIAL GRADE CURSE', eq: 'Carpet Bombing', s: 0.85, c: '#CC2929', ex: 'Jogo, Hanami, Dagon, Mahito, Choso, Kurourushi [S4]' },
      { g: 'SPECIAL GRADE SORCERER', eq: 'Overthrow a Nation', s: 1.0, c: '#FF3B30', ex: 'Satoru Gojo, Yuta Okkotsu, Yuki Tsukumo, Suguru Geto' }
    ];
    const ranksWrap = document.getElementById('ranks-container');
    ranksWrap.innerHTML = RANKS.map(r => `
      <div class="rank-row" style="--scale:${r.s};">
        <div>
          <div class="mono-meta" style="color:var(--ink-primary);">${r.g}</div>
          <div class="mono-meta" style="color:var(--brass); margin-top:4px;">${r.eq}</div>
        </div>
        <div class="rank-bar-track"><div class="rank-bar-fill" style="background:${r.c};"></div></div>
        <div style="font-size:0.84rem; color:var(--ink-secondary);">${r.ex}</div>
      </div>`).join('');
    const rankObs = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) en.target.classList.add('is-visible'); });
    }, { threshold: 0.15 });
    ranksWrap.querySelectorAll('.rank-row').forEach(r => rankObs.observe(r));

    /* -----------------------------------------------------------
       SECTION 08: DECREE 047 + S3 EXECUTION STATUS
       ----------------------------------------------------------- */
    function renderDecree() {
      const s3On = getScope() !== 's2';
      const clauses = [
        { n: '01', re: 'Re: Suguru Geto (Kenjaku)', txt: 'Suguru Geto is confirmed alive. His death sentence is formally reissued.', st: s3On ? 'Revealed: Kenjaku' : 'Death Sentence' },
        { n: '02', re: 'Re: Satoru Gojo', txt: 'Satoru Gojo is deemed an accomplice to Shibuya and permanently exiled. Removing his seal is a criminal act.', st: s3On ? 'Sealed · Back Gate Key' : 'Exiled' },
        { n: '03', re: 'Re: Masamichi Yaga', txt: 'Principal Masamichi Yaga is held accountable for inciting Geto and Gojo and sentenced to death.', st: s3On ? 'Executed (S3)' : 'Exec. Ordered' },
        { n: '04', re: 'Re: Yuji Itadori', txt: 'The indefinite suspension of Yuji Itadori’s execution is revoked. Execution is to be carried out immediately.', st: s3On ? 'Staged Death / Alive' : 'Reinstated' },
        { n: '05', re: 'Re: Appointed Executioner', txt: 'Special Grade Sorcerer Yuta Okkotsu is formally appointed as Yuji Itadori’s executioner.', st: s3On ? 'Allied via RCT Bluff' : 'Assigned' }
      ];
      document.getElementById('decree-clauses').innerHTML = clauses.map(c => `
        <div class="decree-clause">
          <div class="decree-num">${c.n}</div>
          <div>
            <div class="mono-meta" style="color:rgba(23,20,18,0.62);">${c.re}</div>
            <p style="margin:4px 0 0; font-size:1rem; font-weight:500;">${c.txt}</p>
          </div>
          <div class="decree-stamp">${c.st}</div>
        </div>`).join('');
    }
    renderDecree();

    function refreshForScope() {
      swapEra(activeEraIdx);
      renderColonyMap();
      renderColonyReadout();
      renderRules();
      renderTools();
      renderDecree();
    }

    return { refreshForScope, moveGlide };
  }

  window.JJK.Sections = { initSections, moveGlide };
})();
