// Year
document.getElementById('y').textContent = new Date().getFullYear();

// Click-to-load video embeds (no third-party requests until the visitor asks)
document.querySelectorAll('.embed').forEach(el => {
  const load = () => {
    if (el.classList.contains('loaded')) return;
    const f = document.createElement('iframe');
    f.src = el.dataset.src + (el.dataset.src.includes('?') ? '&' : '?') + 'autoplay=1';
    f.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
    f.allowFullscreen = true;
    f.title = el.dataset.label || 'video';
    el.appendChild(f);
    el.classList.add('loaded');
    el.removeAttribute('role');
    el.removeAttribute('tabindex');
    el.removeAttribute('aria-label');
    f.focus();
  };
  el.addEventListener('click', load);
  el.addEventListener('keydown', event => {
    if (event.target === el && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      load();
    }
  });
});

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll('.project, .work, .about-grid, .lab-grid, .contact').forEach(el => {
  if (!reduced) el.classList.add('reveal');
  io.observe(el);
});

// Active nav link
const links = [...document.querySelectorAll('.nav nav a')];
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));

// Background waveform
(() => {
  const c = document.getElementById('wave'); const ctx = c.getContext('2d');
  let w, h, t = 0;
  const size = () => { const d = devicePixelRatio || 1; w = c.width = innerWidth * d; h = c.height = innerHeight * d; };
  size(); addEventListener('resize', size);
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    const lines = [['#5cf2c4', 1, .0], ['#8a7dff', .7, 1.7], ['#5cf2c4', .4, 3.1]];
    lines.forEach(([col, a, ph]) => {
      ctx.beginPath(); ctx.strokeStyle = col; ctx.globalAlpha = a * .5; ctx.lineWidth = 1.2 * (devicePixelRatio || 1);
      for (let x = 0; x <= w; x += 6) {
        const k = x / w;
        const y = h * .72 + Math.sin(k * 9 + t + ph) * h * .04 * Math.sin(k * 3.1 + t * .3) + Math.sin(k * 31 + t * 2 + ph) * h * .008;
        x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.stroke();
    });
    t += .006;
    if (!reduced) requestAnimationFrame(draw);
  };
  draw();
})();
