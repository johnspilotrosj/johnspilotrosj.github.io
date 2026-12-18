// Wilburn Custom Shop concept: menu, open-now status, scroll reveal, and the strummable strings.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Mobile menu
const menuBtn = $('[data-menu-btn]'), menu = $('#mobile-menu');
if (menuBtn && menu) menuBtn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});

// Concept tag
const tag = $('[data-concept]');
if (tag) $('[data-concept-close]', tag).addEventListener('click', () => tag.remove());

// Open-now status. Sandpoint is on Pacific time. Tue-Sat 11:30 to 5:30.
const OPEN = 11 * 60 + 30, CLOSE = 17 * 60 + 30, DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const isOpenDay = d => d >= 2 && d <= 6;
function shopNow() {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
  const get = t => parts.find(p => p.type === t).value;
  return { day: DAYS.indexOf(get('weekday')), mins: (+get('hour')) * 60 + (+get('minute')) };
}
function statusText() {
  const { day, mins } = shopNow();
  if (isOpenDay(day) && mins >= OPEN && mins < CLOSE) return { open: true, text: 'Open now, until 5:30 PM' };
  if (isOpenDay(day) && mins < OPEN) return { open: false, text: 'Closed now. Opens today at 11:30 AM' };
  let d = day, n = 0;
  do { d = (d + 1) % 7; n++; } while (!isOpenDay(d));
  return { open: false, text: `Closed now. Opens ${n === 1 ? 'tomorrow' : DAYS[d]} at 11:30 AM` };
}
$$('[data-status]').forEach(el => {
  const s = statusText();
  el.classList.add(s.open ? 'open' : 'closed');
  $('span', el).textContent = s.text;
});
const today = shopNow().day;
$$('.hours tr[data-day]').forEach(tr => { if (+tr.dataset.day === today) tr.classList.add('today'); });

// Scroll reveal
if ('IntersectionObserver' in window && !reduced) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('[data-reveal]').forEach(el => io.observe(el));
} else $$('[data-reveal]').forEach(el => el.classList.add('in'));

