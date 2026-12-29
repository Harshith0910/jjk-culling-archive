(function () {
  'use strict';
  window.JJK = window.JJK || {};

  const FACTIONS = [
    { id: 'ALL', label: 'ALL [68]' },
    { id: 'TOKYO', label: 'TOKYO' },
    { id: 'KYOTO', label: 'KYOTO' },
    { id: 'INDEP', label: 'INDEP / CLANS' },
    { id: 'CULLING', label: 'CULLING PLAYERS' },
    { id: 'CURSE_USERS', label: 'CURSE USERS' },
    { id: 'CURSES', label: 'CURSED SPIRITS' }
  ];

  function initRegistry(getScope, setScope, onToast) {
    const { CHARACTERS, Portraits, Sections } = window.JJK;

    let curFaction = 'ALL';
    let curQuery = '';
    let plateMode = 'stills';
    let filteredChars = [...CHARACTERS];
    let activeCharIdx = 0;
    let lastTriggerEl = null;

    const artMap = new Map();      // id -> { url, source: 'ANIME' | 'MANGA' }
    const localStills = new Map(); // id -> objectURL
    const unblurredIds = new Set(); // per-card Reddit click-to-reveal overrides

    const grid = document.getElementById('registry-grid');
    const empty = document.getElementById('registry-empty');
    const fBar = document.getElementById('faction-bar');
    const fGlide = document.getElementById('faction-glide');
    const syncStatus = document.getElementById('sync-status');
    const metricBlurred = document.getElementById('metric-blurred');

    function isBlurred(c) {
      if (unblurredIds.has(c.id)) return false;
      const scope = getScope();
      if (scope === 's4') return false;
      if (scope === 's2') return c.spoilerLevel === 's3' || c.spoilerLevel === 's4';
      return c.spoilerLevel === 's4';
    }

    function getDisplayFields(c) {
      const s3On = getScope() !== 's2';
      return {
        role: (s3On && c.roleS3) ? c.roleS3 : c.role,
        grade: (s3On && c.gradeS3) ? c.gradeS3 : c.grade,
        status: (s3On && c.statusS3) ? c.statusS3 : c.status,
        tech: (s3On && c.techS3) ? c.techS3 : c.tech,
        summary: (s3On && c.s3Summary) ? `${c.summary} ${c.s3Summary}` : c.summary
      };
    }

    function getStillEntry(c) {
      if (localStills.has(c.id)) return { url: localStills.get(c.id), source: 'LOCAL' };
      if (c.lockInk) return null;
      return artMap.get(c.id) || null;
    }

    function updateBlurredCounter() {
      const count = CHARACTERS.filter(c => isBlurred(c)).length;
      if (metricBlurred) {
        metricBlurred.textContent = count === 0 ? '0 LOCKED' : `${count} BLURRED`;
      }
    }

    // Faction tabs
    FACTIONS.forEach((f, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'tab-btn momentum-btn' + (i === 0 ? ' is-active' : '');
      b.textContent = f.label;
      b.addEventListener('click', () => {
        curFaction = f.id;
        fBar.querySelectorAll('.tab-btn').forEach(btn => btn.classList.toggle('is-active', btn === b));
        Sections.moveGlide(fBar, fGlide, b);
        render();
      });
      fBar.insertBefore(b, fGlide);
    });
    requestAnimationFrame(() => Sections.moveGlide(fBar, fGlide, fBar.querySelector('.tab-btn.is-active')));

    // Render mode switch (Artwork vs Sumi Ink)
    function setMode(mode) {
      plateMode = mode;
      document.getElementById('mode-stills').classList.toggle('is-active', mode === 'stills');
      document.getElementById('mode-ink').classList.toggle('is-active', mode === 'ink');
      document.getElementById('mode-glide').style.transform = mode === 'stills' ? 'translate3d(0,0,0)' : 'translate3d(100%,0,0)';
      grid.querySelectorAll('.plate-card').forEach(el => el.classList.toggle('show-stills', mode === 'stills'));
    }
    document.getElementById('mode-stills').addEventListener('click', () => setMode('stills'));
    document.getElementById('mode-ink').addEventListener('click', () => setMode('ink'));

    function eyeOffSvg() {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`;
    }

    function render() {
      updateBlurredCounter();
      const q = curQuery.trim().toLowerCase();
      filteredChars = CHARACTERS.filter(c => {
        const d = getDisplayFields(c);
        const mf = curFaction === 'ALL' || c.faction === curFaction;
        const mq = !q || [c.name, c.jp, c.debut, c.faction, d.role, d.grade, d.status, d.tech, c.spoilerLevel].join(' ').toLowerCase().includes(q);
        return mf && mq;
      });

      if (!filteredChars.length) {
        grid.innerHTML = '';
        empty.style.display = 'block';
        return;
      }
      empty.style.display = 'none';

      grid.innerHTML = filteredChars.map((c, fi) => {
        const d = getDisplayFields(c);
        const blurred = isBlurred(c);
        const entry = getStillEntry(c);
        const tierCls = c.spoilerLevel === 's4' ? 'tier-s4' : c.spoilerLevel === 's3' ? 'tier-s3' : 'tier-s2';
        const tierText = c.spoilerLevel === 's4' ? 'S4 / MANGA' : c.spoilerLevel === 's3' ? 'S3 PT.1' : 'S1–S2';
        const sColor = /Deceased|Absorbed|Released|Executed/i.test(d.status)
          ? 'var(--crimson-bright)'
          : /Sealed|Critical|Unknown|Spoiler/i.test(d.status)
            ? 'var(--brass)'
            : 'var(--slate-bright)';

        return `<article class="plate-card ${entry ? 'has-still' : ''} ${plateMode === 'stills' ? 'show-stills' : ''} ${c.spoilerLevel === 's4' ? 'is-s4-badge' : ''}" data-fi="${fi}" data-cid="${c.id}" tabindex="0" role="button" aria-label="Open dossier for ${c.name}">
          <div class="card-glare" aria-hidden="true"></div>
          <div class="portrait-box ${blurred ? 'is-spoiler-blurred' : ''}">
            <span class="plate-tier-badge ${tierCls}">${tierText}</span>
            ${entry ? `<span class="plate-art-badge">${entry.source}</span>` : ''}
            ${Portraits.renderInkPlate(c)}
            ${entry ? `<img class="portrait-img" src="${entry.url}" alt="${blurred ? 'Spoiler protected portrait' : c.name}" loading="lazy" decoding="async" referrerpolicy="no-referrer"/>` : ''}
            ${blurred ? `
              <div class="spoiler-shield" data-unblur="${c.id}" title="Click to reveal spoiler portrait">
                <span class="spoiler-pill">${eyeOffSvg()} SPOILER</span>
                <span class="spoiler-sub">${c.spoilerLevel === 's4' ? 'S4 / Manga · Tap to peek' : 'S3 Pt.1 · Tap to peek'}</span>
              </div>` : ''}
          </div>
          <div class="plate-meta">
            <div>
              <h3 class="plate-name">${c.name}</h3>
              <p class="plate-role ${blurred ? 'spoiler-text-blur' : ''}">${d.role}</p>
            </div>
            <div class="plate-foot">
              <span style="color:var(--ink-faint);">${d.grade.split(' ')[0]}</span>
              <span style="color:${sColor};">${blurred ? 'REDACTED' : d.status.split(' (')[0]}</span>
            </div>
          </div>
        </article>`;
      }).join('');

      // Attach card interactions: Reddit unblur vs open drawer + 3D tilt-sheen hover
      grid.querySelectorAll('.plate-card').forEach(card => {
        const fi = Number(card.dataset.fi);
        const cid = Number(card.dataset.cid);

        const shield = card.querySelector('.spoiler-shield');
        if (shield) {
          shield.addEventListener('click', e => {
            e.stopPropagation();
            unblurredIds.add(cid);
            if (onToast) onToast(`Unblurred ${filteredChars[fi].name} (this session only)`);
            render();
          });
        }

        card.addEventListener('click', () => {
          lastTriggerEl = card;
          openDrawer(fi);
        });
        card.addEventListener('keydown', e => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            lastTriggerEl = card;
            openDrawer(fi);
          }
        });

        // Cursor-tracked 3D foil tilt & crimson specular sheen
        card.addEventListener('pointermove', e => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          const rx = (0.5 - py) * 9;
          const ry = (px - 0.5) * 9;
          card.style.transform = `perspective(800px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
          card.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
          card.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
        });
        card.addEventListener('pointerleave', () => {
          card.style.transform = '';
        });
      });
    }

    document.getElementById('reg-search').addEventListener('input', e => {
      curQuery = e.target.value;
      render();
    });

    function resetFilters() {
      curFaction = 'ALL';
      curQuery = '';
      document.getElementById('reg-search').value = '';
      const first = fBar.querySelector('.tab-btn');
      fBar.querySelectorAll('.tab-btn').forEach((b, i) => b.classList.toggle('is-active', i === 0));
      Sections.moveGlide(fBar, fGlide, first);
      render();
    }
    document.getElementById('reg-reset').addEventListener('click', resetFilters);
    document.getElementById('empty-reset').addEventListener('click', resetFilters);

    // Drawer logic
    const drawerPanel = document.getElementById('drawer-panel');
    const drawerBack = document.getElementById('drawer-backdrop');
    const drawerSpoilerBtn = document.getElementById('drawer-spoiler-btn');
    const siteHeader = document.getElementById('site-header');
    const localInput = document.getElementById('local-still-input');

    function populateDrawer(c) {
      const d = getDisplayFields(c);
      const blurred = isBlurred(c);
      const entry = getStillEntry(c);
      const scope = getScope();
      const s4Allowed = scope === 's4';

      document.getElementById('drawer-plate-id').textContent = `PLT-${String(c.id).padStart(2, '0')} // ${c.faction} · ${c.debut}`;
      if (blurred || unblurredIds.has(c.id)) {
        drawerSpoilerBtn.style.display = 'inline-flex';
        drawerSpoilerBtn.textContent = blurred ? 'Reveal Spoiler' : 'Re-Blur';
        drawerSpoilerBtn.onclick = () => {
          if (blurred) unblurredIds.add(c.id);
          else unblurredIds.delete(c.id);
          populateDrawer(c);
          render();
        };
      } else {
        drawerSpoilerBtn.style.display = 'none';
      }

      document.getElementById('drawer-body').innerHTML = `
        <div class="drawer-grid">
          <div class="portrait-box ${blurred ? 'is-spoiler-blurred' : ''}" style="border:1px solid var(--rule-red);">
            ${Portraits.renderInkPlate(c)}
            ${entry ? `<img class="portrait-img" src="${entry.url}" alt="${c.name}" style="opacity:1; filter:${blurred ? '' : 'none'};"/>` : ''}
            ${blurred ? `
              <div class="spoiler-shield" id="dr-unblur-shield">
                <span class="spoiler-pill">${eyeOffSvg()} SPOILER</span>
                <span class="spoiler-sub">Click to reveal</span>
              </div>` : ''}
          </div>
          <div>
            <div class="mono-meta" style="color:var(--brass);">${c.jp}</div>
            <h2 id="drawer-name" class="display-serif" style="font-size:2rem; margin-top:6px;">${c.name}</h2>
            <p class="${blurred ? 'spoiler-text-blur' : ''}" style="font-size:0.88rem; color:var(--ink-secondary); margin:8px 0 12px;">${d.role}</p>
            <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:12px;">
              <span class="plate-tier-badge ${c.spoilerLevel === 's4' ? 'tier-s4' : c.spoilerLevel === 's3' ? 'tier-s3' : 'tier-s2'}" style="position:static;">
                ${c.spoilerLevel === 's4' ? 'SEASON 4 / MANGA' : c.spoilerLevel === 's3' ? 'SEASON 3 PART 1' : 'SEASONS 1–2 / FILM 0'}
              </span>
              ${entry ? `<span class="plate-art-badge" style="position:static;">ART: ${entry.source}</span>` : `<span class="plate-art-badge" style="position:static;">ART: SUMI INK</span>`}
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
              <button type="button" id="btn-attach-still" class="btn-editorial btn-sm momentum-btn">Attach Local Still</button>
              ${localStills.has(c.id) ? `<button type="button" id="btn-revert-still" class="btn-editorial btn-sm momentum-btn" style="color:var(--crimson-bright);">Revert Still</button>` : ''}
            </div>
          </div>
        </div>

        <div class="drawer-stats">
          <div class="drawer-stat">
            <div class="mono-meta">Classification</div>
            <div class="${blurred ? 'spoiler-text-blur' : ''}" style="font-size:0.88rem; color:var(--brass); margin-top:4px;">${d.grade}</div>
          </div>
          <div class="drawer-stat">
            <div class="mono-meta">Current Status</div>
            <div class="${blurred ? 'spoiler-text-blur' : ''}" style="font-size:0.88rem; color:var(--ink-primary); margin-top:4px;">${d.status}</div>
          </div>
        </div>

        <div class="drawer-box">
          <div class="mono-meta">Cursed Technique / Arsenal</div>
          <div class="${blurred ? 'spoiler-text-blur' : ''}" style="font-size:0.9rem; color:var(--slate-bright); margin-top:6px;">${d.tech}</div>
        </div>

        <div class="drawer-box">
          <div class="mono-meta">Archival Record</div>
          <p class="${blurred ? 'spoiler-text-blur' : ''}" style="font-size:0.92rem; color:var(--ink-secondary); line-height:1.68; margin:8px 0 0;">${d.summary}</p>
        </div>

        ${c.s4Tease ? `
          <div class="drawer-box" style="border-color:var(--rule-red);">
            <div class="mono-meta" style="color:var(--crimson-bright);">Season 4 / Manga Preview Note (Click to ${s4Allowed ? 'toggle' : 'peek'})</div>
            <p class="${s4Allowed ? '' : 'spoiler-text-blur'}" style="font-size:0.88rem; color:var(--ink-secondary); line-height:1.6; margin:8px 0 0;">${c.s4Tease}</p>
          </div>` : ''}`;

      const ds = document.getElementById('dr-unblur-shield');
      if (ds) ds.addEventListener('click', () => { unblurredIds.add(c.id); populateDrawer(c); render(); });
      document.querySelectorAll('#drawer-body .spoiler-text-blur').forEach(el => {
        el.addEventListener('click', () => el.classList.toggle('is-revealed'));
      });
      document.getElementById('btn-attach-still')?.addEventListener('click', () => localInput.click());
      document.getElementById('btn-revert-still')?.addEventListener('click', () => {
        localStills.delete(c.id);
        populateDrawer(c);
        render();
      });
    }

    localInput.addEventListener('change', () => {
      const file = localInput.files && localInput.files[0];
      if (!file) return;
      const c = filteredChars[activeCharIdx];
      if (!c) return;
      localStills.set(c.id, URL.createObjectURL(file));
      populateDrawer(c);
      render();
      localInput.value = '';
    });

    function openDrawer(fi) {
      activeCharIdx = fi;
      const c = filteredChars[fi];
      if (!c) return;
      populateDrawer(c);
      const sbw = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = sbw + 'px';
      siteHeader.style.paddingRight = sbw + 'px';
      drawerBack.classList.add('is-open');
      drawerPanel.classList.add('is-open');
    }

    function openDrawerById(id) {
      const idxInFiltered = filteredChars.findIndex(c => c.id === id);
      if (idxInFiltered >= 0) {
        openDrawer(idxInFiltered);
      } else {
        resetFilters();
        const idx = filteredChars.findIndex(c => c.id === id);
        if (idx >= 0) openDrawer(idx);
      }
    }

    function closeDrawer() {
      drawerBack.classList.remove('is-open');
      drawerPanel.classList.remove('is-open');
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
      siteHeader.style.paddingRight = '';
      if (lastTriggerEl) { lastTriggerEl.focus(); lastTriggerEl = null; }
    }

    document.getElementById('drawer-close').addEventListener('click', closeDrawer);
    drawerBack.addEventListener('click', closeDrawer);
    document.getElementById('drawer-prev').addEventListener('click', () => {
      if (!filteredChars.length) return;
      activeCharIdx = (activeCharIdx - 1 + filteredChars.length) % filteredChars.length;
      populateDrawer(filteredChars[activeCharIdx]);
    });
    document.getElementById('drawer-next').addEventListener('click', () => {
      if (!filteredChars.length) return;
      activeCharIdx = (activeCharIdx + 1) % filteredChars.length;
      populateDrawer(filteredChars[activeCharIdx]);
    });

    window.addEventListener('keydown', e => {
      if (!drawerPanel.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeDrawer();
      if (e.key === 'ArrowLeft') document.getElementById('drawer-prev').click();
      if (e.key === 'ArrowRight') document.getElementById('drawer-next').click();
    });

    // Initial render + live AniList/Jikan hydration
    render();
    Portraits.hydrateArtworks(CHARACTERS, artMap, (count, status) => {
      if (syncStatus) {
        if (count > 0) syncStatus.textContent = `68 PLATES · ${count} PORTRAITS ${status.toUpperCase()}`;
        else syncStatus.textContent = '68 PLATES · SUMI INK EDITION';
      }
      render();
    });

    function clearSessionUnblurs() {
      unblurredIds.clear();
    }

    return { render, openDrawerById, clearSessionUnblurs };
  }

  window.JJK.Registry = { initRegistry };
})();
