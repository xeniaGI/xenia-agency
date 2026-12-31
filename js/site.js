// Xenia: theme toggle, nav and menu sheet, form checks and the AI stat count-up.
const nav = document.getElementById('nav');
const toggle = nav.querySelector('.nav__toggle');
const sheet = document.getElementById('sheet');

// light / dark toggle, remembered on this device and kept across every page and open tab
const themeBtn = document.querySelector('.theme-toggle');
const isDark = () => document.documentElement.dataset.theme === 'dark';
const setTheme = (dark) => {
  if (dark) document.documentElement.dataset.theme = 'dark'; else delete document.documentElement.dataset.theme;
  themeBtn.setAttribute('aria-pressed', String(dark));
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0a0b0a' : '#ffffff');   // browser bar matches the page
};
document.querySelector('meta[name="theme-color"]')?.setAttribute('content', isDark() ? '#0a0b0a' : '#ffffff');
const savedTheme = () => { try { return localStorage.getItem('xenia-theme'); } catch (e) { return null; } };
themeBtn.addEventListener('click', () => {
  const dark = !isDark();
  setTheme(dark);
  try { localStorage.setItem('xenia-theme', dark ? 'dark' : 'light'); } catch (e) {}
});
setTheme(isDark());
// another tab changed the theme: follow it straight away
addEventListener('storage', (e) => { if (e.key === 'xenia-theme' && e.newValue) setTheme(e.newValue === 'dark'); });
// back / forward can restore a page from memory with its old theme: re-apply the saved one
addEventListener('pageshow', (e) => { const t = savedTheme(); if (e.persisted && t) setTheme(t === 'dark'); });
// opened from disk, some browsers keep storage per file: carry the theme in the link instead
if (location.protocol === 'file:') {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || a.target || !/^[\w-]+\.html(#.*)?$/.test(a.getAttribute('href'))) return;
    const url = new URL(a.href);
    url.searchParams.set('theme', isDark() ? 'dark' : 'light');
    a.href = url.href;
  });
}

const onScroll = () => nav.classList.toggle('is-scrolled', scrollY > 12 || !sheet.hidden);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

function setMenu(open) {
  sheet.hidden = !open;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  onScroll();
}
toggle.addEventListener('click', () => setMenu(sheet.hidden));
sheet.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !sheet.hidden) { setMenu(false); toggle.focus(); } });
// small screens: the header link strip starts scrolled to the current page
if (matchMedia('(max-width: 900px)').matches) { const here = nav.querySelector('.nav__links > a[aria-current="page"], .nav__links > .dd.is-here'); const strip = nav.querySelector('.nav__links'); if (here && strip) strip.scrollLeft = here.offsetLeft - strip.offsetLeft - 16; }
matchMedia('(min-width: 901px)').addEventListener('change', (e) => e.matches && setMenu(false));

