// Xenia ads page: scrolling takes the sample fitness ad apart, one step at a time.
// Each [data-k] element has keyframes over t = 0..5 (one unit per step); scroll position picks t.
// anime.js (assets/vendor/anime.min.js) animates the headline letters and each step's text.
(() => {
  const sec = document.getElementById('teardown');
  if (!sec) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const A = window.anime;

  // headline: letters rise in, staggered
  const title = document.querySelector('.split-title');
  if (title && A && !reduce) {
    const text = title.textContent;
    title.setAttribute('aria-label', text);
    title.innerHTML = text.split(' ').map((w) =>
      `<span class="w" aria-hidden="true">${[...w].map((c) => `<span class="ch">${c}</span>`).join('')}</span>`).join(' ')
      .replace(/(<span class="w"[^]*?<\/span><\/span> <span class="w"[^]*?<\/span><\/span> <span class="w"[^]*?<\/span><\/span>) /, '$1<span class="td-dash" aria-hidden="true">&nbsp;–</span><br class="td-br"> ');
    A({ targets: title.querySelectorAll('.ch'), translateY: ['0.7em', 0], opacity: [0, 1], duration: 900, delay: A.stagger(28, { start: 120 }), easing: 'easeOutExpo' });
  }
  if (reduce) return;   // reduced motion: the steps stay a plain list beside the finished ad

  document.documentElement.classList.add('td-on');
  const sticky = sec.querySelector('.teardown__sticky');
  const stage = sec.querySelector('.td-stage');
  const steps = [...sec.querySelectorAll('.td-step')];
  const tags = [...sec.querySelectorAll('.td-tags span')];
  const bar = sec.querySelector('.td-progress');
  const el = (k) => stage.querySelector(`[data-k="${k}"]`);

  // ---------- keyframes: cx, cy = centre as a share of the stage; s scale; o opacity; sy vertical squash; rz degrees; f bar fill; z depth (share of stage width) ----------
  const slots = [[.27, .24], [.73, .24], [.27, .64], [.73, .64]];
  const K = {
    ad: [[0, { cx: .5, cy: .42, s: 1, o: 1, sy: 1, rz: 0 }], [.45, { cx: .27, cy: .24, s: .46 }], [1, {}],
      [1.45, { cx: .29, cy: .19, s: .5 }], [2, {}],
      [2.35, { cx: .5, cy: .5, s: .78, o: 0 }], [3.05, {}],
      [3.45, { cx: .5, cy: .13, s: .44, o: 1 }], [4, {}],
      [4.45, { cx: .5, cy: .14, s: .46 }], [5, {}]],
    cpb: [[0, { cx: .73, cy: .24, o: 0 }], [1.15, {}], [1.5, { cy: .19, o: 1 }], [2.05, {}], [2.3, { cy: .17, o: 0 }], [5, {}]],
    x: [[0, { cx: .5, cy: .5, o: 0, s: .92 }], [2.1, {}], [2.45, { o: 1, s: 1 }], [2.95, {}], [3.2, { o: 0, s: .96 }], [5, {}]],
    plat: [[0, { cx: .5, cy: .7, o: 0, f: 0, s: 1.12 }], [1.1, {}], [1.45, { cy: .64, o: 1 }], [1.8, { f: 1 }], [2.05, {}], [2.3, { cy: .62, o: 0 }], [5, {}]],
    print: [[0, { cx: .56, cy: .82, o: 0, rz: 10 }], [3.1, {}], [3.5, { cy: .55, o: 1, rz: -3 }], [4, {}], [4.3, { cy: .6, o: 0 }], [5, {}]],
    live: [[0, { cx: .5, cy: .015, o: 0, s: .9 }], [4.15, {}], [4.45, { o: 1, s: 1 }], [5, {}]],
    report: [[0, { cx: .5, cy: .7, o: 0, f: 0 }], [4.1, {}], [4.45, { cy: .62, o: 1 }], [4.85, { f: 1 }], [5, {}]],
  };
  [1, 2, 3].forEach((k) => {
    const d = (k - 1) * .05, [x, y] = slots[k];
    K['t' + k] = [[0, { cx: .5, cy: .42, s: .7, o: 0 }], [.08 + d, {}], [.45 + d, { cx: x, cy: y, s: 1, o: 1 }], [1.05, {}], [1.35, { s: .9, o: 0 }], [5, {}]];
  });
  slots.forEach(([x, y], k) => {
    K['c' + k] = [[0, { cx: x, cy: y + .175, o: 0, f: 0 }], [.3 + k * .04, {}], [.55 + k * .04, { o: 1 }], [.85, { f: 1 }], [1.05, {}], [1.3, { o: 0 }], [5, {}]];
  });

  // fill each keyframe with the values carried from the one before
  const tracks = Object.entries(K).map(([k, frames]) => {
    let last = {};
    const full = frames.map(([t, v]) => { last = { ...last, ...v }; return [t, last]; });
    return { node: el(k), frames: full, layer: /^l\d$/.test(k) };
  }).filter((tr) => tr.node);

  const ease = (x) => (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  function valuesAt(frames, t) {
    if (t <= frames[0][0]) return frames[0][1];
    for (let i = 1; i < frames.length; i++) {
      const [t1, b] = frames[i];
      if (t <= t1) {
        const [t0, a] = frames[i - 1];
        const k = ease(t1 === t0 ? 1 : (t - t0) / (t1 - t0));
        const out = {};
        for (const p in b) out[p] = a[p] + (b[p] - a[p]) * k;
        return out;
      }
    }
    return frames[frames.length - 1][1];
  }
  const between = (t, a, b) => t >= a && t < b;

  let active = -1;
  function setStep(i) {
    if (i === active) return;
    active = i;
    steps.forEach((s, n) => s.classList.toggle('is-active', n === i));
    if (A) A({ targets: steps[i].querySelectorAll('h2, p'), translateY: [14, 0], opacity: [0, 1], duration: 650, delay: A.stagger(70), easing: 'easeOutCubic' });
  }

  // layout is measured once (and on resize), never inside the animation frame, so frames stay cheap
  let M = null;
  function measure() {
    const navH = parseFloat(getComputedStyle(sticky).top) || 0;
    M = {
      navH, top: sec.getBoundingClientRect().top + scrollY,
      total: Math.max(1, sec.offsetHeight - sticky.offsetHeight),
      W: stage.clientWidth, H: stage.clientHeight,
      box: new Map(tracks.map((tr) => [tr.node, [tr.node.offsetLeft + tr.node.offsetWidth / 2, tr.node.offsetTop + tr.node.offsetHeight / 2]])),
    };
  }
  const targetT = () => Math.min(1, Math.max(0, (scrollY + M.navH - M.top) / M.total)) * 5;

  function draw(t) {
    const { W, H } = M;
    // read first (layer positions from the last frame), then write: no forced layout mid-frame
    const tagO = 0;   // labels now live on the exploded view (td-x)
    let rects = null, st = null;
    if (tagO) { st = stage.getBoundingClientRect(); rects = tags.map((_, i) => el('l' + i).getBoundingClientRect()); }

    const adV = valuesAt(tracks.find((tr) => tr.node === el('ad')).frames, t);
    const rad = (-adV.rz * Math.PI) / 180;
    for (const tr of tracks) {
      const v = valuesAt(tr.frames, t), n = tr.node;
      if (tr.layer) {
        // pull the layer straight up the screen, undoing the ad's tilt and squash
        const d = v.z * W;
        n.style.transform = d ? `translate(${((d / adV.sy) * Math.sin(rad)).toFixed(2)}px, ${((-d / adV.sy) * Math.cos(rad)).toFixed(2)}px)` : '';
        continue;
      }
      const [x0, y0] = M.box.get(n);
      const dx = v.cx * W - x0, dy = v.cy * H - y0;
      n.style.transform = `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px) scale(${(v.s ?? 1).toFixed(4)}) scale(1, ${(v.sy ?? 1).toFixed(4)}) rotate(${(v.rz || 0).toFixed(2)}deg)`;
      n.style.opacity = v.o ?? 1;
      if ('f' in v) n.style.setProperty('--f', v.f.toFixed(3));
    }
    el('ad').classList.toggle('is-win', between(t, .85, 1.35));
    el('c0').classList.toggle('is-win', between(t, .85, 1.35));
    el('plat').classList.toggle('is-win', between(t, 1.8, 2.3));
    el('x').classList.toggle('is-open', between(t, 2.3, 3.05));
    el('print').classList.toggle('is-fanned', between(t, 3.35, 4.3));
    el('report').classList.toggle('is-on', t > 4.4);

    tags.forEach((tag, i) => {
      tag.style.opacity = tagO;
      if (!tagO) return;
      const r = rects[i];
      tag.style.transform = `translate(${(r.right - st.left + 4).toFixed(1)}px, ${(r.top - st.top + r.height * .5).toFixed(1)}px) translateY(-50%)`;
    });

    setStep(Math.min(4, Math.floor(t)));
    bar.style.setProperty('--p', (t / 5).toFixed(4));
  }

  // smooth scrolling for the animation: however fast or jerky the wheel, trackpad or finger,
  // the drawing glides toward the scroll position at a steady pace instead of jumping
  let cur = 0, last = 0, running = false, lastTick = 0, loop = 0;
  function tick(now, id) {
    if (id !== loop) return;                                        // a newer loop took over
    lastTick = performance.now();
    const raw = (now - last) / 1000, gap = raw > 0 ? raw : .016, dt = Math.min(.05, gap);
    last = now;
    const goal = targetT(), diff = goal - cur;
    // frames this far apart can't look smooth anyway (power saving, a busy device): just show where the scroll is
    if (Math.abs(diff) < .0005 || gap > .1) { cur = goal; draw(cur); running = false; return; }
    const maxRate = Math.max(1.6, Math.abs(diff) * 2.2);           // steps per second; big jumps catch up quicker
    let step = diff * (1 - Math.exp(-dt / .14));                    // ease toward the goal
    step = Math.max(-maxRate * dt, Math.min(maxRate * dt, step));   // but never faster than the steady pace
    cur += step;
    draw(cur);
    requestAnimationFrame((n) => tick(n, id));
  }
  const wake = () => { if (!running) { running = true; const id = ++loop; last = performance.now(); requestAnimationFrame((n) => tick(n, id)); } };
  // if the browser pauses animation frames (power saving, a hidden window), still keep the drawing in step with the scroll
  const safety = () => setTimeout(() => { if (running && performance.now() - lastTick > 120) { loop++; cur = targetT(); draw(cur); running = false; } }, 300);
  addEventListener('scroll', () => { wake(); safety(); }, { passive: true });
  addEventListener('resize', () => { measure(); draw(cur); wake(); });
  // re-measure whenever the page above changes height (fonts, images, the headline animation)
  new ResizeObserver(() => { measure(); wake(); safety(); }).observe(document.body);
  addEventListener('load', () => { measure(); wake(); safety(); });
  // backup for browsers that hold back scroll events (iOS momentum scrolling, power saving): a cheap check 4 times a second
  setInterval(() => { if (!running && Math.abs(targetT() - cur) > .001) { wake(); safety(); } }, 250);
  measure();
  cur = targetT();
  draw(cur);
})();
