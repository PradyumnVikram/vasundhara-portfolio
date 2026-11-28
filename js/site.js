/* ==========================================================================
   Site behaviour: banner video, nav, About reveal, textures collage.
   ========================================================================== */
(function () {
  const hasGsap = typeof gsap !== 'undefined';
  if (hasGsap) gsap.registerPlugin(ScrollTrigger);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const EASE = 'power3.out';

  $('#year').textContent = new Date().getFullYear();

  /* ---------- banner video -------------------------------------------------- */
  const video = $('#banner-video'), cue = $('#scroll-cue'), hint = $('#banner-hint'), sound = $('#sound');
  const reveal = () => { cue.classList.add('is-visible'); hint.classList.add('is-visible'); };
  const hide = () => { cue.classList.remove('is-visible'); hint.classList.remove('is-visible'); };

  // landscape screens fill with the collage; tall screens show all of it
  const fit = () => video.classList.toggle('is-contain', innerWidth / Math.max(1, innerHeight) < 1.2);
  fit(); addEventListener('resize', fit);

  video.addEventListener('ended', reveal);
  video.addEventListener('timeupdate', () => { if (video.duration && video.currentTime > video.duration - 0.8) reveal(); });

  if (reduce) {
    video.poster = 'assets/video/banner-last.jpg';
    video.preload = 'metadata';
    reveal();
  } else {
    const p = video.play();
    if (p && p.catch) p.catch(() => { video.controls = true; reveal(); });
  }

  $('#replay').addEventListener('click', () => {
    hide();
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    video.currentTime = 0;
    video.play().catch(() => {});
  });
  sound.addEventListener('click', () => {
    video.muted = !video.muted;
    const on = !video.muted;
    sound.setAttribute('aria-pressed', on);
    sound.setAttribute('aria-label', on ? 'Turn sound off' : 'Turn sound on');
    sound.classList.toggle('is-on', on);
    if (on && (video.paused || video.ended)) { hide(); if (video.ended) video.currentTime = 0; video.play().catch(() => {}); }
  });

  /* ---------- nav ------------------------------------------------------------ */
  const nav = $('#nav');
  let lastY = 0;
  addEventListener('scroll', () => {
    const y = scrollY;
    nav.classList.toggle('is-hidden', y > innerHeight && y > lastY + 4);
    if (y < lastY - 4) nav.classList.remove('is-hidden');
    lastY = y;
  }, { passive: true });

  /* ---------- textures collage ----------------------------------------------- */
  const board = $('#collage');
  const src = (t, sm) => `assets/img/textures/texture-${String(t.n).padStart(2, '0')}${sm ? '-sm' : ''}.webp`;
  board.innerHTML = TEXTURES.map((t, i) => `
    <li class="piece" style="--x:${t.x}%; --y:${t.y}%; --w:${t.w}%; --r:${t.r}deg; --ar:${t.ar}; --z:${i + 1}">
      <button class="piece__btn" data-index="${i}" aria-label="View larger: ${t.alt}">
        <img src="${src(t, true)}" alt="${t.alt}" loading="lazy" decoding="async">
      </button>
    </li>`).join('');

  // lightbox (tap on phones, click on desktop)
  const lb = $('#lightbox'), lbImg = $('#lightbox-img'), lbCap = $('#lightbox-cap');
  let current = 0, lastFocus = null;
  const show = (i) => {
    current = (i + TEXTURES.length) % TEXTURES.length;
    const t = TEXTURES[current];
    lbImg.src = src(t, false); lbImg.alt = t.alt;
    lbCap.textContent = `${String(current + 1).padStart(2, '0')} / ${String(TEXTURES.length).padStart(2, '0')} · ${t.alt}`;
  };
  const open = (i) => {
    show(i);
    lastFocus = document.activeElement;
    lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $('.lightbox__close').focus();
  };
  const close = () => {
    lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lastFocus && lastFocus.focus();
  };
  board.addEventListener('click', (e) => { const b = e.target.closest('.piece__btn'); if (b) open(+b.dataset.index); });
  lb.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) close();
    const s = e.target.closest('[data-step]'); if (s) show(current + +s.dataset.step);
  });
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') show(current + 1);
    if (e.key === 'ArrowLeft') show(current - 1);
  });
  // swipe between pieces on phones
  let sx = null;
  lb.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
  });

  if (!hasGsap || reduce) return;

  /* ---------- scroll choreography -------------------------------------------- */
  $$('.nav__links a').forEach((a) => {
    const sec = $(a.getAttribute('href'));
    ScrollTrigger.create({ trigger: sec, start: 'top 45%', end: 'bottom 45%', onToggle: (st) => a.classList.toggle('is-active', st.isActive) });
  });

  // About: heading rises line by line, the paragraph fades up, the photo settles
  const ab = gsap.timeline({ scrollTrigger: { trigger: '.about', start: 'top 65%' }, defaults: { ease: EASE } });
  ab.from('.about__label', { opacity: 0, x: -20, duration: 0.8 })
    .from('.about__title span', { yPercent: 60, opacity: 0, duration: 1.1, stagger: 0.15 }, 0.1)
    .from('.about__body', { opacity: 0, y: 40, duration: 1.2 }, 0.5)
    .from('.about__photo img', { opacity: 0, y: 60, rotate: 6, duration: 1.3 }, 0.35)
    .from('.about__spark', { scale: 0, rotate: -90, transformOrigin: 'center', duration: 0.8, stagger: 0.15, ease: 'back.out(2)' }, 1.1);
  gsap.to('.about__spark', { opacity: 0.4, scale: 0.8, transformOrigin: 'center', duration: 1.6, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: 0.6, delay: 2.5 });

  // Textures: title rises, then the pieces drop onto the board one by one
  gsap.from('.textures__title, .textures__note', {
    opacity: 0, y: 40, duration: 1.1, ease: EASE, stagger: 0.12,
    scrollTrigger: { trigger: '.textures__head', start: 'top 80%' },
  });
  ScrollTrigger.batch('.piece', {
    start: 'top 92%',
    onEnter: (els) => gsap.from(els, {
      opacity: 0, y: 80, scale: 0.9, rotate: (i) => (i % 2 ? 10 : -10),
      duration: 1.1, ease: EASE, stagger: 0.1, clearProps: 'transform,opacity',
    }),
  });
})();
