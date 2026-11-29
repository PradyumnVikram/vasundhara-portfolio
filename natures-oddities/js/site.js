/* ==========================================================================
   Nature's Oddities: intro video, inspiration board, swipe sliders, lightbox.
   ========================================================================== */
(function () {
  const hasGsap = typeof gsap !== 'undefined';
  if (hasGsap) gsap.registerPlugin(ScrollTrigger);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const IMG = 'assets/img/';

  /* ---------- intro: plays once and holds on the portrait --------------------- */
  const intro = $('#intro');
  if (reduce) { intro.poster = 'assets/video/intro-last.jpg'; intro.preload = 'metadata'; }
  else { const p = intro.play(); if (p && p.catch) p.catch(() => { intro.controls = true; }); }
  $('#replay').addEventListener('click', () => {
    scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    intro.currentTime = 0; intro.play().catch(() => {});
  });

  /* ---------- nav: tucks away while reading down ------------------------------- */
  const nav = $('#nav'); let lastY = 0;
  addEventListener('scroll', () => {
    const y = scrollY;
    nav.classList.toggle('is-hidden', y > innerHeight && y > lastY + 4);
    if (y < lastY - 4) nav.classList.remove('is-hidden');
    nav.classList.toggle('is-solid', y > 40);
    lastY = y;
  }, { passive: true });

  /* ---------- inspiration & concept ------------------------------------------- */
  $('#insp').innerHTML = ODD.inspiration.map((p, i) => `
    <li class="insp__item">
      <button class="pop" data-gallery="inspiration" data-index="${i}" aria-label="View larger: ${p.alt}">
        <img src="${IMG}inspiration/${p.img}.webp" alt="${p.alt}" loading="lazy" decoding="async">
      </button>
      ${p.tag ? `<span class="insp__tag">${p.tag}</span>` : ''}
    </li>`).join('');
  $('#keywords').innerHTML = ODD.keywords.map((k) => `<li>${k}</li>`).join('');
  $('#palette').innerHTML = ODD.palette.map((c) => `<li style="--c:${c}" title="${c.toUpperCase()}"></li>`).join('');

  /* ---------- lightbox ---------------------------------------------------------- */
  const GAL = {
    inspiration: ODD.inspiration.map((p) => ({ src: `${IMG}inspiration/${p.img}.webp`, alt: p.alt })),
    composition: ODD.composition.map((s) => ({ src: `${IMG}${s.src}.webp`, alt: `${s.name}: ${s.alt}` })),
    repeat: ODD.repeat.map((s) => ({ src: `${IMG}${s.src}.webp`, alt: `${s.name}: ${s.alt}` })),
    ideation: ODD.ideation.map((s, i) => ({ src: `${IMG}ideation/ideation-${i + 1}.webp`, alt: s.alt })),
    coordinates: ODD.coordinates.map((s, i) => ({ src: `${IMG}coordinates/coord-${i + 1}.webp`, alt: `${s.name}: ${s.alt}` })),
    ...Object.fromEntries(Object.entries(ODD.craft).map(([k, list]) =>
      [k, list.map((alt, i) => ({ src: `${IMG}craft/${k}-${i + 1}.webp`, alt }))])),
    stripes: ODD.stripes.map((s, i) => ({ src: `${IMG}stripes/stripe-${i + 1}.webp`, alt: `${s.name}: ${s.alt}` })),
  };
  const lb = $('#lightbox'), lbImg = $('#lb-img'), lbCap = $('#lb-cap');
  let gal = [], cur = 0, lastFocus = null;
  const show = (i) => {
    cur = (i + gal.length) % gal.length;
    lbImg.src = gal[cur].src; lbImg.alt = gal[cur].alt;
    lbCap.textContent = `${String(cur + 1).padStart(2, '0')} / ${String(gal.length).padStart(2, '0')} · ${gal[cur].alt}`;
  };
  const open = (set, i) => {
    gal = GAL[set]; show(i); lastFocus = document.activeElement;
    lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; $('.lightbox__close').focus();
  };
  const close = () => {
    lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; lastFocus && lastFocus.focus();
  };
  const card = (set, dir, file, s, i) => `
    <li class="card">
      <button class="pop" data-gallery="${set}" data-index="${i}" aria-label="View larger: ${s.name || s.alt}">
        <img src="${IMG}${dir}/${file}-${i + 1}-sm.webp" alt="${s.alt}" loading="lazy" decoding="async">
      </button>
      ${s.name ? `<p class="card__name">${s.name}</p>` : ''}
    </li>`;
  $('#ideation-more').innerHTML = ODD.ideation.slice(1).map((s, k) => card('ideation', 'ideation', 'ideation', s, k + 1)).join('');
  $('#coords').innerHTML = ODD.coordinates.map((s, i) => card('coordinates', 'coordinates', 'coord', s, i)).join('');
  $('#stripes-list').innerHTML = ODD.stripes.map((s, i) => card('stripes', 'stripes', 'stripe', s, i)).join('');
  $$('#ideation-more, #coords, #stripes-list').forEach((l) => l.addEventListener('click', (e) => {
    const b = e.target.closest('.pop'); if (b) open(b.dataset.gallery, +b.dataset.index);
  }));
  // the first study opens the rest, which pop out one by one
  const ideaBtn = $('#ideation-btn'), ideaMore = $('#ideation-more');
  ideaBtn.setAttribute('aria-label', `${ODD.ideation[0].alt}. Show more studies`);
  ideaBtn.addEventListener('click', () => {
    const opening = ideaMore.hidden;
    ideaMore.hidden = !opening;
    ideaBtn.classList.toggle('is-open', opening);
    ideaBtn.setAttribute('aria-expanded', opening);
    ideaBtn.setAttribute('aria-label', `${ODD.ideation[0].alt}. ${opening ? 'Hide' : 'Show'} more studies`);
    if (opening && hasGsap && !reduce) {
      gsap.fromTo($$('.card', ideaMore), { opacity: 0, scale: 0.4, y: -80, rotate: (i) => (i - 1.5) * 12 },
        { opacity: 1, scale: 1, y: 0, rotate: 0, duration: 0.9, ease: 'back.out(1.5)', stagger: 0.12, clearProps: 'transform' });
    }
    if (hasGsap) ScrollTrigger.refresh();
    if (opening) setTimeout(() => ideaMore.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' }), 250);
  });
  /* ---------- craft swatches ---------------------------------------------- */
  const craftCard = (set, alt, i) => `
    <li class="card">
      <button class="pop" data-gallery="${set}" data-index="${i}" aria-label="View larger: ${alt}">
        <img src="${IMG}craft/${set}-${i + 1}-sm.webp" alt="${alt}" loading="lazy" decoding="async">
      </button>
    </li>`;
  const popIn = (items) => {
    if (!hasGsap || reduce) return;
    gsap.fromTo(items, { opacity: 0, scale: 0.4, x: 80, rotate: (i) => (i % 2 ? 8 : -8) },
      { opacity: 1, scale: 1, x: 0, rotate: 0, duration: 0.8, ease: 'back.out(1.5)', stagger: 0.14, clearProps: 'transform' });
  };
  const toggle = (btn, panel, opening) => {
    panel.hidden = !opening;
    btn.setAttribute('aria-expanded', opening);
    btn.classList.toggle('is-open', opening);
    if (hasGsap) ScrollTrigger.refresh();
  };
  // a lead image: the rest slide out one by one beside it
  $$('.reveal').forEach((r) => {
    const set = r.dataset.set, list = ODD.craft[set];
    const lead = $('.reveal__lead', r), track = $('.reveal__track', r);
    lead.setAttribute('aria-label', `${list[0]}. Show more`);
    track.innerHTML = list.slice(1).map((alt, k) => craftCard(set, alt, k + 1)).join('');
    lead.addEventListener('click', () => {
      const opening = track.hidden;
      toggle(lead, track, opening);
      if (opening) { track.scrollLeft = 0; popIn($$('.card', track)); setTimeout(() => track.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' }), 250); }
    });
  });
  $('#embroidery-track').innerHTML = ODD.craft.embroidery.map((alt, i) => craftCard('embroidery', alt, i)).join('');
  // headings that open their section
  $$('.head-toggle').forEach((btn) => {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    btn.addEventListener('click', () => {
      const opening = panel.hidden;
      toggle(btn, panel, opening);
      if (opening && hasGsap && !reduce) {
        gsap.fromTo($$('.crafts__sub, .reveal, #embroidery-track .card', panel), { opacity: 0, y: 40, scale: 0.9 },
          { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'back.out(1.4)', stagger: 0.15, clearProps: 'transform' });
      }
    });
  });
  $$('.crafts').forEach((sec) => sec.addEventListener('click', (e) => {
    const b = e.target.closest('.pop'); if (b) open(b.dataset.gallery, +b.dataset.index);
  }));
  $('#insp').addEventListener('click', (e) => { const b = e.target.closest('.pop'); if (b) open('inspiration', +b.dataset.index); });
  lb.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) close();
    const s = e.target.closest('[data-step]'); if (s) show(cur + +s.dataset.step);
  });
  addEventListener('keydown', (e) => {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') show(cur + 1);
    if (e.key === 'ArrowLeft') show(cur - 1);
  });
  let sx = null;
  lb.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => {
    if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
  });

  /* ---------- sliders: swipe from the original through each colourway ---------- */
  $$('.slider').forEach((sl) => {
    const set = sl.dataset.set, items = ODD[set];
    const track = $('.slider__track', sl), dots = $('.slider__dots', sl);
    track.innerHTML = items.map((s, i) => `
      <figure class="slide${i === 0 ? ' is-active' : ''}">
        <button class="slide__btn" data-index="${i}" aria-label="View larger: ${s.name}">
          <img src="${IMG}${s.src}-sm.webp" alt="${s.alt}" width="620" height="898" ${i > 1 ? 'loading="lazy"' : ''} decoding="async">
        </button>
        <figcaption>${s.name}</figcaption>
      </figure>`).join('');
    dots.innerHTML = items.map((s, i) => `<button aria-label="Show ${s.name}"${i === 0 ? ' aria-current="true"' : ''}></button>`).join('');
    const slides = $$('.slide', track), dotBtns = $$('button', dots);
    let active = 0;
    const setActive = (i) => {
      if (i === active) return;
      active = i;
      slides.forEach((s, k) => s.classList.toggle('is-active', k === i));
      dotBtns.forEach((d, k) => d.toggleAttribute('aria-current', k === i));
      $('.slider__count', sl).textContent = `${String(i + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
      $('.slider__name', sl).textContent = items[i].name;
      if (i > 0) sl.classList.add('was-swiped');
    };
    $('.slider__name', sl).textContent = items[0].name;
    const go = (i) => {
      i = Math.max(0, Math.min(items.length - 1, i));
      const s = slides[i];
      track.scrollTo({ left: s.offsetLeft - (track.clientWidth - s.clientWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
    };
    // which slide sits in the centre?
    let raf = 0;
    track.addEventListener('scroll', () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const mid = track.scrollLeft + track.clientWidth / 2;
        let best = 0, bd = Infinity;
        slides.forEach((s, k) => { const d = Math.abs(s.offsetLeft + s.clientWidth / 2 - mid); if (d < bd) { bd = d; best = k; } });
        setActive(best);
      });
    }, { passive: true });
    $$('.slider__btn', sl).forEach((b) => b.addEventListener('click', () => go(active + +b.dataset.step)));
    dotBtns.forEach((d, k) => d.addEventListener('click', () => go(k)));
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(active + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(active - 1); }
    });
    track.addEventListener('click', (e) => {
      const b = e.target.closest('.slide__btn'); if (!b) return;
      const i = +b.dataset.index;
      if (i === active) open(set, i); else go(i);   // a side slide slides in first, the centred one opens
    });
    // desktop: drag with the mouse like a swipe
    let down = null;
    track.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') down = { x: e.clientX, l: track.scrollLeft, moved: false }; });
    addEventListener('pointermove', (e) => {
      if (!down) return; const dx = e.clientX - down.x;
      if (Math.abs(dx) > 6) { down.moved = true; track.classList.add('is-dragging'); track.scrollLeft = down.l - dx; }
    });
    addEventListener('pointerup', () => {
      if (!down) return; const moved = down.moved; down = null; track.classList.remove('is-dragging');
      if (moved) { go(active); track.addEventListener('click', (e) => e.stopPropagation(), { capture: true, once: true }); }
    });
  });

  if (!hasGsap || reduce) return;

  /* ---------- scroll reveals ---------------------------------------------------- */
  $$('.nav__links a').forEach((a) => {
    const sec = $(a.getAttribute('href'));
    ScrollTrigger.create({ trigger: sec, start: 'top 45%', end: 'bottom 45%', onToggle: (st) => a.classList.toggle('is-active', st.isActive) });
  });
  gsap.from('.hero__text > *', { opacity: 0, y: 40, duration: 1.1, ease: 'power3.out', stagger: 0.15, delay: 0.4 });
  gsap.from('.hero__frame', { opacity: 0, y: 30, scale: 0.97, duration: 1.2, ease: 'power3.out' });
  $$('.block__title').forEach((t) => gsap.from(t, { opacity: 0, x: -40, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: t, start: 'top 85%' } }));
  gsap.from('.ideation__lead', { opacity: 0, y: 60, rotate: -3, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.ideation', start: 'top 82%' } });
  ScrollTrigger.batch('#coords .card, #stripes-list .card', {
    start: 'top 92%',
    onEnter: (els) => gsap.from(els, { opacity: 0, y: 60, duration: 1, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity' }),
  });
  ScrollTrigger.batch('.insp__item', {
    start: 'top 92%',
    onEnter: (els) => gsap.from(els, { opacity: 0, y: 60, rotate: (i) => (i % 2 ? 5 : -5), duration: 1, ease: 'power3.out', stagger: 0.08, clearProps: 'transform,opacity' }),
  });
  gsap.from('.about__name, .about__kicker, .about__photo, .about__text p', { opacity: 0, y: 40, duration: 1.1, ease: 'power3.out', stagger: 0.12, scrollTrigger: { trigger: '.about', start: 'top 75%' } });
  gsap.from('.concept__text', { opacity: 0, y: 40, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.concept', start: 'top 70%' } });
  gsap.from('.keywords li', { opacity: 0, y: 14, duration: 0.5, ease: 'power2.out', stagger: 0.05, scrollTrigger: { trigger: '.keywords', start: 'top 88%' } });
  gsap.from('.palette li', { scale: 0, duration: 0.6, ease: 'back.out(2)', stagger: 0.06, scrollTrigger: { trigger: '.palette', start: 'top 92%' } });
  $$('.slider').forEach((sl) => gsap.from($$('.slide', sl), { opacity: 0, x: 120, duration: 1.1, ease: 'power3.out', stagger: 0.1, scrollTrigger: { trigger: sl, start: 'top 80%' }, clearProps: 'transform,opacity' }));
})();
