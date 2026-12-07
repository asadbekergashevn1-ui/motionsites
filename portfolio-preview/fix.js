
// Section 03 — "Qanday qilib — buni toʻgʻirlash mumkin?"
// Pinned; vertical scroll slides one horizontal track (heading → five step cards → call to action).
// A white cable runs under the heading, behind every card and into the button. A red light travels
// inside it; whatever it reaches lights up in the brand red.
const STEPS = [
  { k: 'Tahlil', t: 'Avval tashxis', d: 'Bir-ikki kun biznesingiz ichida boʻlaman: buyurtma qayerdan keladi, pul va vaqt qayerda yoʻqoladi — hammasini xaritaga tushiraman.', o: 'Jarayonlar xaritasi',
    i: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/>' },
  { k: 'Reja', t: 'Tizim chizmasi', d: 'Qaysi ish qoʻlda qoladi, qaysi biri avtomatlashadi, kim nimaga javob beradi — aniq reja va muddat bilan kelishamiz.', o: 'Reja va muddat',
    i: '<rect x="3.5" y="3.5" width="17" height="17" rx="2"/><path d="M3.5 9.5h17M9.5 9.5v11"/>' },
  { k: 'Qurish', t: 'Hammasi bir tizimda', d: 'CRM, Telegram-bot, sayt va hisobotlarni sizga moslab quraman. Savdo, ombor va toʻlov bir joyda — maʼlumot bir marta kiritiladi.', o: 'Yagona tizim',
    i: '<path d="M12 3 20 7.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/>' },
  { k: 'Ishga tushirish', t: 'Jamoa bilan birga', d: 'Xodimlarni oʻrgataman va ishni bir kun ham toʻxtatmasdan eski usuldan yangisiga oʻtamiz.', o: 'Oʻrgatilgan jamoa',
    i: '<circle cx="9" cy="8" r="3"/><path d="M3.5 19c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5"/><circle cx="17" cy="9" r="2.3"/><path d="M15.5 14.6c2.5-.3 4.4 1 5 3.9"/>' },
  { k: 'Nazorat', t: 'Tizim oʻzi kuzatadi', d: 'Har kuni hisobot va ogohlantirishlar keladi. Men esa yoningizda qolaman — qoʻllab-quvvatlash va rivojlantirish.', o: 'Barqaror biznes',
    i: '<path d="M3 13h4l2.5-6 4 11 2.5-5H21"/>' },
];
const TITLE = [['Qanday'], ['qilib'], ['—'], ['buni'], ['toʻgʻirlash', 1], ['mumkin?']];
const N = STEPS.length;

const qs = new URLSearchParams(location.search);
const FIXED_P = qs.has('p') ? +qs.get('p') : null;
const INTRO_FIXED = qs.has('intro') ? +qs.get('intro') : null;
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ROOT = document.getElementById('fix');
const $ = (s) => ROOT.querySelector(s);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const outCubic = (t) => 1 - Math.pow(1 - t, 3);
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const NS = 'http://www.w3.org/2000/svg';

// ---- heading: masked words rising, like the hero
const titleEl = $('#fxTitle');
const titleInner = TITLE.map(([w, em]) => {
  const s = document.createElement('span'); s.className = 'fx-w';
  s.innerHTML = `<span>${em ? `<em>${w}</em>` : w}</span>`;
  titleEl.append(s, ' ');
  return s.firstChild;
});
const ins = [...ROOT.querySelectorAll('[data-in]')];

// ---- cards
const track = $('#fxTrack'), svg = $('#fxCable'), copy = $('#fxCopy'), cta = $('#fxCta');
const cards = STEPS.map((s, i) => {
  const el = document.createElement('article');
  el.className = 'fx-card';
  el.innerHTML = `<div class="fx-glow"></div><div class="fx-num">${String(i + 1).padStart(2, '0')}</div>
    <div class="fx-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${s.i}</svg></div>
    <div class="fx-kick"><b>${String(i + 1).padStart(2, '0')}</b> · ${s.k}</div>
    <h3>${s.t}</h3><p>${s.d}</p>
    <div class="fx-out"><span>Natija</span><b>${s.o}</b></div><span class="fx-ring"></span>`;
  track.insertBefore(el, cta);
  return { el, glow: el.querySelector('.fx-glow'), ring: el.querySelector('.fx-ring'), x: 0, y: 0 };
});

// ---- cable: white sheath + faint red core; the lit core and the travelling light sit inside it
const defs = document.createElementNS(NS, 'defs');
defs.innerHTML = `<filter id="fxBloom" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
  <filter id="fxSoft" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="2"/></filter>`;
svg.append(defs);
const mk = (attrs) => { const p = document.createElementNS(NS, 'path'); for (const k in attrs) p.setAttribute(k, attrs[k]); p.setAttribute('fill', 'none'); p.setAttribute('stroke-linecap', 'round'); svg.append(p); return p; };
const sheath = mk({ stroke: 'rgba(170,232,236,.15)', 'stroke-width': 9 });
const shine = mk({ stroke: 'rgba(240,250,250,.45)', 'stroke-width': 1.2 });
const core = mk({ stroke: 'rgba(255,54,83,.2)', 'stroke-width': 2.4 });
const litGlow = mk({ stroke: 'rgba(255,54,83,.5)', 'stroke-width': 8, filter: 'url(#fxSoft)' });
const lit = mk({ stroke: '#ff3653', 'stroke-width': 2.6 });
const comet = mk({ stroke: '#ff3653', 'stroke-width': 12, filter: 'url(#fxBloom)' });
const cometCore = mk({ stroke: '#ffb3bd', 'stroke-width': 3 });
const ringFlash = 1;
const head = document.createElementNS(NS, 'g');
head.innerHTML = '<circle r="20" fill="rgba(255,54,83,.6)" filter="url(#fxBloom)"/><circle r="4.4" fill="#fff"/>';
svg.append(head);
const allPaths = [sheath, shine, core, litGlow, lit, comet, cometCore];

let W = 1, H = 1, mobile = false, cardW = 360, cardH = 360, OFF = 0, total = 1, len = 1, travel = 1;
let table = []; // [length, x] samples along the cable, x grows along it
let ctaX = 0, gutter = 40, scrollMul = 1.6, step = 400;
function catmull(pts) {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    d += ` C${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`;
  }
  return d;
}
function layout() {
  W = innerWidth; H = innerHeight; mobile = W <= 760;
  gutter = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--gutter')) || Math.min(84, Math.max(20, W * 0.044));
  gutter = clamp(W * 0.044, 20, 84);
  cardW = mobile ? Math.min(W - 64, 330) : clamp(W * 0.25, 320, 420);
  cardH = mobile ? Math.min(H * 0.5, 400) : clamp(H * 0.43, 330, 410);
  const gap = mobile ? 40 : clamp(W * 0.055, 60, 110);
  step = cardW + gap;
  const copyW = mobile ? W - 48 : Math.min(W * 0.38, 600);
  copy.style.left = gutter + 'px';
  const x0 = mobile ? W + 20 : gutter + copyW + clamp(W * 0.06, 50, 120);
  const cy = H * 0.52;
  cards.forEach((c, i) => {
    c.x = x0 + i * (cardW + gap);
    c.y = cy - cardH / 2 + (i % 2 ? -H * 0.085 : H * 0.06);
    Object.assign(c.el.style, { left: c.x + 'px', top: c.y + 'px', width: cardW + 'px', height: cardH + 'px' });
  });
  const lastR = cards[N - 1].x + cardW;
  ctaX = lastR + (mobile ? 60 : clamp(W * 0.12, 120, 220));
  Object.assign(cta.style, { left: ctaX + 'px', top: H * 0.5 + 'px' });
  const ctaW = cta.offsetWidth || 280;
  total = ctaX + ctaW + (mobile ? 40 : W * 0.3);
  track.style.width = total + 'px';
  travel = Math.max(1, total - W);
  ROOT.style.height = (travel * scrollMul + H) + 'px';

  // the cable: from off-screen left, under the heading, through every card (behind the glass), into the button
  OFF = W;
  const pts = [[-W * 0.5, H * 0.74], [gutter - 20, H * (mobile ? 0.7 : 0.66)], [gutter + copyW * 0.75, H * (mobile ? 0.74 : 0.7)]];
  // one point per card, slightly above its middle: the cards sit high/low, so the cable waves on its own
  cards.forEach((c) => pts.push([c.x + cardW * 0.5, c.y + cardH * 0.4]));
  pts.push([ctaX - 6, H * 0.5]);
  const d = catmull(pts.map(([x, y]) => [x + OFF, y]));
  Object.assign(svg.style, { left: -OFF + 'px', width: total + OFF + 'px', height: H + 'px' });
  svg.setAttribute('viewBox', `0 0 ${total + OFF} ${H}`);
  allPaths.forEach((p) => p.setAttribute('d', d));
  len = sheath.getTotalLength();
  table = [];
  let mx = -1e9;
  for (let i = 0; i <= 600; i++) { const l = (len * i) / 600, x = sheath.getPointAtLength(l).x - OFF; mx = Math.max(mx, x); table.push([l, mx]); }
  // the spark sits where the cable enters each card
  cards.forEach((c) => { const q = sheath.getPointAtLength(lenAtX(c.x)); Object.assign(c.ring.style, { left: '0px', top: (q.y - c.y) + 'px' }); });
}
// cable length at which it first reaches track x
function lenAtX(x) {
  if (x <= table[0][1]) return 0;
  for (let i = 1; i < table.length; i++) if (table[i][1] >= x) {
    const [l0, x0] = table[i - 1], [l1, x1] = table[i];
    return lerp(l0, l1, (x - x0) / Math.max(1e-6, x1 - x0));
  }
  return len;
}

