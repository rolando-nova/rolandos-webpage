// Rolando Castañón — interacciones. Sin dependencias.
(() => {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('js');

  // Year
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  // Split hero title into words (conserva elementos internos como .serif)
  const splitWords = (el) => {
    let i = 0;
    const wrap = (node) => {
      [...node.childNodes].forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.append(part); return; }
            const w = document.createElement('span');
            w.className = 'word';
            const inner = document.createElement('span');
            inner.textContent = part;
            inner.style.setProperty('--i', i++);
            w.append(inner);
            frag.append(w);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          const w = document.createElement('span');
          w.className = 'word';
          const inner = document.createElement('span');
          inner.style.setProperty('--i', i++);
          child.replaceWith(w);
          inner.append(child);
          w.append(inner);
        }
      });
    };
    wrap(el);
  };
  document.querySelectorAll('[data-split]').forEach(splitWords);
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('is-loaded')));

  // Reveal on scroll: IO at 0.18, once; stagger (i % 4) × 70ms among siblings
  const reveals = [...document.querySelectorAll('.reveal')];
  reveals.forEach((el) => {
    const sibs = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
    el.style.setProperty('--i', sibs.indexOf(el) % 4);
  });

  const countUp = (el) => {
    const target = Number(el.dataset.count);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    if (reduce) return;
    const dur = 1100;
    const t0 = performance.now();
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - k, 3);
      el.textContent = `${prefix}${Math.round(target * eased)}${suffix}`;
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-in'));
  } else {
    const vh = innerHeight;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        e.target.querySelectorAll('[data-count]').forEach(countUp);
        io.unobserve(e.target);
      });
    }, { threshold: 0.18 });
    reveals.forEach((el) => {
      // Anything already on screen at load is never hidden
      if (el.getBoundingClientRect().top < vh) el.classList.add('is-in');
      else io.observe(el);
    });
  }

  // Pinned story: scroll progress 0–1 → --p (image opens) and --t (text appears)
  const pin = document.querySelector('[data-pin]');
  if (pin && !reduce) {
    const media = pin.querySelector('.story__media');
    const text = pin.querySelector('.story__text');
    let ticking = false;
    const clamp = (v) => Math.max(0, Math.min(1, v));
    const update = () => {
      ticking = false;
      const r = pin.getBoundingClientRect();
      const total = r.height - innerHeight;
      const p = clamp(-r.top / (total * 0.55));
      const e = 1 - Math.pow(1 - p, 3);
      media.style.setProperty('--p', e.toFixed(4));
      text.style.setProperty('--t', clamp((p - 0.45) / 0.45).toFixed(4));
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { addEventListener('scroll', onScroll, { passive: true }); update(); }
      else removeEventListener('scroll', onScroll);
    }).observe(pin);
    update();
  }

  // Highlight reel: el scroll vertical mueve las fotos de lado (sección fijada)
  const reel = document.querySelector('[data-reel]');
  if (reel && !reduce) {
    const rtrack = reel.querySelector('.reel__track');
    const rcount = reel.querySelector('[data-reel-count]');
    const rbar = reel.querySelector('[data-reel-bar]');
    const ritems = [...rtrack.children];
    reel.classList.add('reel--pinned');
    let dist = 0; let rticking = false;
    const measure = () => {
      dist = Math.max(0, rtrack.scrollWidth - innerWidth);
      reel.style.setProperty('--reel-h', `${dist + innerHeight}px`);
    };
    const rupdate = () => {
      rticking = false;
      const top = reel.getBoundingClientRect().top;
      const p = dist ? Math.max(0, Math.min(1, -top / dist)) : 0;
      rtrack.style.setProperty('--rx', (p * dist).toFixed(1));
      rbar.style.setProperty('--rp', p.toFixed(4));
      const idx = Math.min(ritems.length, Math.floor(p * ritems.length) + 1);
      rcount.textContent = String(idx).padStart(2, '0');
    };
    const ronScroll = () => { if (!rticking) { rticking = true; requestAnimationFrame(rupdate); } };
    measure(); rupdate();
    addEventListener('resize', () => { measure(); rupdate(); });
    ritems.forEach((f) => f.querySelector('img')?.addEventListener('load', () => { measure(); rupdate(); }));
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { addEventListener('scroll', ronScroll, { passive: true }); rupdate(); }
      else removeEventListener('scroll', ronScroll);
    }).observe(reel);
    // Teclado: con foco en la franja, las flechas avanzan una foto
    rtrack.addEventListener('keydown', (ev) => {
      if (ev.key !== 'ArrowRight' && ev.key !== 'ArrowLeft') return;
      ev.preventDefault();
      const step = dist / Math.max(1, ritems.length - 1);
      scrollBy({ top: ev.key === 'ArrowRight' ? step : -step, behavior: 'smooth' });
    });
  }

  // Nav: mark the section in view
  const links = [...document.querySelectorAll('.nav__links a')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const navIo = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => a.toggleAttribute('aria-current', a.getAttribute('href') === `#${e.target.id}`));
        links.forEach((a) => { if (a.hasAttribute('aria-current')) a.setAttribute('aria-current', 'true'); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => navIo.observe(s));
  }

  // Cubos de alambre: giran solo en pantalla y con la pestaña visible
  if ('IntersectionObserver' in window) {
    document.querySelectorAll('.wcube').forEach((cube) => {
      let vis = false;
      const syncC = () => cube.classList.toggle('is-paused', !vis || document.hidden);
      syncC();
      new IntersectionObserver(([e]) => { vis = e.isIntersecting; syncC(); }).observe(cube);
      document.addEventListener('visibilitychange', syncC);
    });
  }

  // Easter egg: escribe "rubik" (o el código Konami), o toca el cubo de la portada, y el cubo se resuelve
  const toast = document.querySelector('[data-toast]');
  const heroCube = document.querySelector('.hero .wcube');
  const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let typed = ''; let keys = []; let toastTimer;
  const solve = () => {
    if (!toast) return;
    if (heroCube) {
      heroCube.classList.remove('is-solved', 'is-solving');
      void heroCube.offsetWidth;
      heroCube.classList.add('is-solving');
      setTimeout(() => heroCube.classList.add('is-solved'), reduce ? 0 : 1500);
    }
    toast.innerHTML = '<span>Cubo resuelto. ¿Uno de verdad, en tu evento?</span><a href="#contacto">Rétame →</a>';
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-on'), 6000);
  };
  addEventListener('keydown', (ev) => {
    if (ev.target.closest('input, textarea, [contenteditable]')) return;
    typed = (typed + ev.key.toLowerCase()).slice(-5);
    keys = [...keys, ev.key.length === 1 ? ev.key.toLowerCase() : ev.key].slice(-10);
    if (typed === 'rubik' || keys.join() === KONAMI.join()) solve();
  });
  // En celular no hay teclado: el cubo de la portada se resuelve al tocarlo
  if (heroCube) {
    heroCube.addEventListener('click', solve);
    heroCube.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); solve(); }
    });
  }

  // Para quien abre la consola
  console.log('%c⬢ Rolando Castañón%c\n¿Lees el código fuente? Hablemos: https://www.linkedin.com/in/rcastanonm/\nTip: escribe "rubik" en la página o toca el cubo.', 'font: 600 16px system-ui; color: #ff2d6f', 'font: 12px ui-monospace, monospace; color: inherit');

  // Marquee: pause when off screen or tab hidden
  const marquee = document.querySelector('.marquee');
  if (marquee && 'IntersectionObserver' in window) {
    let onScreen = true;
    const sync = () => marquee.classList.toggle('is-paused', !onScreen || document.hidden);
    new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; sync(); }).observe(marquee);
    document.addEventListener('visibilitychange', sync);
  }

  // Gallery: arrow keys scroll the track
  const track = document.querySelector('.gallery__track');
  if (track) {
    track.addEventListener('keydown', (ev) => {
      if (ev.key !== 'ArrowRight' && ev.key !== 'ArrowLeft') return;
      ev.preventDefault();
      const step = track.firstElementChild.getBoundingClientRect().width + 20;
      track.scrollBy({ left: ev.key === 'ArrowRight' ? step : -step, behavior: reduce ? 'auto' : 'smooth' });
    });
  }

  // Press kit: copy the short bio
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    const label = btn.textContent;
    btn.addEventListener('click', async () => {
      const text = document.getElementById(btn.dataset.copy)?.textContent.trim();
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = btn.dataset.copied || 'Semblanza copiada';
      } catch {
        btn.textContent = 'Selecciona el texto y cópialo';
      }
      setTimeout(() => { btn.textContent = label; }, 2400);
    });
  });
})();
