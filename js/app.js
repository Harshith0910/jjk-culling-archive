(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const { CHARACTERS, Flythrough, Sections, Registry } = window.JJK;

    // 1. Opening Cleave Curtain Veil (dismisses smoothly + click-to-skip)
    const intro = document.getElementById('intro-veil');
    if (intro) {
      const done = () => intro.classList.add('is-done');
      const timer = setTimeout(done, 1150);
      intro.addEventListener('click', () => { clearTimeout(timer); done(); });
    }

    // 2. Toast helper
    const toastWrap = document.getElementById('toast-wrap');
    function showToast(msg) {
      if (!toastWrap) return;
      const el = document.createElement('div');
      el.className = 'toast';
      el.textContent = msg;
      toastWrap.appendChild(el);
      requestAnimationFrame(() => el.classList.add('show'));
      setTimeout(() => {
        el.classList.remove('show');
        setTimeout(() => el.remove(), 300);
      }, 2400);
    }

    // 3. Global 3-tier Spoiler Scope ('s2' Pre-S3 | 's3' S3 Part 1 Default | 's4' Reveal All)
    let spoilerScope = 's3';
    try {
      const saved = localStorage.getItem('jjk_v3_spoiler_scope');
      if (saved === 's2' || saved === 's3' || saved === 's4') spoilerScope = saved;
    } catch (_) {}
    document.body.dataset.spoilerScope = spoilerScope;

    const getScope = () => spoilerScope;
    let sectionsApi = null;
    let registryApi = null;

    function syncScopeButtons() {
      document.querySelectorAll('.scope-btn').forEach(btn => {
        btn.classList.toggle('is-active', btn.dataset.scope === spoilerScope);
      });
    }

    function setScope(next) {
      if (!['s2', 's3', 's4'].includes(next)) return;
      spoilerScope = next;
      document.body.dataset.spoilerScope = next;
      try { localStorage.setItem('jjk_v3_spoiler_scope', next); } catch (_) {}
      if (registryApi) registryApi.clearSessionUnblurs();
      syncScopeButtons();
      if (sectionsApi) sectionsApi.refreshForScope();
      if (registryApi) registryApi.render();
      showToast(
        next === 's2' ? 'SPOILER SHIELD: PRE-S3 (EP 47) — S3 & S4 Blurred' :
        next === 's3' ? 'SPOILER SHIELD: S3 PART 1 — S4 & Manga Blurred' :
        'SPOILER SHIELD: OFF — Showing S4 & Manga Previews'
      );
    }

    document.querySelectorAll('.scope-btn').forEach(btn => {
      btn.addEventListener('click', () => setScope(btn.dataset.scope));
    });
    syncScopeButtons();

    // 4. Boot Modules
    const fly = Flythrough.initFlythrough(showToast);
    sectionsApi = Sections.initSections(getScope);
    registryApi = Registry.initRegistry(getScope, setScope, showToast);

    // 5. Sticky Nav Gliding Indicator
    const navList = document.getElementById('nav-list');
    const navIndicator = document.getElementById('nav-indicator');
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const secIds = ['chronicle', 'shibuya', 'culling', 'causality', 'relics', 'grades', 'registry', 'decree'];
    const secEls = secIds.map(id => document.getElementById(id)).filter(Boolean);

    function setActiveNav(id) {
      const target = navLinks.find(l => l.dataset.nav === id);
      if (!target) return;
      navLinks.forEach(l => l.classList.toggle('is-active', l === target));
      Sections.moveGlide(navList, navIndicator, target);
    }

    const navObs = new IntersectionObserver(entries => {
      const vis = entries.filter(e => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (vis[0]) setActiveNav(vis[0].target.id);
    }, { rootMargin: '-28% 0px -52% 0px', threshold: [0.05, 0.25, 0.5] });
    secEls.forEach(s => navObs.observe(s));

    // Keep gliding underlines aligned on resize
    const ro = new ResizeObserver(() => {
      Sections.moveGlide(navList, navIndicator, navList.querySelector('.nav-link.is-active'));
      const eraBar = document.getElementById('era-bar');
      Sections.moveGlide(eraBar, document.getElementById('era-glide'), eraBar.querySelector('.tab-btn.is-active'));
      const fBar = document.getElementById('faction-bar');
      Sections.moveGlide(fBar, document.getElementById('faction-glide'), fBar.querySelector('.tab-btn.is-active'));
    });
    ro.observe(document.documentElement);

    // 6. Morphing Glass Search Pill
    const sPill = document.getElementById('global-search-pill');
    const sBtn = document.getElementById('global-search-btn');
    const sInput = document.getElementById('global-search-input');
    const sClear = document.getElementById('global-search-clear');
    const sDrop = document.getElementById('global-search-drop');

    function openSearch() {
      sPill.classList.add('open');
      setTimeout(() => sInput.focus(), 160);
    }
    function closeSearch() {
      sPill.classList.remove('open');
      sDrop.classList.remove('visible');
      sInput.value = '';
    }

    sBtn.addEventListener('click', () => {
      if (sPill.classList.contains('open')) sInput.focus();
      else openSearch();
    });
    sClear.addEventListener('click', closeSearch);

    sInput.addEventListener('input', () => {
      const q = sInput.value.trim().toLowerCase();
      if (!q) { sDrop.classList.remove('visible'); return; }
      const hits = CHARACTERS.filter(c =>
        [c.name, c.jp, c.faction, c.role, c.tech, c.debut].join(' ').toLowerCase().includes(q)
      ).slice(0, 8);
      if (!hits.length) {
        sDrop.innerHTML = `<div class="sdrop-item"><div class="sdrop-meta">No matching dossiers</div></div>`;
      } else {
        sDrop.innerHTML = hits.map(c => {
          const isLock = (spoilerScope === 's2' && c.spoilerLevel !== 's2') || (spoilerScope === 's3' && c.spoilerLevel === 's4');
          return `<button type="button" class="sdrop-item" data-id="${c.id}">
            <div>
              <div class="sdrop-name">${c.name}</div>
              <div class="sdrop-meta">${c.faction} · ${isLock ? 'SPOILER LOCKED' : c.debut}</div>
            </div>
            <span class="mono-meta" style="color:${c.spoilerLevel === 's4' ? 'var(--crimson-bright)' : 'var(--brass)'};">${c.spoilerLevel.toUpperCase()}</span>
          </button>`;
        }).join('');
        sDrop.querySelectorAll('.sdrop-item[data-id]').forEach(btn => {
          btn.addEventListener('click', () => {
            const cid = Number(btn.dataset.id);
            closeSearch();
            document.getElementById('registry').scrollIntoView({ behavior: 'smooth' });
            setTimeout(() => registryApi.openDrawerById(cid), 260);
          });
        });
      }
      sDrop.classList.add('visible');
    });

    document.addEventListener('click', e => {
      if (!sPill.contains(e.target) && !sDrop.contains(e.target)) {
        if (sPill.classList.contains('open') && !sInput.value) closeSearch();
        else sDrop.classList.remove('visible');
      }
    });

    // 7. Object Click Momentum Ripple (subtle nod to IG reel clip)
    document.addEventListener('pointerdown', e => {
      const target = e.target.closest('.momentum-btn, .spoiler-shield, .plate-card, .finger-cell');
      if (!target) return;
      const rip = document.createElement('span');
      rip.className = 'ce-ripple';
      rip.style.left = e.clientX + 'px';
      rip.style.top = e.clientY + 'px';
      document.body.appendChild(rip);
      rip.addEventListener('animationend', () => rip.remove());
    });

    // 8. Global Keyboard Shortcuts
    window.addEventListener('keydown', e => {
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      const typing = tag === 'INPUT' || tag === 'TEXTAREA';

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearch();
        return;
      }
      if (e.key === '/' && !typing) {
        e.preventDefault();
        openSearch();
        return;
      }
      if (e.key === 'Escape' && sPill.classList.contains('open')) {
        closeSearch();
        return;
      }
      if (e.shiftKey && (e.key === '#' || e.key === '3') && !typing) {
        fly.cycleMode();
        return;
      }
      if (!typing && !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey) {
        const n = Number(e.key);
        if (n >= 1 && n <= 8) {
          const id = secIds[n - 1];
          const el = document.getElementById(id);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });
})();