// ---- scroll
const sect = ROOT;
function targetP() {
  if (FIXED_P !== null) return FIXED_P;
  const r = sect.getBoundingClientRect();
  return clamp(-r.top / (r.height - H));
}
let P = targetP(), last = performance.now(), introT = 0, active = -1, ctaHit = -1e9;
const hitAt = new Array(N).fill(-1e9);
// scroll → rail: the heading holds still for a moment after the section pins, the rail then
// starts gently (no jump), runs evenly, and settles softly on the button before the page moves on
const HOLD = 0.12, REST = 0.06, EASE = 0.14;
function railQ(p) {
  const q = clamp((p - HOLD) / (1 - HOLD - REST));
  const f = (x) => (x < EASE ? (x * x) / (2 * EASE) : x > 1 - EASE ? 1 - EASE - ((1 - x) * (1 - x)) / (2 * EASE) : x - EASE / 2);
  return f(q) / (1 - EASE);
}
// the entrance plays forward once the section has arrived and plays BACKWARD when you scroll back up out of it
const INTRO_LEN = 2.6;
function introClock(dt) {
  if (INTRO_FIXED !== null) return INTRO_FIXED;
  if (FIXED_P !== null || REDUCED) return 99;
  const top = sect.getBoundingClientRect().top;
  introT = clamp(introT + dt * (top < H * 0.15 ? 1 : -1.3), 0, INTRO_LEN);
  return introT;
}

