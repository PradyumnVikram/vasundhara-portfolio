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

  /* ---------- desi doors ------------------------------------------------------ */
  const D = DOORS, IN = 'assets/img/doors/inspiration/';
  const tile = (p, i, set) => `
    <li class="insp__item" style="--ar:${p.ar.toFixed(3)}">
      <button class="pop" data-gallery="${set}" data-index="${i}" aria-label="View larger: ${p.alt}">
        <img src="${IN}${p.img}.webp" alt="${p.alt}" loading="lazy" decoding="async">
      </button>
      ${p.tag ? `<span class="insp__tag">${p.tag}</span>` : ''}
    </li>`;
  $('#insp-desi').innerHTML = D.desi.map((p, i) => tile(p, i, 'desi')).join('');
  $('#insp-nouveau').innerHTML = D.nouveau.map((p, i) => tile(p, i, 'nouveau')).join('');
  $('#insp-palette').innerHTML = D.palette.map((c) => `<li style="--c:${c}"><span>${c.toUpperCase()}</span></li>`).join('');
  $('#variations-list').innerHTML = D.variations.map((v, i) => `
    <li class="variation">
      <button class="pop" data-gallery="variations" data-index="${i}" aria-label="View larger: ${v.alt}">
        <img src="assets/img/doors/variations/variation-${v.n}-sm.webp" alt="${v.alt}" loading="lazy" decoding="async">
      </button>
    </li>`).join('');
  $('#stripes').innerHTML = D.stripes.map((alt, i) => `
    <li class="swatch">
      <button class="pop" data-gallery="stripes" data-index="${i}" aria-label="View larger: ${alt}">
        <img src="assets/img/doors/stripes/stripe-${String(i + 1).padStart(2, '0')}.webp" alt="${alt}" loading="lazy" decoding="async">
      </button>
    </li>`).join('');

  /* ---------- mirage in bloom ------------------------------------------------ */
  const M = MIRAGE, MB = 'assets/img/mirage/';
  const two = (n) => String(n).padStart(2, '0');
  $('#mirage-insp').innerHTML = M.inspiration.map((p, i) => `
    <li class="mb-insp__item${p.span ? ' is-wide' : ''}" style="--ar:${p.ar.toFixed(3)}">
      <button class="pop" data-gallery="mirage-insp" data-index="${i}" aria-label="View larger: ${p.alt}">
        <img src="${MB}inspiration/${p.img}.webp" alt="${p.alt}" loading="lazy" decoding="async">
      </button>
      ${p.tag ? `<span class="insp__tag">${p.tag}</span>` : ''}
    </li>`).join('');
  $('#mirage-story').textContent = M.story;
  $('#mirage-palette').innerHTML = M.palette.map(([name, c]) => `<li style="--c:${c}"><span>${name}</span></li>`).join('');
  $('#mirage-concepts').innerHTML = M.concepts.map((c, i) => `
    <li class="mb-concept">
      <button class="pop" data-gallery="mirage-concepts" data-index="${i}" aria-label="View larger: ${c.alt}">
        <img src="${MB}concepts/concept-${two(i + 1)}-land.webp" alt="${c.alt}" loading="lazy" decoding="async">
      </button>
    </li>`).join('');
  $('#mirage-coords').innerHTML = M.coordinates.map((c, i) => `
    <li class="mb-coord" style="--ar:${c.ar}">
      <button class="pop" data-gallery="mirage-coords" data-index="${i}" aria-label="View larger: ${c.alt}">
        <img src="${MB}coordinates/coord-${i + 1}-sm.webp" alt="${c.alt}" loading="lazy" decoding="async">
      </button>
    </li>`).join('');
  $('#mirage-variations-list').innerHTML = M.variations.map((v, i) => `
    <li class="variation">
      <button class="pop" data-gallery="mirage-variations" data-index="${i}" aria-label="View larger: ${v.alt}">
        <img src="${MB}variations/variation-${i + 1}-sm.webp" alt="${v.alt}" loading="lazy" decoding="async">
      </button>
    </li>`).join('');

  // each main composition opens and closes its own colour variations
  const COMP_ALT = { 'comp-btn': D.composition.alt, 'mirage-comp-btn': M.composition.alt };
  $$('.comp__btn[data-variations]').forEach((btn) => {
    const vars = document.getElementById(btn.dataset.variations), alt = COMP_ALT[btn.id];
    btn.setAttribute('aria-label', `${alt}. Show colour variations`);
    btn.addEventListener('click', () => {
      const opening = vars.hidden;
      btn.setAttribute('aria-expanded', opening);
      btn.setAttribute('aria-label', `${alt}. ${opening ? 'Hide' : 'Show'} colour variations`);
      btn.classList.toggle('is-open', opening);
      vars.hidden = !opening;
      if (opening && hasGsap && !reduce) {
        gsap.fromTo($('.doors__sub', vars), { opacity: 0, y: 30, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'back.out(1.6)' });
        const items = $$('.variation', vars), mid = (items.length - 1) / 2;
        gsap.fromTo(items, { opacity: 0, y: -120, scale: 0.6, rotate: (i) => (i - mid) * 8 },
          { opacity: 1, y: 0, scale: 1, rotate: 0, duration: 0.9, ease: EASE, stagger: 0.09, delay: 0.15, clearProps: 'transform' });
      }
      if (hasGsap) ScrollTrigger.refresh();
      if (opening) setTimeout(() => vars.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' }), 250);
    });
  });

  /* ---------- lightbox: one viewer for every gallery on the page --------------- */
  const GALLERIES = {
    textures: TEXTURES.map((t) => ({ src: src(t, false), alt: t.alt })),
    desi: D.desi.map((p) => ({ src: IN + p.img + '.webp', alt: p.tag ? `${p.tag}: ${p.alt}` : p.alt })),
    nouveau: D.nouveau.map((p) => ({ src: IN + p.img + '.webp', alt: p.tag ? `${p.tag}: ${p.alt}` : p.alt })),
    variations: D.variations.map((v) => ({ src: `assets/img/doors/variations/variation-${v.n}.webp`, alt: v.alt })),
    print: [D.mainPrint],
    stripes: D.stripes.map((alt, i) => ({ src: `assets/img/doors/stripes/stripe-${String(i + 1).padStart(2, '0')}.webp`, alt })),

    'mirage-insp': M.inspiration.map((p) => ({ src: `${MB}inspiration/${p.img}.webp`, alt: p.tag ? `${p.tag}: ${p.alt}` : p.alt })),
    'mirage-concepts': M.concepts.map((c, i) => ({ src: `${MB}concepts/concept-${two(i + 1)}-rot.webp`, alt: c.alt })),
    'mirage-print': [{ src: `${MB}main-print.webp`, alt: M.mainPrint.alt }],
    'mirage-coords': M.coordinates.map((c, i) => ({ src: `${MB}coordinates/coord-${i + 1}.webp`, alt: c.alt })),
    'mirage-variations': M.variations.map((v, i) => ({ src: `${MB}variations/variation-${i + 1}.webp`, alt: v.alt })),
    ...Object.fromEntries(['transfer', 'block', 'screen'].map((k) =>
      ['sd-' + k, SURFACE[k].map((alt, i) => ({ src: `assets/img/surface/${k}-${i + 1}.webp`, alt }))])),
    wp: WEAVE.pieces.map((w, i) => ({ src: `assets/img/weave/weave-${i + 1}.webp`, alt: w.alt })),
    'sd-main': [{ src: 'assets/img/surface/main-1.webp', alt: SURFACE.main }],
  };
  const lb = $('#lightbox'), lbImg = $('#lightbox-img'), lbCap = $('#lightbox-cap');
  let gallery = GALLERIES.textures, current = 0, lastFocus = null;
  const show = (i) => {
    current = (i + gallery.length) % gallery.length;
    const t = gallery[current];
    lbImg.src = t.src; lbImg.alt = t.alt;
    lbCap.textContent = gallery.length > 1 ? `${String(current + 1).padStart(2, '0')} / ${String(gallery.length).padStart(2, '0')} · ${t.alt}` : t.alt;
    lb.classList.toggle('is-single', gallery.length < 2);
  };
  const open = (i, set = 'textures') => {
    gallery = GALLERIES[set];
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
  board.addEventListener('click', (e) => { const b = e.target.closest('.piece__btn'); if (b) open(+b.dataset.index, 'textures'); });
  /* ---------- surface design: image → techniques → each technique's prints ---- */
  const sdPop = (els) => {
    if (!hasGsap || reduce) return;
    gsap.fromTo(els, { opacity: 0, y: 40, scale: 0.6, rotate: (i) => (i % 2 ? 6 : -6) },
      { opacity: 1, y: 0, scale: 1, rotate: 0, duration: 0.85, ease: 'back.out(1.5)', stagger: 0.14, clearProps: 'transform' });
  };
  const sdToggle = (btn, panel, then) => {
    const opening = panel.hidden;
    panel.hidden = !opening;
    btn.setAttribute('aria-expanded', opening);
    btn.classList.toggle('is-open', opening);
    if (opening) then();
    if (hasGsap) ScrollTrigger.refresh();
  };
  $$('.sd-list').forEach((ul) => {
    const k = ul.dataset.set;
    ul.innerHTML = SURFACE[k].map((alt, i) => `
      <li class="sd-item">
        <button class="pop" data-gallery="sd-${k}" data-index="${i}" aria-label="View larger: ${alt}">
          <img src="assets/img/surface/${k}-${i + 1}-sm.webp" alt="${alt}" loading="lazy" decoding="async">
        </button>
      </li>`).join('');
  });
  const sdBtn = $('#surface-btn'), sdTech = $('#surface-techniques');
  sdBtn.setAttribute('aria-label', `${SURFACE.main}. Show techniques`);
  sdBtn.addEventListener('click', () => sdToggle(sdBtn, sdTech, () => {
    sdPop($$('.sd-group', sdTech));
    setTimeout(() => sdTech.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' }), 250);
  }));
  $$('.sd-toggle').forEach((btn) => {
    const ul = document.getElementById(btn.getAttribute('aria-controls'));
    btn.addEventListener('click', () => sdToggle(btn, ul, () => sdPop($$('.sd-item', ul))));
  });
  /* ---------- weave projects: the pieces scatter out from the centre image ---- */
  const wpBoard = $('#wp-board'), wpBtn = $('#wp-btn'), wpList = $('#wp-pieces');
  wpList.innerHTML = WEAVE.pieces.map((w, i) => `
    <li class="wp-piece" style="--x:${w.x}%; --y:${w.y}%; --r:${w.r}deg; --d:${i * 0.09}s">
      <button class="pop" data-gallery="wp" data-index="${i}" aria-label="View larger: ${w.alt}" tabindex="-1">
        <img src="assets/img/weave/weave-${i + 1}-sm.webp" alt="${w.alt}" loading="lazy" decoding="async">
      </button>
    </li>`).join('');
  wpBtn.setAttribute('aria-label', `${WEAVE.main}. Scatter the weaves around it`);
  wpBtn.addEventListener('click', () => {
    const opening = !wpBoard.classList.contains('is-open');
    wpBoard.classList.toggle('is-open', opening);
    wpBtn.classList.toggle('is-open', opening);
    wpBtn.setAttribute('aria-expanded', opening);
    $$('.pop', wpList).forEach((b) => b.tabIndex = opening ? 0 : -1);
    if (hasGsap) setTimeout(() => ScrollTrigger.refresh(), 900);
  });
  $$('#doors, #mirage, #surface, #weave-projects').forEach((sec) => sec.addEventListener('click', (e) => { const b = e.target.closest('.pop'); if (b) open(+b.dataset.index, b.dataset.gallery); }));
  document.querySelectorAll('.print__img').forEach((b) => b.addEventListener('click', () => open(0, b.dataset.gallery)));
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
  // Desi Doors: title, then each block's pieces rise in turn
  $$('.doors__head').forEach((h) => gsap.from($$('.doors__title span, .doors__script', h), { opacity: 0, y: 60, duration: 1.2, ease: EASE, stagger: 0.2, scrollTrigger: { trigger: h, start: 'top 80%' } }));
  $$('.doors__block').forEach((blk) => {
    gsap.from($$('.doors__sub', blk).filter((h) => !h.closest('.variations')), { opacity: 0, x: -30, duration: 0.9, ease: EASE, stagger: 0.15, scrollTrigger: { trigger: blk, start: 'top 78%' } });
  });
  ScrollTrigger.batch('.insp__item, .insp__story, .swatch, .mb-insp__item, .mb-story, .mb-concept, .mb-coord', {
    start: 'top 92%',
    onEnter: (els) => gsap.from(els, { opacity: 0, y: 50, duration: 1, ease: EASE, stagger: 0.08, clearProps: 'transform,opacity' }),
  });
  $$('.insp__palette, .mb-palette').forEach((pal) => gsap.from($$('li', pal), { scaleY: 0, transformOrigin: 'bottom', duration: 0.6, ease: EASE, stagger: 0.05, scrollTrigger: { trigger: pal, start: 'top 92%' } }));
  $$('.comp').forEach((c) => gsap.from($('.comp__btn', c), { opacity: 0, y: 60, rotate: -3, duration: 1.2, ease: EASE, scrollTrigger: { trigger: c, start: 'top 82%' } }));
  document.querySelectorAll('.print__img--wide').forEach((el) => gsap.from(el, { clipPath: 'inset(0 100% 0 0)', duration: 1.6, ease: 'power3.inOut', scrollTrigger: { trigger: el, start: 'top 85%' } }));
})();