// booking form: errors under each field, then send it to Formspree (or the mail app until Formspree is set up)
const form = document.getElementById('book-form');
if (form) {
  // 12-30: "schedule on our calendar" becomes a link once the booking link is pasted into data-booking
  const cal = (form.dataset.booking || '').trim();
  if (/^https:\/\//.test(cal)) document.querySelectorAll('[data-cal]').forEach((el) => {
    const a = document.createElement('a');
    a.href = cal; a.target = '_blank'; a.rel = 'noopener'; a.className = el.className; a.textContent = el.textContent;
    el.replaceWith(a);
  });
  form.addEventListener('submit', (e) => {
    const checks = [
      [form.querySelector('#f-name'), (el) => el.value.trim().length > 0],
      [form.querySelector('#f-email'), (el) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim())],
    ];
    let firstBad = null;
    for (const [el, ok] of checks) {
      const err = document.getElementById(el.getAttribute('aria-describedby'));
      const good = ok(el);
      el.setAttribute('aria-invalid', String(!good));
      err.hidden = good;
      if (!good && !firstBad) firstBad = el;
    }
    const needErr = document.getElementById('f-need-err');
    const anyNeed = form.querySelectorAll('input[name="need"]:checked').length > 0;
    needErr.hidden = anyNeed;
    if (!anyNeed && !firstBad) firstBad = form.querySelector('input[name="need"]');
    if (firstBad) { e.preventDefault(); firstBad.focus(); return; }
    // with a Formspree address set, send it from the page and thank them in place
    const endpoint = (form.dataset.formspree || '').trim();
    if (!endpoint) return;   // no address yet: the browser opens the visitor's email app
    e.preventDefault();
    sendToFormspree(endpoint);
  });

  const status = form.querySelector('.form__status');
  const submitBtn = form.querySelector('button[type="submit"]');
  async function sendToFormspree(endpoint) {
    const data = new FormData(form);
    // autocorrect and text expansions can leave stray spaces: send clean values
    for (const [k, v] of [...data.entries()]) if (typeof v === 'string' && v !== v.trim()) data.set(k, v.trim());
    // the ticked services arrive as one readable line
    const needs = data.getAll('need');
    data.delete('need');
    data.append('need', needs.join(', '));
    submitBtn.disabled = true;
    status.hidden = false;
    status.className = 'form__status';
    status.textContent = 'Sending…';
    try {
      const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      status.classList.add('is-ok');
      const booking = (form.dataset.booking || '').trim();
      if (/^https:\/\//.test(booking)) {
        // a booking link is set: let them pick the call time now instead of waiting for our email
        status.textContent = "Thank you, we've got your message. Pick a time for your video call now: ";
        const go = document.createElement('a');
        go.className = 'btn btn--primary form__book';
        go.href = booking;
        go.target = '_blank';
        go.rel = 'noopener';
        go.textContent = 'Pick a time';
        status.appendChild(go);
      } else {
        status.textContent = "Thank you. We've got your message and will reply by email with times for a call.";
      }
    } catch (err) {
      // the host or a blocker stopped the background send: post the form the plain way instead,
      // and Formspree shows its own thank-you page
      if (err instanceof TypeError && form.action.startsWith('https://formspree.io/')) { HTMLFormElement.prototype.submit.call(form); return; }
      status.classList.add('is-bad');
      status.innerHTML = 'That didn\'t send. Please try again, or email us at <a href="mailto:info@xenia-branding.com">info@xenia-branding.com</a>.';
    } finally {
      submitBtn.disabled = false;
    }
  }
  // in the message box Enter adds a line; Ctrl+Enter (Cmd+Enter on a Mac) sends the form
  form.querySelector('#f-msg')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); form.requestSubmit(); }
  });
  form.addEventListener('input', (e) => {
    const el = e.target;
    if (el.getAttribute('aria-invalid') === 'true') {
      el.setAttribute('aria-invalid', 'false');
      const err = document.getElementById(el.getAttribute('aria-describedby'));
      if (err) err.hidden = true;
    }
    if (el.name === 'need') document.getElementById('f-need-err').hidden = true;
  });
}

// AI stats: count up once when they scroll into view (home page only)
const counts = document.querySelectorAll('[data-count]');
if (counts.length && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  counts.forEach((el) => { el.textContent = '0'; });
  const io = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    io.disconnect();
    const t0 = performance.now(), dur = 1600;
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur), k = 1 - Math.pow(1 - p, 4);
      counts.forEach((el) => { el.textContent = String(Math.round(+el.dataset.count * k)); });
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, { threshold: 0.4 });
  io.observe(counts[0].closest('.stats') || counts[0]);
}