function frame(now) {
  requestAnimationFrame(frame);
  const r = sect.getBoundingClientRect();
  if (FIXED_P === null && (r.top > H * 1.05 || r.bottom < -10)) { if (r.top > H) introT = 0; last = now; return; }
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  const tgt = targetP();
  P = FIXED_P !== null || REDUCED ? tgt : P + (tgt - P) * (1 - Math.exp(-dt * 4.5)); // soft both ways

  // entrance: eyebrow, masked heading, lead, then the light leaves for card 01
  const ti = introClock(dt);
  titleInner.forEach((w, k) => {
    const a = outCubic(clamp((ti - 0.15 - k * 0.07) / 0.8));
    w.style.transform = a < 0.999 ? `translateY(${(1 - a) * 105}%)` : '';
  });
  ins.forEach((el, k) => {
    const a = outCubic(clamp((ti - (k === 0 ? 0 : 0.6 + k * 0.12)) / 0.7));
    el.style.opacity = a; el.style.transform = a < 0.999 ? `translateY(${(1 - a) * 16}px)` : '';
  });
  const cardsIn = outCubic(clamp((ti - 0.55) / 0.9));
  const cableIn = easeInOut(clamp((ti - 0.4) / 1.4));

  // track
  const scrollX = travel * railQ(P);
  track.style.transform = `translate3d(${(-scrollX).toFixed(1)}px,0,0)`;

  // the light: runs ahead of the scroll at ~58% of the screen; on arrival it first crawls from the heading to card 01
  const ahead = scrollX + W * (mobile ? 0.5 : 0.58);
  const firstStop = cards[0].x + cardW * 0.3;
  const introX = lerp(gutter, firstStop, easeInOut(clamp((ti - 1.0) / 1.3)));
  const lx = Math.min(Math.max(ahead, firstStop), (FIXED_P !== null && INTRO_FIXED === null) || ti >= INTRO_LEN ? 1e9 : introX);
  const L = lenAtX(Math.min(lx, ctaX));
  const pt = sheath.getPointAtLength(L);
  const atEnd = L >= len - 1;

  // cable: drawn in on arrival, lit behind the light
  sheath.style.opacity = shine.style.opacity = core.style.opacity = cableIn;
  lit.setAttribute('stroke-dasharray', `${L} ${len + 10}`);
  litGlow.setAttribute('stroke-dasharray', `${L} ${len + 10}`);
  lit.style.opacity = litGlow.style.opacity = cableIn;
  const tail = Math.min(L, 220);
  [comet, cometCore].forEach((p, j) => {
    const tl = j ? tail * 0.55 : tail;
    p.setAttribute('stroke-dasharray', `${tl} ${len + 400}`);
    p.setAttribute('stroke-dashoffset', `${-(L - tl)}`);
    p.style.opacity = atEnd ? 0 : cableIn;
  });
  head.setAttribute('transform', `translate(${pt.x} ${pt.y})`);
  head.style.opacity = atEnd ? 0 : cableIn;

  // cards: the one the light is in burns red; the ones behind keep an ember
  const lxTrack = pt.x - OFF;
  let reached = -1;
  cards.forEach((c, k) => { if (lxTrack >= c.x + cardW * 0.08) reached = k; });
  if (reached > active) for (let k = active + 1; k <= reached; k++) hitAt[k] = now;
  if (reached < active) for (let k = reached + 1; k <= active; k++) hitAt[k] = -1e9;
  active = reached;
  // depth: t is where the light is, measured in cards from this card's left edge.
  // coming (t<0): small, soft, blurred · in focus (0..~0.8): forward, sharp, red · passed: sinks back into the dark
  cards.forEach((c, k) => {
    const t = (lxTrack - c.x) / step;
    const a = smooth(-0.35, 0.04, t);           // arriving
    const b = smooth(0.78, 1.2, t);             // receding
    const focus = a * (1 - b);
    const flash = FIXED_P !== null ? focus * clamp(1 - t / 0.35) : Math.exp(-(now - hitAt[k]) / 500) * focus;
    c.el.classList.toggle('on', focus > 0.5);
    const sc = 0.93 + 0.1 * a - 0.07 * b + flash * 0.012;   // 0.93 coming · 1.03 focus · 0.96 passed (just a step back)
    const blur = 2.2 * (1 - a) + 0.5 * b;
    c.el.style.opacity = (cardsIn * (0.58 + 0.42 * a - 0.24 * b)).toFixed(3);
    c.el.style.transform = `translate3d(${(-b * 10).toFixed(1)}px, ${((1 - cardsIn) * 50 - focus * 6).toFixed(1)}px, 0) scale(${sc.toFixed(4)})`;
    c.el.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px) brightness(${(1 - 0.18 * b).toFixed(3)})` : '';
    c.el.style.zIndex = focus > 0.5 ? 3 : 2;
    c.glow.style.opacity = (focus * (0.85 + flash * 0.15) + b * 0.18).toFixed(3);
    c.ring.style.opacity = flash * 0.8;
    c.ring.style.transform = `scale(${0.4 + (1 - flash) * 2.4})`;
  });
  // the button lights when the light plugs into it
  if (atEnd && ctaHit < 0) ctaHit = now; if (!atEnd) ctaHit = -1e9;
  const cf = atEnd ? (FIXED_P !== null ? 1 : 1 - Math.exp(-(now - ctaHit) / 300)) : 0;
  cta.style.boxShadow = `0 18px 46px -14px rgba(255,54,83,${0.45 + 0.4 * cf}), 0 0 0 ${(cf * 6).toFixed(1)}px rgba(255,54,83,.18), 0 0 ${(cf * 80).toFixed(0)}px rgba(255,54,83,${(0.7 * cf).toFixed(2)})`;
  cta.style.opacity = 0.55 + 0.45 * Math.max(cf, clamp((lxTrack - ctaX + W * 0.3) / (W * 0.3)));
}

layout();
addEventListener('resize', layout);
document.fonts.ready.then(() => { layout();  requestAnimationFrame(frame); setTimeout(() => { window.done = 1; }, 400); });
