(function () {
  'use strict';
  window.JJK = window.JJK || {};

  function initFlythrough() {
    const canvas = document.getElementById('ce-canvas');
    const ctx = canvas ? canvas.getContext('2d') : null;
    const sections = Array.from(document.querySelectorAll('.fly-section'));
    const depthZEl = document.getElementById('depth-z');
    const depthSecEl = document.getElementById('depth-sec');
    const scrollThread = document.getElementById('scroll-thread');

    // Guarantee flat layout with zero inline transforms
    sections.forEach(s => {
      s.style.transform = '';
      s.style.opacity = '';
    });

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Scroll progress bar & active section kanji
    let hudRaf = 0;
    function updateScrollHud() {
      hudRaf = 0;
      const sy = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(1, Math.max(0, sy / docH)) : 0;

      if (scrollThread) scrollThread.style.transform = `scaleX(${pct})`;
      if (depthZEl) depthZEl.textContent = `${String(Math.round(pct * 100)).padStart(2, '0')}%`;

      if (depthSecEl && sections.length) {
        const vhMid = window.innerHeight * 0.5;
        let closestDist = Infinity;
        let activeKanji = '呪';
        sections.forEach(sec => {
          const rect = sec.getBoundingClientRect();
          const dist = Math.abs(rect.top + rect.height * 0.5 - vhMid);
          if (dist < closestDist) {
            closestDist = dist;
            activeKanji = sec.dataset.kanji || '呪';
          }
        });
        depthSecEl.textContent = activeKanji;
      }
    }

    function scheduleHud() {
      if (!hudRaf) hudRaf = requestAnimationFrame(updateScrollHud);
    }

    updateScrollHud();
    window.addEventListener('scroll', scheduleHud, { passive: true });
    window.addEventListener('resize', scheduleHud, { passive: true });
    window.addEventListener('load', updateScrollHud, { once: true });

    // Calm ambient crimson horizon canvas (no wheel-velocity warping)
    let cw = 0, ch = 0, dpr = 1;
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

    function drawStaticWash() {
      if (!ctx || !cw || !ch) return;
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, cw, ch);

      const horizonY = ch * 0.38;
      const cx = cw * 0.5;
      const grad = ctx.createRadialGradient(cx, horizonY, 20, cx, horizonY, Math.max(cw, ch) * 0.72);
      grad.addColorStop(0, 'rgba(160, 20, 26, 0.16)');
      grad.addColorStop(0.55, 'rgba(32, 8, 12, 0.08)');
      grad.addColorStop(1, 'rgba(5, 4, 5, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, cw, ch);
      ctx.restore();
    }

    function resize() {
      if (!canvas) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = window.innerWidth;
      ch = window.innerHeight;
      canvas.width = Math.floor(cw * dpr);
      canvas.height = Math.floor(ch * dpr);
      canvas.style.width = cw + 'px';
      canvas.style.height = ch + 'px';
      if (prefersReduced) drawStaticWash();
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    function tickCanvas() {
      if (prefersReduced) return;
      if (!document.hidden && ctx && cw && ch) {
        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, cw, ch);

        const horizonY = ch * 0.38;
        const cx = cw * 0.5;

        const grad = ctx.createRadialGradient(cx, horizonY, 20, cx, horizonY, Math.max(cw, ch) * 0.72);
        grad.addColorStop(0, 'rgba(160, 20, 26, 0.16)');
        grad.addColorStop(0.55, 'rgba(32, 8, 12, 0.08)');
        grad.addColorStop(1, 'rgba(5, 4, 5, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, cw, ch);

        // Steady perspective floor grid
        gridOffset = (gridOffset + 0.0028) % 1;
        ctx.strokeStyle = 'rgba(204, 41, 41, 0.11)';
        ctx.lineWidth = 1;

        const cols = 14;
        for (let i = -cols; i <= cols; i++) {
          const xBottom = cx + i * (cw / 10);
          ctx.beginPath();
          ctx.moveTo(cx, horizonY);
          ctx.lineTo(xBottom, ch);
          ctx.stroke();
        }

        for (let r = 0; r < 12; r++) {
          const t = (r + gridOffset) / 12;
          const y = horizonY + Math.pow(t, 2.3) * (ch - horizonY);
          ctx.globalAlpha = t * 0.7;
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(cw, y);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;

        // Ambient embers & floating kanji talismans
        particles.forEach(p => {
          p.z -= 0.0014;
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

        ctx.restore();
      }
      requestAnimationFrame(tickCanvas);
    }

    if (prefersReduced) drawStaticWash();
    else requestAnimationFrame(tickCanvas);

    // Cleave divider slashes on scroll into view
    const dividers = document.querySelectorAll('.cleave-divider');
    const divObs = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) en.target.classList.add('is-slashed');
      });
    }, { threshold: 0.25 });
    dividers.forEach(d => divObs.observe(d));

    return {};
  }

  window.JJK.Flythrough = { initFlythrough };
})();