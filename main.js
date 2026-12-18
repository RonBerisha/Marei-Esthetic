/* Marei Esthetic · interactions
   GSAP (ScrollTrigger + SplitText) for motion, Lenis for smooth scroll.
   Everything still works if the CDNs fail or the visitor prefers reduced motion. */
(() => {
  const root = document.documentElement;
  const header = document.querySelector('[data-header]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const useMotion = hasGsap && !reduceMotion;

  // If motion can't run, make sure nothing stays hidden.
  if (!useMotion) root.classList.remove('motion');

  /* ---------------- Year ---------------- */
  const yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------- Open now (Prishtina time) ---------------- */
  (function openStatus() {
    const badge = document.querySelector('[data-open-badge]');
    const text = document.querySelector('[data-open-text]');
    let day, minutes;
    try {
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Belgrade', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false,
      }).formatToParts(new Date());
      const get = (t) => parts.find((p) => p.type === t)?.value;
      day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
      minutes = parseInt(get('hour'), 10) % 24 * 60 + parseInt(get('minute'), 10);
    } catch (e) {
      const d = new Date(); day = d.getDay(); minutes = d.getHours() * 60 + d.getMinutes();
    }
    const OPEN = 9 * 60 + 30, CLOSE = 18 * 60 + 30;
    const isOpen = day !== 0 && minutes >= OPEN && minutes < CLOSE;

    const todayRow = document.querySelector(`.hours tr[data-day="${day}"]`);
    if (todayRow) todayRow.classList.add('is-today');

    if (!badge || !text) return;
    if (isOpen) {
      badge.classList.add('is-open');
      text.textContent = 'Hapur tani · mbyllet në 18:30';
    } else {
      badge.classList.add('is-closed');
      const opensTomorrow = minutes >= CLOSE ? (day === 6 ? 'të hënën' : 'nesër') : (day === 0 ? 'të hënën' : 'sot');
      text.textContent = `Mbyllur tani · hapet ${opensTomorrow} në 09:30`;
    }
  })();

  /* ---------------- Smooth scroll (Lenis) ---------------- */
  let lenis = null;
  if (useMotion && typeof window.Lenis !== 'undefined') {
    lenis = new Lenis({ lerp: 0.1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  const headerOffset = () => (header ? header.offsetHeight : 0);

  function scrollToTarget(target) {
    if (lenis) {
      lenis.scrollTo(target, { offset: target === 0 ? 0 : -headerOffset() + 1, duration: 1.2 });
    } else {
      const y = target === 0 ? 0 : target.getBoundingClientRect().top + window.scrollY - headerOffset() + 1;
      window.scrollTo({ top: y, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  }

  /* ---------------- Mobile menu ---------------- */
  const toggle = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-mobile-menu]');
  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Mbyll menynë' : 'Hap menynë');
    menu.hidden = !open;
    header.classList.toggle('is-scrolled', open || window.scrollY > 10);
    if (lenis) open ? lenis.stop() : lenis.start();
    document.body.style.overflow = open ? 'hidden' : '';
    if (open && useMotion) {
      gsap.from(menu.querySelectorAll('li, .btn'), { y: 24, opacity: 0, duration: 0.5, stagger: 0.05, ease: 'power3.out' });
    }
  }
  toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
  });

  /* ---------------- Anchor links ---------------- */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (id.length < 2) return;
      const target = id === '#top' ? 0 : document.querySelector(id);
      if (target === null) return;
      e.preventDefault();
      if (menu && !menu.hidden) setMenu(false);
      scrollToTarget(target);
      if (target !== 0) history.replaceState(null, '', id);
    });
  });

  /* ---------------- Header state ---------------- */
  const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 10);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------------- Lightbox ---------------- */
  const lightbox = document.querySelector('[data-lightbox]');
  const lbImg = document.querySelector('[data-lightbox-img]');
  let lastTrigger = null;
  document.querySelectorAll('[data-full]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!lightbox?.showModal) return;
      lastTrigger = btn;
      const img = btn.querySelector('img');
      lbImg.src = btn.dataset.full;
      lbImg.alt = img ? img.alt : '';
      lightbox.showModal();
      lenis?.stop();
      if (useMotion) gsap.fromTo(lbImg, { scale: 0.96, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: 'power2.out' });
    });
  });
  lightbox?.addEventListener('close', () => { lenis?.start(); lastTrigger?.focus(); });
  lightbox?.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.close(); });
  document.querySelector('[data-lightbox-close]')?.addEventListener('click', () => lightbox.close());

  /* ---------------- Active nav link ---------------- */
  const navLinks = [...document.querySelectorAll('.nav-list a')];
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${entry.target.id}`));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach((s) => io.observe(s));
  }

  if (!useMotion) return;

  /* =========================================================
     Motion (GSAP)
     ========================================================= */
  const plugins = [ScrollTrigger];
  if (typeof window.SplitText !== 'undefined') plugins.push(SplitText);
  gsap.registerPlugin(...plugins);

  const ease = 'power3.out';

  // Headings: line-masked word reveal
  document.querySelectorAll('[data-split]').forEach((el) => {
    const isHero = el.classList.contains('hero-title');
    if (typeof window.SplitText === 'undefined') {
      gsap.set(el, { visibility: 'visible' });
      gsap.from(el, { y: 30, opacity: 0, duration: 1, ease, scrollTrigger: isHero ? undefined : { trigger: el, start: 'top 85%' } });
      return;
    }
    SplitText.create(el, {
      type: 'lines, words',
      mask: 'lines',
      autoSplit: true,
      onSplit(self) {
        gsap.set(el, { visibility: 'visible' });
        return gsap.from(self.words, {
          yPercent: 110,
          duration: isHero ? 1.1 : 0.9,
          stagger: isHero ? 0.06 : 0.04,
          ease,
          delay: isHero ? 0.15 : 0,
          scrollTrigger: isHero ? undefined : { trigger: el, start: 'top 85%', once: true },
        });
      },
    });
  });

  // Hero intro: copy + images
  const heroTl = gsap.timeline({ defaults: { ease } });
  heroTl
    .to('.hero [data-reveal]', { opacity: 1, y: 0, duration: 0.9, stagger: 0.1, startAt: { y: 24 } }, 0.5)
    .from('.hero [data-clip]', { clipPath: 'inset(100% 0% 0% 0% round 18px)', duration: 1.3, stagger: 0.15, ease: 'expo.out' }, 0.2)
    .from('.hero [data-clip] img', { scale: 1.25, duration: 1.6, stagger: 0.15, ease: 'expo.out' }, 0.2)
    .from('.open-badge', { y: 20, opacity: 0, duration: 0.7 }, 1.1);

  // Generic reveals outside the hero
  gsap.utils.toArray('[data-reveal]').filter((el) => !el.closest('.hero')).forEach((el) => {
    gsap.fromTo(el, { y: 28, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.9, ease,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });

  // Cards: staggered per group
  ScrollTrigger.batch('[data-card]', {
    start: 'top 88%',
    once: true,
    onEnter: (batch) => gsap.fromTo(batch, { y: 48, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.12, ease }),
  });

  // Clip reveals outside hero
  gsap.utils.toArray('[data-clip]').filter((el) => !el.closest('.hero')).forEach((el) => {
    gsap.from(el, {
      clipPath: 'inset(100% 0% 0% 0% round 18px)',
      duration: 1.3, ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    });
  });

  // Gentle image parallax
  gsap.utils.toArray('[data-parallax]').forEach((img) => {
    gsap.fromTo(img, { yPercent: -8 }, {
      yPercent: 0, ease: 'none',
      scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  // Gallery tiles
  gsap.from('.g-item', {
    y: 40, opacity: 0, duration: 0.9, stagger: 0.07, ease,
    scrollTrigger: { trigger: '[data-gallery]', start: 'top 85%', once: true },
  });

  // Counters
  document.querySelectorAll('[data-count]').forEach((el) => {
    const end = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const obj = { v: 0 };
    gsap.to(obj, {
      v: end, duration: 1.6, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onUpdate: () => { el.textContent = obj.v.toFixed(decimals); },
    });
  });

  // Marquee: endless, speeds up a little with scroll velocity
  const track = document.querySelector('[data-marquee]');
  if (track) {
    const loop = gsap.to(track, { xPercent: -50, duration: 28, ease: 'none', repeat: -1 });
    ScrollTrigger.create({
      onUpdate: (self) => {
        const v = Math.min(Math.abs(self.getVelocity()) / 400, 3);
        gsap.to(loop, { timeScale: 1 + v, duration: 0.3, overwrite: true });
        gsap.to(loop, { timeScale: 1, duration: 1.2, delay: 0.3 });
      },
    });
  }

  // Layout settles once fonts and images load
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh());
})();
