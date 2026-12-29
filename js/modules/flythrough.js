(function () {
  'use strict';
  window.JJK = window.JJK || {};

  const MODES = ['tilt', 'reel', 'flat'];
  const MODE_LABELS = { tilt: '3D: TILT', reel: '3D: REEL', flat: 'FLAT VIEW' };

  function initFlythrough(onToast) {
    const body = document.body;
    const toggleBtn = document.getElementById('fly-toggle');
    const toggleLabel = document.getElementById('fly-label');
    const reelBtn = document.getElementById('reel-preview-btn');
    const canvas = document.getElementById('ce-canvas');
    const ctx = canvas ? canvas.getContext('2d') : null;
    const sections = Array.from(document.querySelectorAll('.fly-section'));
    const depthZEl = document.getElementById('depth-z');
    const depthSecEl = document.getElementById('depth-sec');
    const scrollThread = document.getElementById('scroll-thread');

    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let currentMode = prefersReduced ? 'flat' : 'tilt';

    function setMode(mode) {
      currentMode = mode;
      body.dataset.flyMode = mode;
      if (toggleLabel) toggleLabel.textContent = MODE_LABELS[mode];
      if (mode !== 'tilt') {
        sections.forEach(s => {
          s.style.transform = '';
          s.style.opacity = '';
        });
      }
      if (reelBtn) reelBtn.textContent = mode === 'reel' ? 'Exit 3D Reel View' : 'Try 3D Reel View';
      if (onToast) {
        const msg =
          mode === 'reel' ? '3D REEL MODE — Continuous tilted flythrough active' :
          mode === 'tilt' ? '3D TILT MODE — Sections tilt cleanly into depth' :
          'FLAT MODE — Standard archival reading view';
        onToast(msg);
      }
    }

    function cycleMode() {
      const next = MODES[(MODES.indexOf(currentMode) + 1) % MODES.length];
      setMode(next);
    }

    setMode(currentMode);
    if (toggleBtn) toggleBtn.addEventListener('click', cycleMode);
    if (reelBtn) {
      reelBtn.addEventListener('click', () => {
        setMode(currentMode === 'reel' ? 'tilt' : 'reel');

      });
    }

    // Canvas Cursed-Energy Horizon + Receding Crimson Grid + Velocity Embers
    let cw = 0, ch = 0, dpr = 1;
    let lastScrollY = window.scrollY;
    let scrollVel = 0;
    let gridOffset = 0;

    const GLYPHS = ['呪', '縛', '領域', '死滅', '廻遊', '解', '捌', '封印', '特級'];
    const particles = Array.from({ length: 72 }, (_, i) => ({
      x: (Math.random() - 0.5) * 2.4,
      y: (Math.random() - 0.5) * 1.8,
      z: Math.random(),
      size: 1 + Math.random() * 2.6,
      alpha: 0.25 + Math.random() * 0.65,
      glyph: i % 9 === 0 ? GLYPHS[i % GLYPHS.length] : null
    }));

    function resize() {
      if (!canvas) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = window.innerWidth;
      ch = window.innerHeight;
      canvas.width = Math.floor(cw * dpr);
      canvas.height = Math.floor(ch * dpr);
      canvas.style.width = cw + 'px';
      canvas.style.height = ch + 'px';
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    // Per-section smooth damped 3D tilt state
    const secStates = sections.map(() => ({ rx: 0, tz: 0, sc: 1, op: 1 }));

    function tick() {
      const sy = window.scrollY;
      const rawVel = sy - lastScrollY;
      lastScrollY = sy;
      scrollVel += (rawVel - scrollVel) * 0.14;

      // Update scroll progress bar
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(1, Math.max(0, sy / docH)) : 0;
      if (scrollThread) scrollThread.style.transform = `scaleX(${pct})`;
      if (depthZEl) depthZEl.textContent = `Z: -${String(Math.round(pct * 4800)).padStart(4, '0')}`;

      // 3D Page Flythrough section transforms (TILT mode)
      if (currentMode === 'tilt' && !prefersReduced) {
        const vh = window.innerHeight;
        let closestDist = Infinity;
        let activeKanji = '呪';

        sections.forEach((sec, idx) => {
          const rect = sec.getBoundingClientRect();
          const secMid = rect.top + rect.height * 0.5;
          const rel = (secMid - vh * 0.5) / (vh * 0.85); // 0 when centered
          const clamped = Math.max(-1.6, Math.min(1.6, rel));

          // Keep hero crisp near top, gently tilt sections entering/exiting viewport
          const isReading = rect.top < vh * 0.45 && rect.bottom > vh * 0.45;
          if (Math.abs(rel) < closestDist) {
            closestDist = Math.abs(rel);
            activeKanji = sec.dataset.kanji || '呪';
          }

          const targetRx = isReading ? 0 : Math.max(-16, Math.min(16, clamped * 11.5));
          const targetTz = isReading ? 0 : -Math.abs(clamped) * 110;
          const targetSc = isReading ? 1 : Math.max(0.91, 1 - Math.abs(clamped) * 0.055);
          const targetOp = isReading ? 1 : Math.max(0.42, 1 - Math.abs(clamped) * 0.34);

          const st = secStates[idx];
          st.rx += (targetRx - st.rx) * 0.12;
          st.tz += (targetTz - st.tz) * 0.12;
          st.sc += (targetSc - st.sc) * 0.12;
          st.op += (targetOp - st.op) * 0.12;

          // Only apply GPU transform when far enough from flat to preserve subpixel crispness
          if (Math.abs(st.rx) < 0.08 && Math.abs(st.tz) < 0.8) {
            sec.style.transform = 'none';
            sec.style.opacity = '1';
          } else {
            sec.style.transform = `translate3d(0, 0, ${st.tz.toFixed(1)}px) rotateX(${st.rx.toFixed(2)}deg) scale(${st.sc.toFixed(3)})`;
            sec.style.opacity = st.op.toFixed(3);
          }
        });

        if (depthSecEl) depthSecEl.textContent = activeKanji;
      }

      // Render Canvas 2D Perspective Grid + Cursed-Energy Embers
      if (ctx && cw && ch) {
        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, cw, ch);

        const horizonY = ch * 0.38;
        const cx = cw * 0.5;

        // Atmospheric obsidian-to-crimson horizon wash
        const grad = ctx.createRadialGradient(cx, horizonY, 20, cx, horizonY, Math.max(cw, ch) * 0.72);
        grad.addColorStop(0, currentMode === 'reel' ? 'rgba(184, 29, 36, 0.28)' : 'rgba(160, 20, 26, 0.16)');
        grad.addColorStop(0.55, 'rgba(32, 8, 12, 0.08)');
        grad.addColorStop(1, 'rgba(5, 4, 5, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, cw, ch);

        if (!prefersReduced) {
          // Receding crimson perspective floor grid
          const speedBoost = 0.004 + Math.min(0.055, Math.abs(scrollVel) * 0.0014);
          gridOffset = (gridOffset + speedBoost) % 1;

          ctx.strokeStyle = currentMode === 'reel' ? 'rgba(255, 59, 48, 0.22)' : 'rgba(204, 41, 41, 0.12)';
          ctx.lineWidth = 1;

          // Radiating vertical perspective lines
          const cols = 14;
          for (let i = -cols; i <= cols; i++) {
            const xBottom = cx + i * (cw / 10);
            ctx.beginPath();
            ctx.moveTo(cx, horizonY);
            ctx.lineTo(xBottom, ch);
            ctx.stroke();
          }

          // Horizontal depth rings accelerating toward camera
          for (let r = 0; r < 12; r++) {
            const t = (r + gridOffset) / 12;
            const y = horizonY + Math.pow(t, 2.3) * (ch - horizonY);
            ctx.globalAlpha = t * 0.75;
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(cw, y);
            ctx.stroke();
          }
          ctx.globalAlpha = 1;

          // Z-depth embers & faint floating kanji talismans
          const pSpeed = 0.0018 + Math.min(0.025, Math.abs(scrollVel) * 0.00075);
          particles.forEach(p => {
            p.z -= pSpeed;
            if (p.z <= 0.03) {
              p.z = 1;
              p.x = (Math.random() - 0.5) * 2.4;
              p.y = (Math.random() - 0.5) * 1.8;
            }
            const k = 1 / p.z;
            const sx = cx + p.x * cw * 0.28 * k;
            const sy2 = horizonY + p.y * ch * 0.28 * k;
            if (sx < -60 || sx > cw + 60 || sy2 < -60 || sy2 > ch + 60) return;

            const fade = (1 - p.z) * p.alpha;
            if (p.glyph) {
              ctx.font = `${Math.max(11, Math.min(34, 10 * k))}px "Shippori Mincho", serif`;
              ctx.fillStyle = `rgba(255, 70, 60, ${fade * 0.22})`;
              ctx.fillText(p.glyph, sx, sy2);
            } else {
              const rad = Math.max(0.8, Math.min(3.8, p.size * k * 0.4));
              ctx.beginPath();
              ctx.arc(sx, sy2, rad, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(255, ${52 + Math.floor(fade * 80)}, 48, ${fade * 0.65})`;
              ctx.fill();
            }
          });
        }
        ctx.restore();
      }

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);

    // Cleave divider slashes on scroll into view
    const dividers = document.querySelectorAll('.cleave-divider');
    const divObs = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) en.target.classList.add('is-slashed');
      });
    }, { threshold: 0.25 });
    dividers.forEach(d => divObs.observe(d));

    return { setMode, cycleMode, getMode: () => currentMode };
  }

  window.JJK.Flythrough = { initFlythrough };
})();