// sections rise into view as you scroll; anything already on screen at load is left alone
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const groups = '.section-head, .cards > *, .steps > li, .stats > *, .stats__how, .with li, .with__all, .split__text, .split__visual, .price-card, .price-note, .faq__item, .cta-band__inner, .form, .footer__top';
  const items = [...document.querySelectorAll(groups)].filter((el) => !el.closest('.teardown') && el.getBoundingClientRect().top > innerHeight);
  const seen = new Map();
  items.forEach((el) => {
    // siblings arrive one after another
    const n = seen.get(el.parentElement) || 0;
    seen.set(el.parentElement, n + 1);
    el.style.setProperty('--rv-d', `${Math.min(n, 4) * 90}ms`);
    el.classList.add('rv');
  });
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      io.unobserve(e.target);
      e.target.classList.add('is-in');
      // hand the element back to its own hover effects once it has arrived
      setTimeout(() => { e.target.classList.remove('rv', 'is-in'); e.target.style.removeProperty('--rv-d'); }, 1100 + parseInt(e.target.style.getPropertyValue('--rv-d') || 0, 10));
    }
  }, { rootMargin: '0px 0px -8% 0px' });
  items.forEach((el) => io.observe(el));
}

// ---------- slideshows: any [data-slides="ms"] box cycles its [data-slide] children ----------
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-slides]').forEach((box) => {
    const slides = [...box.querySelectorAll('[data-slide]')];
    const dots = [...box.querySelectorAll('[data-dot]')];
    const ms = parseInt(box.dataset.slides, 10) || 3000;
    if (slides.length < 2) return;
    box.style.setProperty('--kc-ms', ms + 'ms');
    // 12-27: the bar and the picture share one clock. Pausing (hover, focus, scrolled away) freezes both,
    // and resuming finishes the time that was left, so a full bar always means the next picture is coming.
    let i = 0, timer = 0, seen = false, held = false, due = 0, left = ms;
    const show = (n) => {
      i = n % slides.length;
      slides.forEach((el, k) => el.classList.toggle('is-on', k === i));
      dots.forEach((d, k) => { d.classList.remove('is-on'); d.classList.toggle('is-done', k < i); });
      if (dots[i]) { void dots[i].offsetWidth; dots[i].classList.add('is-on'); }   // restart the fill animation
      box.style.setProperty('--i', i);
      dots.forEach((d) => d.style.removeProperty('--kc-delay'));
      left = ms;
    };
    const tick = () => { show(i + 1); due = performance.now() + ms; timer = setTimeout(tick, ms); };
    const run = () => {
      if (timer) { clearTimeout(timer); timer = 0; left = Math.max(0, due - performance.now()); }
      const go = !still && seen && !held;
      box.classList.toggle('is-held', !go);
      if (go) {
        due = performance.now() + left; timer = setTimeout(tick, left);
        // restart the bar at exactly the time already shown, so it fills the moment the picture changes
        const d = dots[i];
        if (d && left < ms) { d.style.setProperty('--kc-delay', `${left - ms}ms`); d.classList.remove('is-on'); void d.offsetWidth; d.classList.add('is-on'); }
      }
    };
    show(0);
    if (still) return;   // reduced motion: first slide only, nothing moves by itself
    new IntersectionObserver(([e]) => { const was = seen; seen = e.isIntersecting; if (seen && !was) show(i); run(); }, { threshold: .3 }).observe(box);
    // pause while pointed at or focused, so nobody has to chase a moving slide
    const hold = (on) => () => { held = on; run(); };
    box.addEventListener('mouseenter', hold(true)); box.addEventListener('mouseleave', hold(false));
    box.addEventListener('focusin', hold(true)); box.addEventListener('focusout', (e) => { if (!box.contains(e.relatedTarget)) hold(false)(); });
  });
})();

// ---------- graphic design tiles: while a tile is hovered or focused (or tapped), step through all its pictures ----------
// 12-27: replaces the old CSS swap, which faded the second picture in over the first without hiding the first
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.gd').forEach((card) => {
    const art = card.querySelector('.gd__art');
    if (!art) return;
    const imgs = [...art.querySelectorAll(':scope > img')], caps = [...art.querySelectorAll('.gd__cap i')];
    if (imgs.length < 2) return;
    art.classList.add('is-js');
    let i = 0, t = 0;
    const show = (n) => { i = n % imgs.length; imgs.forEach((im, k) => im.classList.toggle('is-on', k === i)); caps.forEach((c, k) => c.classList.toggle('is-on', k === i)); };
    const start = () => { if (still || t) return; t = setInterval(() => show(i + 1), 1800); };
    const stop = () => { clearInterval(t); t = 0; show(0); };
    show(0);
    card.addEventListener('mouseenter', start); card.addEventListener('mouseleave', stop);
    card.addEventListener('focusin', start); card.addEventListener('focusout', (e) => { if (!card.contains(e.relatedTarget)) stop(); });
  });
})();

