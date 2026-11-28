/* ==========================================================================
   Site behaviour: banner video, nav, scroll choreography, work grid.
   Motion: slow and soft, like pages of a scrapbook settling.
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
  const video = $('#banner-video'), cue = $('#scroll-cue'), hint = $('#banner-hint');
  const sound = $('#sound');
  const reveal = () => { cue.classList.add('is-visible'); hint.classList.add('is-visible'); };
  const hide = () => { cue.classList.remove('is-visible'); hint.classList.remove('is-visible'); };

  // landscape screens fill with the collage; portrait screens show all of it
  const fit = () => video.classList.toggle('is-contain', innerWidth / Math.max(1, innerHeight) < 1.2);
  fit(); addEventListener('resize', fit);

  video.addEventListener('ended', reveal);
  // the hint and scroll cue arrive as the quote settles, a little before the end
  video.addEventListener('timeupdate', () => { if (video.duration && video.currentTime > video.duration - 1.2) reveal(); });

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
    if (on && (video.paused || video.ended)) { hide(); video.currentTime = video.ended ? 0 : video.currentTime; video.play().catch(() => {}); }
  });

  /* ---------- nav state ------------------------------------------------------ */
  const nav = $('#nav');
  let lastY = 0;
  addEventListener('scroll', () => {
    const y = scrollY, h = innerHeight;
    nav.classList.toggle('is-hidden', y > h && y > lastY + 4);
    if (y < lastY - 4) nav.classList.remove('is-hidden');
    lastY = y;
  }, { passive: true });

  /* ---------- work grid ------------------------------------------------------ */
  const list = $('#projects');
  const TAGS = { architecture: 'Architecture', ornament: 'Ornament', textile: 'Textile & Print' };
  list.innerHTML = PROJECTS.map((p, i) => `
    <li class="project" data-tag="${p.tag}" style="--tilt: ${[-1.4, 0.9, -0.6, 1.3, -1, 0.7, -1.2, 1, -0.5][i % 9]}deg">
      <button class="project__btn" data-index="${i}" aria-label="Open ${p.title}">
        <div class="project__cover" style="--ar: ${p.ar || '4 / 5'}">
          <img src="${p.cover}" alt="${p.title}: ${p.subtitle}" loading="lazy" decoding="async">
          <span class="project__veil"></span>
          <span class="project__view">View piece ✦</span>
        </div>
        <div class="project__meta">
          <span class="project__num">${String(i + 1).padStart(2, '0')}</span>
          <h3 class="project__title">${p.title}</h3>
          <span class="project__sub">${p.subtitle}</span>
          <span class="project__tag">${TAGS[p.tag] || p.tag}</span>
        </div>
      </button>
    </li>`).join('');

  $('#filters').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#filters button').forEach((x) => { x.classList.toggle('is-active', x === b); x.setAttribute('aria-selected', x === b); });
    const f = b.dataset.filter;
    const items = $$('.project', list);
    const apply = () => {
      items.forEach((li) => li.classList.toggle('is-hidden', f !== 'all' && li.dataset.tag !== f));
      list.classList.toggle('is-filtered', f !== 'all');
    };
    if (!hasGsap || reduce) { apply(); return; }
    gsap.to(items, {
      opacity: 0, y: 16, duration: 0.25, ease: 'power2.in', stagger: 0.03,
      onComplete() {
        apply();
        const shown = items.filter((li) => !li.classList.contains('is-hidden'));
        gsap.fromTo(shown, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: EASE, stagger: 0.07 });
        ScrollTrigger.refresh();
      },
    });
  });

  // drawer
  const drawer = $('#drawer');
  let lastFocus = null;
  const openDrawer = (i) => {
    const p = PROJECTS[i];
    $('#drawer-cover').innerHTML = `<img src="${p.cover}" alt="${p.title}: ${p.subtitle}">`;
    $('#drawer-meta').textContent = `${String(i + 1).padStart(2, '0')} · ${TAGS[p.tag] || p.tag}`;
    $('#drawer-title').textContent = p.title;
    $('#drawer-desc').textContent = p.desc;
    $('#drawer-facts').innerHTML = Object.entries(p.facts).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
    lastFocus = document.activeElement;
    drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $('.drawer__close').focus();
    if (hasGsap && !reduce) gsap.fromTo('.drawer__body > *', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: EASE, stagger: 0.07, delay: 0.25 });
  };
  const closeDrawer = () => {
    drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lastFocus && lastFocus.focus();
  };
  list.addEventListener('click', (e) => { const b = e.target.closest('.project__btn'); if (b) openDrawer(+b.dataset.index); });
  drawer.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) closeDrawer(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && drawer.classList.contains('is-open')) closeDrawer(); });

  /* ---------- split block words into masked letters --------------------------- */
  $$('[data-split]').forEach((el) => {
    el.innerHTML = [...el.textContent].map((c) => `<span class="mask"><span class="ch">${c}</span></span>`).join('');
  });

  if (!hasGsap || reduce) { document.documentElement.classList.add('no-motion'); return; }

  // highlight the section in view
  $$('.nav__links a').forEach((a) => {
    const sec = $(a.getAttribute('href'));
    ScrollTrigger.create({ trigger: sec, start: 'top 45%', end: 'bottom 45%', onToggle: (st) => a.classList.toggle('is-active', st.isActive) });
  });

  /* ---------- scroll choreography -------------------------------------------- */
  $$('.rule--h').forEach((r) => gsap.from(r, { scaleX: 0, duration: 1.4, ease: 'power2.inOut', scrollTrigger: { trigger: r.parentElement, start: 'top 75%' } }));
  $$('.rule--v').forEach((r) => gsap.from(r, { scaleY: 0, duration: 1.1, ease: 'power2.inOut', delay: 0.2, scrollTrigger: { trigger: r.parentElement, start: 'top 75%' } }));

  $$('.reveal-label').forEach((l) => gsap.from(l, {
    opacity: 0, letterSpacing: '0.7em', duration: 1.2, ease: 'power2.out',
    scrollTrigger: { trigger: l, start: 'top 88%' },
  }));

  $$('.duo').forEach((d) => {
    const t = gsap.timeline({ scrollTrigger: { trigger: d, start: 'top 80%' } });
    t.from($('.duo__script', d), { clipPath: 'inset(-20% 100% -20% 0)', x: -24, duration: 1.3, ease: 'power2.inOut' })
     .from($$('.ch', d), { yPercent: 110, duration: 0.9, ease: EASE, stagger: 0.06 }, 0.45);
  });

  // About: words rise, the golden door swings open, the portrait settles in its
  // frame, then each note is written in and its arrow drawn
  $$('#aboutme .draw').forEach((p) => {
    const l = p.getTotalLength ? p.getTotalLength() : 200;
    gsap.set(p, { strokeDasharray: l + 1, strokeDashoffset: l + 1 });
  });
  const am = gsap.timeline({ scrollTrigger: { trigger: '#aboutme', start: 'top 70%' }, defaults: { ease: EASE } });
  am.from('.aboutme__word--hello', { yPercent: 40, opacity: 0, duration: 1.1 })
    .from('.aboutme__door', { opacity: 0, scaleY: 0.85, transformOrigin: 'bottom', duration: 1, ease: 'power3.inOut' }, 0.15)
    .from('.aboutme__door i:first-child', { rotateY: 0, duration: 1.4, ease: 'power2.inOut' }, 0.5)
    .from('.aboutme__door i:last-child', { rotateY: 0, duration: 1.4, ease: 'power2.inOut' }, 0.5)
    .from('.aboutme__frame', { y: 40, opacity: 0, scale: 0.92, duration: 1.2 }, 0.8)
    .from('.aboutme__word--name', { yPercent: 50, opacity: 0, duration: 1 }, 1);
  $$('.note').forEach((n, i) => {
    const at = 1.5 + i * 0.25;
    am.from($('.hand', n), { clipPath: n.classList.contains('note--l') ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)', duration: 0.8, ease: 'power2.inOut' }, at)
      .to($$('.draw', n), { strokeDashoffset: 0, duration: 0.45, stagger: 0.25, ease: 'power1.inOut' }, at + 0.35);
  });
  am.to('.doodle .draw', { strokeDashoffset: 0, duration: 1.4, stagger: 0.15, ease: 'power1.inOut' }, 2.2)
    .from('.doodle .fill', { scale: 0, rotate: -90, transformOrigin: 'center', duration: 0.8, stagger: 0.15, ease: 'back.out(2)' }, 2.4)
    .from('.aboutme__cta span:first-child', { opacity: 0, y: 14, duration: 0.6 }, 3.2)
    .from('.aboutme__cta span:last-child', { opacity: 0, y: 14, duration: 0.6 }, 3.4)
    .to('.aboutme__cta .draw', { strokeDashoffset: 0, duration: 0.6 }, 3.8);
  // sparkles keep twinkling
  gsap.to('.doodle .fill', { opacity: 0.45, scale: 0.8, transformOrigin: 'center', duration: 1.6, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: 0.5, delay: 4 });

  // marquee: steady drift, nudged by scroll velocity
  const loop = gsap.to('#marquee', { xPercent: -50, duration: 34, ease: 'none', repeat: -1 });
  ScrollTrigger.create({
    trigger: '.marquee', start: 'top bottom', end: 'bottom top',
    onUpdate: (s) => {
      const v = gsap.utils.clamp(-4, 4, s.getVelocity() / 300);
      gsap.to(loop, { timeScale: 1 + Math.abs(v), duration: 0.3, overwrite: true });
      gsap.to(loop, { timeScale: 1, duration: 1.2, delay: 0.3 });
    },
  });

  // cards drop onto the board like prints being pinned
  ScrollTrigger.batch('.project', {
    start: 'top 90%',
    onEnter: (els) => gsap.fromTo(els,
      { opacity: 0, y: 60, rotate: (i) => (i % 2 ? 6 : -6) },
      { opacity: 1, y: 0, rotate: 0, duration: 1.1, ease: EASE, stagger: 0.12, overwrite: true }),
  });
  $$('.project:nth-child(even) .project__cover').forEach((c) => gsap.to(c, {
    y: -26, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'bottom top', scrub: 1 },
  }));

  // contact: the doorway draws itself, then the light comes on
  $$('.contact__door .door-line, .contact__door .door-leaf').forEach((p) => {
    const l = p.getTotalLength(); gsap.set(p, { strokeDasharray: l, strokeDashoffset: l });
  });
  gsap.timeline({ scrollTrigger: { trigger: '.contact__door', start: 'top 85%' } })
    .to('.contact__door .door-line, .contact__door .door-leaf', { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', stagger: 0.08 })
    .from('.contact__door .door-glow', { opacity: 0, duration: 1.2, ease: 'power1.out' }, '-=0.6')
    .from('.door-sparks path', { scale: 0, transformOrigin: 'center', duration: 0.6, stagger: 0.15, ease: 'back.out(2)' }, '-=0.6')
    .add(() => gsap.to('.door-sparks path', { opacity: 0.35, duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: 0.4 }));

  gsap.from('.contact__mail, .contact__links li', {
    opacity: 0, y: 30, duration: 1, ease: EASE, stagger: 0.08,
    scrollTrigger: { trigger: '.contact__mail', start: 'top 90%' },
  });
})();
