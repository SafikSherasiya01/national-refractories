// Visual effects only: aurora ribbon background, scroll reveal, counters, marquee, card spotlight.
(function () {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- Aurora: flowing light ribbon on a fixed canvas behind the page. Reacts to scroll and pointer.
  const cv = document.createElement('canvas');
  cv.className = 'aurora'; cv.setAttribute('aria-hidden', 'true');
  document.body.prepend(cv);
  const ctx = cv.getContext('2d');
  const small = innerWidth < 700;
  const N = small ? 22 : 44;                       // strands in the ribbon
  const STEPS = small ? 46 : 72;                   // points per strand
  const palettes = {                              // logo colours: green -> teal -> blue
    dark: [[125, 214, 70], [74, 201, 96], [40, 190, 160], [75, 141, 255]],
    light: [[42, 145, 52], [24, 150, 120], [20, 110, 190], [11, 61, 145]]
  };
  const isLight = () => document.documentElement.dataset.theme === 'light';
  const color = (stops, t) => {
    const x = t * (stops.length - 1), i = Math.min(stops.length - 2, Math.floor(x)), f = x - i;
    return stops[i].map((c, k) => Math.round(c + (stops[i + 1][k] - c) * f));
  };
  let cols;
  const build = () => { const st = palettes[isLight() ? 'light' : 'dark']; cols = Array.from({ length: N }, (_, k) => color(st, k / (N - 1))); };
  build();
  let W, H, mx = .5, my = .5, sx = .5;
  const size = () => { const s = small ? .55 : .7; W = cv.width = Math.round(innerWidth * s); H = cv.height = Math.round(innerHeight * s); };
  size(); addEventListener('resize', size);
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth; my = e.clientY / innerHeight; }, { passive: true });

  function draw(time) {
    sx += (mx - sx) * .04;
    const scroll = scrollY, a = time * .00011 + scroll * .0008 + (sx - .5) * .5;
    ctx.clearRect(0, 0, W, H);
    const lt = isLight(), k1 = lt ? .6 : 1;
    ctx.globalCompositeOperation = lt ? 'source-over' : 'lighter';
    ctx.lineWidth = small ? 1 : 1.2;
    for (let k = 0; k < N; k++) {
      const t = k / (N - 1), [r, g, b] = cols[k];
      ctx.beginPath();
      for (let s = 0; s <= STEPS; s++) {
        const u = s / STEPS;
        const cx = W * (.7 + .2 * Math.sin(u * 2.6 + a) + .05 * Math.sin(u * 7 - a * 1.7));
        const y = H * (-.1 + 1.2 * u);
        const w = W * (.085 + .14 * (.5 + .5 * Math.sin(u * 3.1 + time * .00018 + 1)));
        const off = (t - .5) * 2 * w * Math.cos(u * 4.5 + a * 1.4) + Math.sin(t * 6.283 + u * 7 + time * .00028) * w * .14;
        s ? ctx.lineTo(cx + off, y) : ctx.moveTo(cx + off, y);
      }
      if (k % 4 === 0) { ctx.lineWidth = small ? 7 : 10; ctx.strokeStyle = `rgba(${r},${g},${b},${.035 * (lt ? .8 : 1)})`; ctx.stroke(); ctx.lineWidth = small ? 1 : 1.2; }  // soft glow
      ctx.strokeStyle = `rgba(${r},${g},${b},${(.36 - Math.abs(t - .5) * .2) * k1})`;
      ctx.stroke();
    }
  }
  addEventListener('themechange', () => { build(); if (reduce) draw(4000); });
  if (reduce) draw(4000);
  else (function loop(t) { if (!document.hidden) draw(t); requestAnimationFrame(loop); })(0);

  // ---- Product-name marquee (home page)
  const m = document.getElementById('marquee');
  if (m) {
    const set = PRODUCTS.map(p => `<span>${p.name}</span><em></em>`).join('');
    m.innerHTML = `<div class="track">${set}${set}</div>`;
  }

  // ---- Scroll reveal
  if (!reduce) {
    document.documentElement.classList.add('js');
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in'); io.unobserve(e.target);
      setTimeout(() => e.target.removeAttribute('data-reveal'), 1400); // hand control back to hover styles
    }), { threshold: .12 });
    document.querySelectorAll('.section-title, .section .lead-muted, .section .eyebrow, .section .card-soft:not(.product-card), .stats .row, .contact-line, .map-frame, .eco > .container, .cta > .container, .section h2.h4')
      .forEach(el => {
        if (el.closest('.hero, .page-head')) return;
        el.dataset.reveal = '';
        el.style.setProperty('--i', [...el.parentNode.children].indexOf(el));
        io.observe(el);
      });
  }

  // ---- Count-up numbers
  document.querySelectorAll('[data-count]').forEach(el => {
    const n = +el.dataset.count;
    if (reduce) { el.textContent = n; return; }
    el.textContent = 0;
    new IntersectionObserver(([e], o) => {
      if (!e.isIntersecting) return;
      o.disconnect();
      const t0 = performance.now();
      (function step(t) {
        const k = Math.min(1, (t - t0) / 1400);
        el.textContent = Math.round(n * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    }).observe(el);
  });

  // ---- Cursor spotlight on cards + nav background on scroll
  document.addEventListener('pointermove', e => {
    const c = e.target.closest && e.target.closest('.card-soft');
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px');
  });
  const nav = document.querySelector('.site-nav');
  addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 20), { passive: true });
})();