// ---------- star glitter: hovering a [data-glitter] card sends a wave of white stars across it,
// left to right and top to bottom, in about a second ----------
(() => {
  const cards = document.querySelectorAll('[data-glitter]');
  if (!cards.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  // fixed pseudo-random numbers, so the stars land in the same places every time
  const rand = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  cards.forEach((card) => {
    const layer = document.createElement('span');
    layer.className = 'glitter';
    layer.setAttribute('aria-hidden', 'true');
    card.appendChild(layer);
    let built = '', timer = 0;
    const build = () => {
      const w = card.offsetWidth, h = card.offsetHeight, key = w + 'x' + h;
      if (key === built) return;
      built = key;
      const cell = 34, cols = Math.ceil(w / cell), rows = Math.ceil(h / cell);
      let html = '', n = 0;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++, n++) {
        if (rand(n) < .28) continue;                        // leave gaps so it sparkles instead of tiling
        const x = (c + rand(n + .3)) * cell, y = (r + rand(n + .6)) * cell;
        const big = rand(n + .9) > .93;
        const s = big ? 15 + rand(n + 1.2) * 9 : 5 + rand(n + 1.2) * 8;
        // the wave: mostly left to right, then top to bottom, ending by ~2.2s with the 960ms glint (half speed, 12-22)
        const d = ((x / w) * .62 + (y / h) * .38) * 1200 + rand(n + 1.5) * 120;
        html += `<i style="left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;--s:${s.toFixed(1)}px;--d:${d.toFixed(0)}ms"></i>`;
      }
      layer.innerHTML = html;
    };
    const play = () => {
      if (timer) return;                                    // let a running wave finish
      build();
      card.classList.remove('is-glittering');
      void card.offsetWidth;                                // restart the animation
      card.classList.add('is-glittering');
      timer = setTimeout(() => { card.classList.remove('is-glittering'); timer = 0; }, 2400);
    };
    card.addEventListener('pointerenter', play);
    card.addEventListener('focusin', play);
  });
})();

// ---------- photo carousels on the dining guide page: swipe, arrow buttons, dots ----------
(() => {
  document.querySelectorAll('[data-car]').forEach((car) => {
    const track = car.querySelector('.car__track');
    const slides = track.children;
    if (slides.length < 2) return;
    const dots = car.querySelector('.car__dots');
    const prev = car.querySelector('.car__btn--prev'), next = car.querySelector('.car__btn--next');
    dots.innerHTML = '<i></i>'.repeat(slides.length);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const at = () => Math.round(track.scrollLeft / track.clientWidth);
    const paint = () => {
      const i = at();
      [...dots.children].forEach((d, k) => d.classList.toggle('is-on', k === i));
      prev.disabled = i <= 0; next.disabled = i >= slides.length - 1;
    };
    const go = (i) => track.scrollTo({ left: i * track.clientWidth, behavior: still ? 'auto' : 'smooth' });
    prev.addEventListener('click', () => go(at() - 1));
    next.addEventListener('click', () => go(at() + 1));
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(at() + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(at() - 1); }
    });
    let raf = 0;
    track.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; paint(); }); }, { passive: true });
    paint();
  });
})();

// ---------- dining guide filter chips: show one section of the guide at a time ----------
(() => {
  const chips = document.querySelectorAll('[data-filter]');
  if (!chips.length) return;
  const spots = document.querySelectorAll('.hdg-grid .spot:not(.spot--featured)');
  chips.forEach((chip) => chip.addEventListener('click', () => {
    const f = chip.dataset.filter;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    spots.forEach((s) => { s.hidden = f !== 'all' && s.dataset.sec !== f; });
  }));
})();