// ---------- Strings ----------
const band = $('[data-strings]');
if (band) {
  const cv = $('canvas', band), g = cv.getContext('2d');
  const hint = $('[data-strum-hint]'), strumBtn = $('[data-strum]'), soundBtn = $('[data-sound]');
  // An open E major chord, low string on top.
  const FREQ = [82.41, 123.47, 164.81, 207.65, 246.94, 329.63];
  const GAUGE = [4.2, 3.5, 2.9, 2.1, 1.7, 1.3];
  const str = FREQ.map((f, i) => ({ amp: 0, phase: 0, vis: 9 + i * 2.2, at: 0.5 }));
  let W = 0, H = 0, ys = [], raf = 0, last = 0, soundOn = true;

  function size() {
    const r = band.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const pad = H * 0.2;
    ys = str.map((_, i) => pad + i * (H - 2 * pad) / 5);
    draw();
  }
  function rr(x, y, w, h, r) { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); }
  function pickup(cx) {
    const w = W < 600 ? 46 : 62, top = ys[0] - 16, h = ys[5] - ys[0] + 32;
    rr(cx - w / 2 - 6, top - 6, w + 12, h + 12, 12); g.fillStyle = '#f5ecd9'; g.fill();
    rr(cx - w / 2, top, w, h, 8);
    const gr = g.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0);
    gr.addColorStop(0, '#2a2a2a'); gr.addColorStop(.5, '#0c0c0c'); gr.addColorStop(1, '#262626');
    g.fillStyle = gr; g.fill();
    for (const off of [-w / 4, w / 4]) ys.forEach(y => {
      g.beginPath(); g.arc(cx + off, y, 4, 0, 6.3);
      const pg = g.createRadialGradient(cx + off - 1, y - 1, 0, cx + off, y, 4);
      pg.addColorStop(0, '#fff'); pg.addColorStop(1, '#777'); g.fillStyle = pg; g.fill();
    });
  }
  function draw() {
    g.clearRect(0, 0, W, H);
    pickup(W * (W < 600 ? .7 : .62)); if (W >= 600) pickup(W * .84);
    str.forEach((s, i) => {
      const y0 = ys[i], steps = 48;
      for (const pass of [0, 1]) {
        g.beginPath();
        for (let k = 0; k <= steps; k++) {
          const x = W * k / steps, u = k / steps;
          const d = s.amp * (Math.sin(Math.PI * u) * Math.cos(s.phase) + .3 * Math.sin(2 * Math.PI * u) * Math.cos(2 * s.phase + s.at * 3));
          const y = y0 + d + (pass ? 0 : 4);
          k ? g.lineTo(x, y) : g.moveTo(x, y);
        }
        g.lineWidth = GAUGE[i];
        if (pass === 0) g.strokeStyle = 'rgba(20,5,0,.38)';
        else {
          const lg = g.createLinearGradient(0, y0 - 3, 0, y0 + 3);
          if (i < 3) { lg.addColorStop(0, '#f3dfb0'); lg.addColorStop(.5, '#b08d57'); lg.addColorStop(1, '#6f5530'); }
          else { lg.addColorStop(0, '#ffffff'); lg.addColorStop(1, '#b9b9b9'); }
          g.strokeStyle = lg;
        }
        g.stroke();
      }
    });
  }
  function tick(t) {
    const dt = Math.min(.05, (t - last) / 1000 || .016); last = t;
    let live = false;
    str.forEach(s => {
      if (s.amp > .08) { s.phase += dt * s.vis * 6.283; s.amp *= Math.exp(-dt * 2.6); live = true; } else s.amp = 0;
    });
    draw();
    raf = live ? requestAnimationFrame(tick) : 0;
  }

  // Sound: plucked strings by Karplus-Strong, made in the browser. Starts only after a click or tap.
  let ctx = null, master = null; const bufs = [];
  function unlock() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ctx = new AC(); master = ctx.createGain(); master.gain.value = .55;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3400;
    master.connect(lp); lp.connect(ctx.destination);
    FREQ.forEach((f, i) => {
      const sr = ctx.sampleRate, N = Math.round(sr / f), len = Math.floor(sr * 3.2);
      const b = ctx.createBuffer(1, len, sr), out = b.getChannelData(0), ring = new Float32Array(N);
      for (let k = 0; k < N; k++) ring[k] = Math.random() * 2 - 1;
      for (let p = 0; p < 2; p++) for (let k = 0; k < N; k++) ring[k] = .5 * (ring[k] + ring[(k + 1) % N]);
      let idx = 0;
      for (let k = 0; k < len; k++) { const nx = (idx + 1) % N, v = ring[idx]; out[k] = v; ring[idx] = .9965 * .5 * (v + ring[nx]); idx = nx; }
      bufs[i] = b;
    });
    if (hint) hint.textContent = 'Sound is on. Drag across the strings.';
  }
  function pluck(i, vel = .7, at = .5) {
    const s = str[i];
    s.amp = Math.min(reduced ? 3 : 13, s.amp + (reduced ? 3 : 5 + vel * 9)); s.at = at;
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    if (ctx && soundOn && bufs[i]) {
      const src = ctx.createBufferSource(), gn = ctx.createGain();
      src.buffer = bufs[i]; gn.gain.value = .25 + vel * .55; src.connect(gn); gn.connect(master); src.start();
    }
  }
  function strum(up) { const order = up ? [5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5]; order.forEach((i, n) => setTimeout(() => pluck(i, .8), n * 42)); }

  let py = null;
  const local = e => { const r = band.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  band.addEventListener('pointermove', e => {
    const p = local(e);
    if (py !== null) ys.forEach((y, i) => { if ((py - y) * (p.y - y) < 0) pluck(i, Math.min(1, Math.abs(p.y - py) / 22 + .3), p.x / W); });
    py = p.y;
  });
  band.addEventListener('pointerleave', () => { py = null; });
  band.addEventListener('pointerdown', e => {
    unlock(); const p = local(e); py = p.y;
    let best = 0; ys.forEach((y, i) => { if (Math.abs(y - p.y) < Math.abs(ys[best] - p.y)) best = i; });
    pluck(best, .9, p.x / W);
  });
  let up = false;
  strumBtn && strumBtn.addEventListener('click', () => { unlock(); strum(up); up = !up; });
  soundBtn && soundBtn.addEventListener('click', () => {
    soundOn = !soundOn; soundBtn.setAttribute('aria-pressed', soundOn); soundBtn.textContent = soundOn ? 'Sound on' : 'Sound off';
    if (soundOn) unlock();
  });
  addEventListener('resize', size);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(size);
  size();
  window.__strings = { pluck, strum, state: () => ({ W, H, ys, amps: str.map(s => +s.amp.toFixed(2)), audio: ctx ? ctx.state : 'locked', bufs: bufs.length }) };
}


// Studio songs: one compact player per track; starting one pauses the others.
const songs = $$('[data-song]');
const fmt = s => (isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00');
songs.forEach(li => {
  const audio = $('audio', li), btn = $('.play', li), bar = $('.bar', li), fill = $('.bar i', li), time = $('.time', li);
  const title = $('b', li).textContent;
  const sync = () => {
    const playing = !audio.paused;
    li.classList.toggle('playing', playing);
    btn.setAttribute('aria-label', `${playing ? 'Pause' : 'Play'} ${title}`);
  };
  btn.addEventListener('click', () => {
    if (audio.paused) { songs.forEach(o => { if (o !== li) $('audio', o).pause(); }); audio.play(); } else audio.pause();
  });
  audio.addEventListener('play', sync); audio.addEventListener('pause', sync);
  audio.addEventListener('ended', () => { audio.currentTime = 0; sync(); });
  audio.addEventListener('timeupdate', () => {
    fill.style.width = audio.duration ? `${(audio.currentTime / audio.duration) * 100}%` : '0';
    time.textContent = audio.duration ? `${fmt(audio.currentTime)} / ${fmt(audio.duration)}` : fmt(audio.currentTime);
  });
  bar.addEventListener('click', e => {
    if (!audio.duration) return;
    const r = bar.getBoundingClientRect(); audio.currentTime = ((e.clientX - r.left) / r.width) * audio.duration;
  });
});