// ---------- sideline arrow: rides the middle of the screen as you scroll, and lights up the way it is level with ----------
(() => {
  document.querySelectorAll('[data-rail]').forEach((box) => {
    const rail = box.querySelector('.ways__rail');
    const items = [...box.querySelectorAll('.way')];
    if (!rail || !box.querySelector('.ways__arrow') || !items.length) return;
    let raf = 0, last = -1;
    const update = () => {
      raf = 0;
      const top = rail.getBoundingClientRect().top;
      const c = items.map((el) => { const r = el.getBoundingClientRect(); return r.top + r.height / 2 - top; });
      const y = Math.min(c[c.length - 1], Math.max(c[0], innerHeight * .52 - top));
      box.style.setProperty('--y', y.toFixed(1) + 'px');
      box.style.setProperty('--fill', y.toFixed(1) + 'px');
      let best = 0;
      c.forEach((v, i) => { if (Math.abs(v - y) < Math.abs(c[best] - y)) best = i; });
      if (best !== last) { last = best; items.forEach((el, i) => el.classList.toggle('is-active', i === best)); }
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(update); };
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    addEventListener('load', ask);
    update();
  });
})();

// ---------- Hospitality: "What would you like to fill?" the list on the left switches the picture and chart ----------
(() => {
  document.querySelectorAll('[data-fill]').forEach((box) => {
    const tabs = [...box.querySelectorAll('[role="tab"]')], panes = [...box.querySelectorAll('[role="tabpanel"]')];
    const go = (k, focus) => {
      tabs.forEach((t, i) => { t.setAttribute('aria-selected', i === k); t.tabIndex = i === k ? 0 : -1; });
      panes.forEach((p, i) => p.classList.toggle('is-on', i === k));
      if (focus) tabs[k].focus();
    };
    tabs.forEach((t, k) => {
      t.addEventListener('click', () => go(k));
      t.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') go(k); });
      t.addEventListener('keydown', (e) => {
        const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (d) { e.preventDefault(); go((k + d + tabs.length) % tabs.length, true); }
      });
    });
  });
})();

// ---------- Osmium: black and white stars fall from top left to bottom right and fade away ----------
(() => {
  document.querySelectorAll('[data-starfall]').forEach((card) => {
    const layer = document.createElement('span');
    layer.className = 'starfall';
    layer.setAttribute('aria-hidden', 'true');
    const rand = (n) => { const x = Math.sin(n * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };
    let html = '';
    for (let n = 0; n < 42; n++) {
      // start along the top and left edges, then drift down and to the right
      const fromTop = rand(n) > .45;
      const x = fromTop ? rand(n + .1) * 90 - 10 : -6 + rand(n + .2) * 10;
      const y = fromTop ? -6 + rand(n + .3) * 12 : rand(n + .4) * 70;
      const dist = 160 + rand(n + .5) * 260;
      const dx = dist, dy = dist * (.75 + rand(n + .6) * .35);
      const s = 8 + rand(n + .7) * 13, t = 3.2 + rand(n + .8) * 3.4, d = -rand(n + .9) * 7;
      html += `<i class="${n % 2 ? 'b' : 'w'}" style="--x:${x.toFixed(1)}%;--y:${y.toFixed(1)}%;--s:${s.toFixed(1)}px;--t:${t.toFixed(2)}s;--d:${d.toFixed(2)}s;--dx:${dx.toFixed(0)}px;--dy:${dy.toFixed(0)}px;--dx15:${(dx * .15).toFixed(0)}px;--dy15:${(dy * .15).toFixed(0)}px"></i>`;
    }
    layer.innerHTML = html;
    card.prepend(layer);
  });
})();

// ---------- header dropdowns (2026-12-20): hover or focus opens them on desktop; a tap toggles ----------
(() => {
  const dds = [...document.querySelectorAll('.dd')];
  if (!dds.length) return;
  const close = (dd) => { dd.classList.remove('is-open'); dd.querySelector('.dd__btn').setAttribute('aria-expanded', 'false'); };
  dds.forEach((dd) => {
    const btn = dd.querySelector('.dd__btn');
    btn.addEventListener('click', () => {
      const open = !dd.classList.contains('is-open');
      dds.forEach(close);
      dd.classList.toggle('is-open', open);
      dd.classList.toggle('is-closed', !open);   // lets a second tap close it even while hovered
      btn.setAttribute('aria-expanded', String(open));
    });
    dd.addEventListener('mouseleave', () => { dd.classList.remove('is-closed'); close(dd); });
    dd.addEventListener('focusout', (e) => { if (!dd.contains(e.relatedTarget)) { dd.classList.remove('is-closed'); close(dd); } });
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.dd')) dds.forEach(close); });
  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const open = dds.find((d) => d.contains(document.activeElement));
    dds.forEach(close);
    if (open) { open.classList.add('is-closed'); open.querySelector('.dd__btn').focus(); }
  });
})();

// the star map is wider than a phone screen: open it on downtown, where the stars are, not on the left edge
(() => { const m = document.querySelector('.cmap'); if (m) m.scrollLeft = m.scrollWidth * .43 - m.clientWidth / 2; })();

// ---------- the guest journey: a dashed route drawn through the numbered pins, like a road on a map ----------
(() => {
  const box = document.querySelector('[data-route]');
  if (!box) return;
  const svg = box.querySelector('svg'), pins = [...box.querySelectorAll('.jr__pin')];
  const draw = () => {
    const o = box.getBoundingClientRect(), wide = innerWidth > 900;
    const p = pins.map((el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2 - o.left, r.top + r.height / 2 - o.top]; });
    let d = `M${p[0]}`;
    for (let k = 1; k < p.length; k++) {
      const [x0, y0] = p[k - 1], [x1, y1] = p[k], h = y1 - y0, s = wide ? (x1 - x0) * 2.4 : (k % 2 ? 34 : -34);
      d += `C${x0 + s} ${y0 + h * .3} ${x1 - s} ${y0 + h * .7} ${x1} ${y1}`;
    }
    svg.innerHTML = `<defs><linearGradient id="rt" gradientUnits="userSpaceOnUse" x1="0" y1="${p[0][1]}" x2="0" y2="${p[p.length - 1][1]}"><stop offset="0" stop-color="#2f6a86"/><stop offset="1" stop-color="#e0782a"/></linearGradient><mask id="rm" maskUnits="userSpaceOnUse" x="0" y="0" width="${o.width}" height="${o.height}"><path class="rt-go" pathLength="1" d="${d}" fill="none" stroke="#fff" stroke-width="24"/></mask></defs><path d="${d}" fill="none" stroke="url(#rt)" stroke-width="7" stroke-linecap="round" stroke-dasharray="15 15" mask="url(#rm)"/>`;
  };
  draw();
  addEventListener('load', draw);
  new ResizeObserver(draw).observe(box);
  new IntersectionObserver(([e], io) => { if (e.isIntersecting) { box.classList.add('is-drawn'); io.disconnect(); } }, { threshold: .12 }).observe(box);
})();

/* 12-23: industries toggle: color the icons, or color the cards */
(() => {
  const list = document.querySelector('[data-inds]'), btn = document.querySelector('[data-inds-toggle]');
  if (!list || !btn) return;
  const set = (on) => { list.classList.toggle('inds--fill', on); btn.setAttribute('aria-pressed', on); btn.textContent = on ? 'Color the icons instead' : 'Color the cards instead'; try { localStorage.setItem('xenia-inds', on ? 'fill' : 'icons'); } catch (e) {} };
  let saved = null; try { saved = localStorage.getItem('xenia-inds'); } catch (e) {}
  if (saved === 'fill') set(true);
  btn.addEventListener('click', () => set(!list.classList.contains('inds--fill')));
})();
