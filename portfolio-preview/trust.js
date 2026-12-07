// Section 02 — "How can I trust you?" — continues the v2 hero (spore cluster).
// At rest the whole set stands on the board. Scrolling sends the board back into a soft blur
// and throws one piece per proof out of it: it flies like a boomerang, comes to the front
// right, large, and slows into a slow-motion stop; a smooth line draws from it to its figure.
// The next scroll sends it home to its square while the next piece flies out.
// Model: Blendkit "Chess Set" by Poly Haven (Riley Queen), CC0,
// asset_base_id d864d7e4-46f2-48ab-ac1e-dbf55c72e823.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// ------------------------------------------------------------------ copy
const COPY = {
  uz: {
    eyebrow: 'Dalillar',
    title: [['Sizga'], ['qanday'], ['ishona', true], ['olaman?']],
    lead: 'Oʻnta mahsulot — barchasi ishga tushirilgan va haqiqiy maʼlumotlar bilan ishlamoqda. Biznes ular haqida bosh qotirmasligi uchun qurilgan.',
    cue: 'Pastga aylantiring — dalillar doskada',
    finaleTitle: 'Bular vaʼda emas — <em>ishlab turgan</em> tizimlar.',
    breakTitle: 'Tartiblanmagan biznes <em>qulashi</em> mumkin.',
    breakText: 'Tizimsiz jarayonlar birinchi zarbadayoq sochilib ketadi. Men biznesni shunday quramanki, u zarbani koʻtaradi va oʻz joyida turadi.',
    finaleText: 'Har bir raqam ortida bugun ham kimdir foydalanayotgan mahsulot turibdi. Oʻzingiz kirib, tekshirib koʻring.',
    cta: 'Ishlarni koʻrish →', cta2: 'Keys bilan tanishish',
    rows: [
      { piece: 'Ot', label: 'Tayyor mahsulot', note: '6 ta yoʻnalish', sell: 'Har biri ishga tushirilgan — <em>maket ham, demo ham emas.</em>' },
      { piece: 'Shoh', label: 'Qator kod', note: 'qoʻlda yozilgan, sanalgan', sell: 'Shablon yoʻq — <em>har bir qator</em> aniq vazifa uchun yozilgan.' },
      { piece: 'Rux', label: 'Ishlab turgan baza', note: 'PostgreSQL va Supabase', sell: 'Haqiqiy foydalanuvchilar maʼlumoti <em>har kuni</em> shular orqali oʻtadi.' },
      { piece: 'Farzin', label: 'Bitta saytda deploy', note: 'va davom etmoqda', sell: 'Topshirib, gʻoyib boʻlmayman — <em>tizim oʻsishda davom etadi.</em>' },
    ],
  },
  en: {
    eyebrow: 'Proof',
    title: [['How'], ['can'], ['I'], ['trust', true], ['you?']],
    lead: 'Ten products — all shipped and running on real data. Built so the business can stop worrying about them.',
    cue: 'Scroll — the proof is on the board',
    finaleTitle: 'Not promises — <em>running</em> systems.',
    breakTitle: 'A business without order <em>can collapse.</em>',
    breakText: 'Processes without a system scatter at the first hit. I build the business so it takes the hit and stays standing.',
    finaleText: 'Behind every number is a product someone is using today. Open them and check for yourself.',
    cta: 'See the work →', cta2: 'Read a case study',
    rows: [
      { piece: 'Knight', label: 'Products shipped', note: '6 categories', sell: 'Every one is live — <em>not a mock-up, not a demo.</em>' },
      { piece: 'King', label: 'Lines of code', note: 'hand-written, counted', sell: 'No templates — <em>every line</em> was written for a job.' },
      { piece: 'Rook', label: 'Production databases', note: 'PostgreSQL and Supabase', sell: 'Real users’ data runs through them <em>every day.</em>' },
      { piece: 'Queen', label: 'Deploys on one site', note: 'and still shipping', sell: 'I don’t hand over and vanish — <em>the system keeps growing.</em>' },
    ],
  },
  ru: {
    eyebrow: 'Доказательства',
    title: [['Почему'], ['мне'], ['можно'], ['доверять?', true]],
    lead: 'Десять продуктов — все запущены и работают на реальных данных. Сделаны так, чтобы бизнес о них не думал.',
    cue: 'Листайте — доказательства на доске',
    finaleTitle: 'Не обещания — <em>работающие</em> системы.',
    breakTitle: 'Бизнес без порядка <em>может рухнуть.</em>',
    breakText: 'Процессы без системы рассыпаются от первого удара. Я строю бизнес так, чтобы он выдержал удар и устоял.',
    finaleText: 'За каждой цифрой — продукт, которым пользуются сегодня. Откройте и проверьте сами.',
    cta: 'Смотреть работы →', cta2: 'Читать кейс',
    rows: [
      { piece: 'Конь', label: 'Готовых продуктов', note: '6 направлений', sell: 'Каждый запущен — <em>не макет и не демо.</em>' },
      { piece: 'Король', label: 'Строк кода', note: 'написаны вручную, посчитаны', sell: 'Никаких шаблонов — <em>каждая строка</em> написана под задачу.' },
      { piece: 'Ладья', label: 'Рабочих баз данных', note: 'PostgreSQL и Supabase', sell: 'Данные реальных пользователей идут через них <em>каждый день.</em>' },
      { piece: 'Ферзь', label: 'Деплоев одного сайта', note: 'и это продолжается', sell: 'Не сдаю и не исчезаю — <em>система продолжает расти.</em>' },
    ],
  },
};
// figure → piece (Asad: 10 = knight, 190k = king, 5 = rook, 72 = queen); the site's order
const PROOFS = [
  { to: 10, suffix: '', node: 'piece_knight_black_01', h: 0.6, face: 2.04 },
  { to: 190, suffix: 'k', node: 'piece_king_black', h: 0.74, face: 0.35 },
  { to: 5, suffix: '', node: 'piece_rook_black_01', h: 0.56, face: 0.2 },
  { to: 72, suffix: '', node: 'piece_queen_black', h: 0.72, face: 0.35 },
];

// ------------------------------------------------------------------ timeline (scroll 0..1)
// the proofs play in the first TK of the scroll; the rest is the punch on the table
const TK = 0.8;
const D = 0.18 * TK, S0 = 0.12 * TK;
const stepAt = (i) => S0 + i * D;
const RANGES = PROOFS.map((_, i) => ({
  outA: stepAt(i) + (i ? 0.06 : 0) * D, outB: stepAt(i) + 0.66 * D,
  retA: i < 3 ? stepAt(i + 1) - 0.06 * D : 0.85 * TK, retB: i < 3 ? stepAt(i + 1) + 0.34 * D : 0.91 * TK,
}));
const [RECEDE, RETURN, EXIT, FINALE] = [[0.05, 0.17], [0.86, 0.95], [0.04, 0.11], [0.9, 0.97]].map((r) => r.map((x) => x * TK));
const SCATTER = [0.8, 0.985]; // someone slams the table: every piece jumps, cracks and hangs in slow motion

const qs = new URLSearchParams(location.search);
const LANG = COPY[qs.get('lang')] ? qs.get('lang') : 'uz';
const FIXED_P = qs.has('p') ? +qs.get('p') : null;
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const C = COPY[LANG];

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const slowMo = (t) => 1 - Math.pow(1 - t, 5); // fast throw, long slow-motion stop
const lerp = (a, b, t) => a + (b - a) * t;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

// ------------------------------------------------------------------ DOM
const ROOT = document.getElementById('trust');
const $ = (s) => ROOT.querySelector(s);
const setT = (k, html) => { const el = ROOT.querySelector(`[data-t=${k}]`); if (el) el.innerHTML = html; };
['eyebrow', 'cue', 'cta', 'cta2'].forEach((k) => setT(k, C[k]));
// the finale's title and text exist twice: as it stands, and as it reads once the table has been hit
const splitWords = (root) => {
  const walk = (n) => [...n.childNodes].forEach((c) => {
    if (c.nodeType === 3) {
      const frag = document.createDocumentFragment();
      c.textContent.split(/(\s+)/).forEach((t) => {
        if (!t) return;
        if (/^\s+$/.test(t)) { frag.append(t); return; }
        const w = document.createElement('span'); w.className = 'w'; w.textContent = t; frag.append(w);
      });
      c.replaceWith(frag);
    } else walk(c);
  });
  walk(root);
  return [...root.querySelectorAll('.w')];
};
const swapPair = (sel, a, b) => {
  const el = ROOT.querySelector(sel);
  el.classList.add('swap');
  el.innerHTML = `<span class="fa">${a}</span><span class="fb" aria-hidden="true">${b}</span>`;
  return { el, A: splitWords(el.querySelector('.fa')), B: splitWords(el.querySelector('.fb')), fa: el.querySelector('.fa'), fb: el.querySelector('.fb') };
};
const swapTitle = swapPair('[data-t=finaleTitle]', C.finaleTitle, C.breakTitle);
const swapText = swapPair('[data-t=finaleText]', C.finaleText, C.breakText);
let wseed = 3;
const wr = () => ((wseed = (wseed * 16807) % 2147483647) / 2147483647);
[swapTitle, swapText].forEach((sp) => { sp.fly = sp.A.map(() => ({ x: (wr() - 0.3) * 120, y: -30 - wr() * 90, r: (wr() - 0.5) * 50 })); });
function playSwap(sp, s, a0, a1, b0, b1) {
  const n = sp.A.length;
  sp.A.forEach((w, k) => {
    const l = easeInOut(clamp((s - a0 - (k / n) * (a1 - a0) * 0.5) / ((a1 - a0) * 0.5)));
    const f = sp.fly[k];
    w.style.opacity = 1 - l;
    w.style.transform = l > 0.001 ? `translate(${f.x * l}px, ${f.y * l}px) rotate(${f.r * l}deg)` : '';
    w.style.filter = l > 0.001 ? `blur(${l * 8}px)` : '';
  });
  const m = sp.B.length;
  sp.B.forEach((w, k) => {
    const l = easeOut(clamp((s - b0 - (k / m) * (b1 - b0) * 0.5) / ((b1 - b0) * 0.5)));
    w.style.opacity = l;
    w.style.transform = l < 0.999 ? `translateY(${(1 - l) * 0.6}em)` : '';
    w.style.filter = l < 0.999 ? `blur(${(1 - l) * 8}px)` : '';
  });
  sp.fa.setAttribute('aria-hidden', s > (a0 + a1) / 2 ? 'true' : 'false');
  sp.fb.setAttribute('aria-hidden', s > (b0 + b1) / 2 ? 'false' : 'true');
}

const titleEl = $('#trustTitle');
const titleWords = C.title.map(([w, em]) => {
  const s = document.createElement('span');
  s.className = 'w';
  s.innerHTML = `<span>${em ? `<em>${w}</em>` : w}</span>`; // inner span rises inside the word's mask, like the hero
  titleEl.append(s, ' ');
  return s;
});
const titleInner = titleWords.map((w) => w.firstChild);
const leadEl = $('#trustLead');
leadEl.textContent = C.lead;

const stepsEl = $('#steps'), navEl = $('#stepsNav');
const steps = PROOFS.map((p, i) => {
  const r = C.rows[i];
  const el = document.createElement('div');
  el.className = 'step';
  el.innerHTML = `<span class="tag"><b>0${i + 1}</b><i></i>${r.piece}</span>
    <span class="num">0</span><span class="rule"></span>
    <span class="label">${r.label}</span><span class="note">${r.note}</span>
    <p class="sell">${r.sell}</p>`;
  stepsEl.append(el);
  const li = document.createElement('li');
  li.innerHTML = `<i></i>0${i + 1} ${r.piece}`;
  navEl.append(li);
  return { el, kids: [...el.children], num: el.querySelector('.num'), rule: el.querySelector('.rule'), nav: li.querySelector('i'), navLi: li, shown: -1 };
});

// ---- project status cards: real products behind each figure
const ST = { uz: { live: 'Jonli', prod: 'Prod', ready: 'Tayyor' }, en: { live: 'Live', prod: 'Prod', ready: 'Ready' }, ru: { live: 'Онлайн', prod: 'Прод', ready: 'Готов' } }[LANG];
const M = (uz, en, ru) => ({ uz, en, ru })[LANG];
const CARDS = [
  [['Jony Kids English', M('sayt + lidlar CRM', 'site + leads CRM', 'сайт + CRM лидов'), 'live'],
   ['Ish Ritmi', M('veb + mobil ilova', 'web + mobile app', 'веб + мобильное'), 'live'],
   ['FLASHY', M('lugʻat yodlash', 'vocabulary trainer', 'тренажёр слов'), 'live']],
  [['XN CRM', M('~175k qator · NestJS + Vue', '~175k lines · NestJS + Vue', '~175k строк · NestJS + Vue'), 'prod'],
   ['Jony Taxi', M('~18.5k qator · Ionic', '~18.5k lines · Ionic', '~18.5k строк · Ionic'), 'ready'],
   ['COMA', M('AI nazorat agenti', 'AI monitoring agent', 'AI-агент контроля'), 'prod']],
  [['XN CRM', 'PostgreSQL 17 · 125 ' + M('model', 'models', 'моделей'), 'prod'],
   ['Jony Kids', M('Supabase · lidlar', 'Supabase · leads', 'Supabase · лиды'), 'live'],
   ['Jony Taxi', 'Supabase · 44 RLS', 'ready']],
  [['jonykids.uz', M('deploy #72', 'deploy #72', 'деплой #72'), 'live'],
   ['jonykids.uz', M('deploy #71', 'deploy #71', 'деплой #71'), 'live'],
   ['jonykids.uz', M('deploy #70', 'deploy #70', 'деплой #70'), 'live']],
];
const cardsEl = $('#cards');
const PIN_AT = [0.3, 0.52, 0.74]; // where the pins sit along the line, from the piece towards the figure
const pins = CARDS.map((rows) => rows.map(([nm, mt, st], j) => {
  const el = document.createElement('button');
  el.type = 'button';
  el.className = `pin ${j % 2 ? 'b' : 'w'}`;
  el.setAttribute('aria-label', `${nm} — ${mt} — ${ST[st]}`);
  el.innerHTML = `<span class="tip"><span class="tick"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>
    <span><span class="nm">${nm}</span><span class="mt">${mt}</span></span><span class="st${st === 'ready' ? ' idle' : ''}"><i></i>${ST[st]}</span></span>`;
  cardsEl.append(el);
  return el;
}));

const svg = $('#callouts');
const NS = 'http://www.w3.org/2000/svg';
svg.innerHTML = `<defs><linearGradient id="lg" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#8fe0e4" stop-opacity=".95"/><stop offset="1" stop-color="#8fe0e4" stop-opacity=".35"/></linearGradient></defs>`;
const lines = PROOFS.map(() => {
  const g = document.createElementNS(NS, 'g');
  const path = document.createElementNS(NS, 'path');
  const ring = document.createElementNS(NS, 'circle');
  const dot = document.createElementNS(NS, 'circle');
  const end = document.createElementNS(NS, 'circle');
  path.setAttribute('stroke', 'url(#lg)');
  ring.setAttribute('r', 9); ring.setAttribute('fill', 'none'); ring.setAttribute('stroke', '#8fe0e4'); ring.setAttribute('stroke-width', 1);
  dot.setAttribute('r', 3.2); dot.setAttribute('fill', '#e9f2f1');
  end.setAttribute('r', 3.2); end.setAttribute('fill', '#ff3653');
  g.append(path, ring, dot, end);
  svg.append(g);
  return { g, path, ring, dot, end };
});
const grad = svg.querySelector('#lg');

// ------------------------------------------------------------------ renderers
// three layers: the fluted-glass void (bg), the board (blurred when it steps back), the
// flying piece (always sharp, in front of the board)
// lighter on phones and low-memory machines; the void behind is soft anyway, so it renders at a lower resolution
const WEAK = matchMedia('(pointer: coarse)').matches || (navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency || 8) <= 4;
const DPR = Math.min(devicePixelRatio, WEAK ? 1 : 1.5);
const BG_DPR = Math.min(devicePixelRatio, 1) * 0.75;
const mk = (id, opts) => {
  const r = new THREE.WebGLRenderer({ canvas: document.getElementById(id), antialias: true, alpha: true, ...opts });
  r.setPixelRatio(DPR);
  r.outputColorSpace = THREE.SRGBColorSpace;
  r.toneMapping = THREE.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.05;
  return r;
};
const bgR = mk('tbg', { antialias: false, alpha: false });
bgR.setPixelRatio(BG_DPR);
const boardR = mk('tboard');
boardR.shadowMap.enabled = true;
boardR.shadowMap.type = THREE.PCFSoftShadowMap;
const heroR = mk('thero', { antialias: !WEAK });

// --- the void through fluted liquid glass (from hero v2, without the cursor trail)
const NOISE = `
float hash(vec2 p){ p = fract(p * vec2(443.897, 441.423)); p += dot(p, p.yx + 19.19); return fract((p.x + p.y) * p.x); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++){ s += a * vnoise(p); p = p * 2.03 + 11.7; a *= 0.5; } return s; }
`;
const bgMat = new THREE.ShaderMaterial({
  uniforms: { uRes: { value: new THREE.Vector2(1, 1) }, uTime: { value: 0 }, uCols: { value: 26 },
    uGlowPos: { value: new THREE.Vector2(0.7, 0.5) }, uGlowK: { value: 0 }, uBoardPos: { value: new THREE.Vector2(0.68, 0.5) } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
  fragmentShader: NOISE + `
  uniform vec2 uRes, uGlowPos, uBoardPos; uniform float uTime, uCols, uGlowK; varying vec2 vUv;
  vec3 voidAt(vec2 uv){
    float a = uRes.x / uRes.y;
    vec2 p = vec2((uv.x - 0.5) * a, uv.y - 0.5);
    vec2 dir = normalize(vec2(-0.75, -1.0));
    vec2 o = vec2(0.55 * a, 0.62);
    float along = dot(p - o, dir), across = abs(dot(p - o, vec2(-dir.y, dir.x)));
    float shaft = smoothstep(0.55 + 0.06 * sin(uTime * 0.3), 0.0, across) * smoothstep(-0.1, 0.5, along) * exp(-along * 0.9);
    vec3 c = vec3(0.004, 0.012, 0.016);
    c += vec3(0.035, 0.15, 0.17) * shaft * (0.75 + 0.25 * fbm(p * 2.0 + vec2(uTime * 0.03, 0.0)));
    // a pool of teal light where the board stands
    vec2 bp = vec2((uv.x - uBoardPos.x) * a, uv.y - uBoardPos.y);
    c += vec3(0.012, 0.05, 0.055) * exp(-dot(bp, bp) * 4.0);
    // the hero piece's own glow
    vec2 gp = vec2((uv.x - uGlowPos.x) * a, uv.y - uGlowPos.y) / 0.32;
    float gd = dot(gp, gp);
    c += (vec3(0.03, 0.12, 0.13) * exp(-gd * 0.55) + vec3(0.12, 0.02, 0.03) * exp(-gd * 0.22) * 0.45) * uGlowK;
    for (int i = 0; i < 5; i++) {
      float fi = float(i);
      vec2 b = vec2(fract(sin(fi * 12.9) * 43758.5) - 0.5, fract(sin(fi * 78.2) * 12543.1) - 0.5) * vec2(a * 1.6, 1.4);
      b += 0.04 * vec2(sin(uTime * 0.11 + fi), cos(uTime * 0.09 + fi * 1.7));
      float r = 0.03 + 0.05 * fract(fi * 0.618);
      float disc = smoothstep(r, r * 0.65, length(p - b));
      c += vec3(0.55, 0.03, 0.05) * disc * (0.05 + 0.04 * fract(fi * 0.37));
    }
    return c;
  }
  void main(){
    float x = vUv.x * uCols;
    float col = floor(x), u = fract(x) - 0.5;
    float flow = sin(uTime * 1.1 - vUv.y * 9.0 + col * 1.7) * 0.5 + sin(uTime * 0.6 - vUv.y * 4.0 + col * 0.9) * 0.5;
    vec2 g = vUv;
    g.x += u * (2.2 + 0.4 * flow) / uCols;
    g.y += 0.010 * flow + 0.018 * u * u;
    vec3 c = voidAt(g);
    c.r = mix(c.r, voidAt(g + vec2(0.003 * u, 0.0)).r, 0.7);
    c.b = mix(c.b, voidAt(g - vec2(0.003 * u, 0.0)).b, 0.7);
    float edge = smoothstep(0.38, 0.5, abs(u));
    float shade = 1.0 - abs(u) * 2.0;
    float sheenPos = 0.18 * sin(uTime * 0.9 + col * 2.3 + vUv.y * 3.0);
    float sheen = pow(max(0.0, 1.0 - abs(u - sheenPos) * 5.0), 3.0) * (0.6 + 0.4 * sin(vUv.y * 7.0 - uTime * 1.6 + col));
    c *= 0.72 + 0.4 * shade - 0.12 * edge;
    c += vec3(0.25, 0.62, 0.66) * (sheen * 0.025 + edge * 0.02);
    vec2 d = vUv - 0.5;
    c *= mix(1.0, smoothstep(0.95, 0.2, length(d * vec2(1.0, 0.82))), 0.7);
    c += (hash(vUv * uRes + fract(uTime * 7.0) * 97.0) - 0.5) * 0.025;
    gl_FragColor = vec4(c, 1.0);
  }`,
  depthTest: false, depthWrite: false,
});
bgMat.toneMapped = false;
const bgScene = new THREE.Scene();
const bgQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), bgMat);
bgQuad.frustumCulled = false;
bgScene.add(bgQuad);
const ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

// --- the 3D scene, shared by the board and hero renderers (layer 0 = board, 1 = flying piece)
const scene = new THREE.Scene();
const envOf = (r) => { const pm = new THREE.PMREMGenerator(r); const t = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose(); return t; };
const envBoard = envOf(boardR), envHero = envOf(heroR);
scene.fog = new THREE.Fog(new THREE.Color('#061215'), 14, 34);

const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 100);

const world = new THREE.Group(); // the board and everything still on it
scene.add(world);

const key = new THREE.DirectionalLight(0xfff0dc, 2.8);
key.position.set(-3.5, 7, 4.5);
key.castShadow = true;
key.shadow.mapSize.set(WEAK ? 1024 : 2048, WEAK ? 1024 : 2048);
Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 20 });
key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02; key.shadow.radius = 4;
world.add(key, key.target);
const rim = new THREE.DirectionalLight(0x8fe0e4, 2.6);
rim.position.set(5, 4, -6);
const kick = new THREE.DirectionalLight(0xff3653, 0.9); // the 10 %: a crimson edge from the left
kick.position.set(-6, 1.5, -3);
const fill = new THREE.HemisphereLight(0xcfe6e8, 0x0a1214, 0.35);
scene.add(rim, kick, fill);
[key, rim, kick, fill].forEach((l) => l.layers.enableAll());

const heroes = []; // { pivot, mesh, rest, h, r, spin }
let boardTopLocal = 0;

// The .glb is served as-is locally; where binary models can't be served, a base64 copy is used.
async function fetchModel() {
  try { const r = await fetch('chess-set.glb'); if (r.ok) return await r.arrayBuffer(); } catch (e) {}
  const t = (await (await fetch('chess-set.b64.txt')).text()).trim();
  const bin = atob(t); const u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return u.buffer;
}
fetchModel().then((buf) => new GLTFLoader().parse(buf, './', onModel));
function onModel(gltf) {
  const root = gltf.scene;
  const K = 4 / 0.553; // board ≈ 4 units wide
  root.scale.setScalar(K);
  world.add(root);
  world.position.set(0, 0, 0); world.rotation.set(0, 0, 0); world.scale.setScalar(1); // rest poses are measured at rest
  world.updateMatrixWorld(true);
  boardTopLocal = 0.0174 * K;

  root.traverse((o) => {
    if (!o.isMesh) return;
    o.castShadow = true;
    o.receiveShadow = o.name === 'board';
    if (o.material) o.material.envMapIntensity = o.name === 'board' ? 0.9 : 1.15;
  });

  // the board stands on a dark polished slab that melts into the void at its edges
  const fade = document.createElement('canvas'); fade.width = fade.height = 256;
  const fx = fade.getContext('2d');
  const grad = fx.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, '#fff'); grad.addColorStop(0.3, '#fff'); grad.addColorStop(0.62, '#666'); grad.addColorStop(0.9, '#000');
  fx.fillStyle = grad; fx.fillRect(0, 0, 256, 256);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(18, 18), new THREE.MeshLambertMaterial({
    color: 0x1b2729, // matte: no glare, only the key-light pool and the board's shadow
    alphaMap: new THREE.CanvasTexture(fade), transparent: true, depthWrite: false,
  }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.002;
  floor.receiveShadow = true;
  world.add(floor);
  // soft contact shadow so the board sits on the slab instead of hovering over it
  const cs = document.createElement('canvas'); cs.width = cs.height = 256;
  const cx = cs.getContext('2d');
  const img = cx.createImageData(256, 256);
  for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) {
    // distance outside a box the size of the board (board = 4 of the 6 units this plane spans)
    const dx = Math.max(Math.abs(x - 127.5) - 85, 0), dy = Math.max(Math.abs(y - 127.5) - 85, 0);
    const d = Math.hypot(dx, dy) / 40; // 0 at the board's edge → 1 about a third of a square-row out
    const a = Math.round(255 * Math.pow(Math.max(0, 1 - d), 2));
    const k = (y * 256 + x) * 4; img.data[k] = img.data[k + 1] = img.data[k + 2] = a; img.data[k + 3] = 255;
  }
  cx.putImageData(img, 0, 0);
  const contact = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.MeshBasicMaterial({
    color: 0x000000, alphaMap: new THREE.CanvasTexture(cs), transparent: true, opacity: 0.7, depthWrite: false,
  }));
  contact.rotation.x = -Math.PI / 2;
  contact.position.y = 0.001;
  world.add(contact);

  PROOFS.forEach((p) => {
    const mesh = root.getObjectByName(p.node);
    mesh.material = mesh.material.clone(); // own material: the flying piece gets its own env
    mesh.material.color.setScalar(0.42); // deep black marble; rim lights still carve the shape
    mesh.material.roughness = Math.min(mesh.material.roughness ?? 1, 0.55);
    const box = new THREE.Box3().setFromObject(mesh);
    const c = box.getCenter(new THREE.Vector3());
    const pivot = new THREE.Group();
    pivot.position.set(c.x, box.min.y, c.z);
    scene.add(pivot);
    pivot.attach(mesh);
    heroes.push({ pivot, mesh, rest: pivot.position.clone(), h: box.max.y - box.min.y, r: (box.max.x - box.min.x) / 2, spin: 0, face: p.face, hFrac: p.h });
  });

  capturePieces();
  // the physics engine (4 MB) is only fetched once the page is idle or the visitor is on their way to the slam
  if (FIXED_P !== null) startBake();
  else (window.requestIdleCallback || ((f) => setTimeout(f, 1)))(() => setTimeout(startBake, 2500), { timeout: 4000 });

  resize();
  loaded = true;
  bornAt = performance.now();
  
}

// ------------------------------------------------------------------ layout
let W = 1, H = 1, mobile = false;
const VIEW = { cx: 0.69, cy: 0.54 };
function resize() {
  W = innerWidth; H = innerHeight;
  mobile = W <= 760;
  [bgR, boardR, heroR].forEach((r) => r.setSize(W, H, false));
  bgMat.uniforms.uRes.value.set(W * BG_DPR, H * BG_DPR);
  bgMat.uniforms.uCols.value = mobile ? 14 : 26;
  camera.aspect = W / H;
  VIEW.cx = mobile ? 0.5 : 0.69; VIEW.cy = mobile ? 0.3 : 0.54;
  camera.setViewOffset(W, H, (0.5 - VIEW.cx) * W, (0.5 - VIEW.cy) * H, W, H);
  camera.updateProjectionMatrix();
}
addEventListener('resize', resize);

function cameraDistance() {
  const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  const wFrac = mobile ? 0.88 : 0.5, hFrac = mobile ? 0.46 : 0.72;
  return Math.max(5.2 / (wFrac * (W / H) * 2 * tan), 4.3 / (hFrac * 2 * tan));
}

// ------------------------------------------------------------------ the punch: real rigid-body physics, baked once and scrubbed by scroll
// Rapier (the engine under react-three-rapier) simulates the slam at real scale (the board is 0.553 m wide),
// the result is recorded at 240 Hz, and the scroll plays those ~0.3 s back in slow motion — forwards and backwards.
const BAKE_HZ = 240, SIM_T = 0.27;
const crackU = { value: 0 };
const pieces = []; // { mesh, c0, M0, pts, white }
let boardPart = null;
let bake = null, bakeDone = false, bakeStarted = false;
function startBake() {
  if (bakeStarted || !pieces.length) return;
  bakeStarted = true;
  bakeScatter().catch((e) => { console.warn('physics unavailable', e); bakeDone = true; });
}
const shardGroups = [];

function patchCracks(mat) {
  if (mat.userData.cracked) return;
  mat.userData.cracked = true;
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uCrack = crackU;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vCrackP;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvCrackP = position;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vCrackP; uniform float uCrack;
      vec3 ch33(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }`)
      .replace('#include <map_fragment>', `#include <map_fragment>
      if (uCrack > 0.001) {
        vec3 q = vCrackP * 62.0, ip = floor(q), fp = fract(q);
        float d1 = 9.0, d2 = 9.0; vec3 id1 = ip;
        for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
          vec3 b = vec3(float(x), float(y), float(z));
          vec3 r = b + ch33(ip + b) - fp; float d = dot(r, r);
          if (d < d1) { d2 = d1; d1 = d; id1 = ip + b; } else if (d < d2) { d2 = d; }
        }
        float edge = sqrt(d2) - sqrt(d1);
        float spread = step(ch33(id1).x, uCrack * 1.4);
        float line = (1.0 - smoothstep(0.012, 0.04 + 0.015 * uCrack, edge)) * spread;
        float lum = dot(diffuseColor.rgb, vec3(.299, .587, .114));
        vec3 cc = lum > 0.3 ? diffuseColor.rgb * 0.22 : diffuseColor.rgb + vec3(0.2);
        diffuseColor.rgb = mix(diffuseColor.rgb, cc, line * 0.9);
      }`);
  };
  mat.needsUpdate = true;
}

function capturePieces() {
  // the world group is at rest right now, so scene space = board space
  scene.updateMatrixWorld(true);
  const isPart = (o) => o.name.startsWith('piece_') || (o.isMesh && o.name === 'board');
  const found = [];
  scene.traverse((o) => { if (isPart(o) && !(o.parent && isPart(o.parent))) found.push(o); }); // bishops are groups of two meshes
  found.forEach((o) => {
    const meshes = [];
    o.traverse((m) => { if (m.isMesh) meshes.push(m); });
    if (o.name !== 'board') meshes.forEach((m) => patchCracks(m.material));
    const box = new THREE.Box3().setFromObject(o);
    const c0 = box.getCenter(V());
    const M0 = o.matrixWorld.clone();
    const pts = [];
    const v = V();
    meshes.forEach((m) => {
      const pos = m.geometry.attributes.position, step = Math.max(1, Math.floor(pos.count / 260));
      for (let k = 0; k < pos.count; k += step) { v.fromBufferAttribute(pos, k).applyMatrix4(m.matrixWorld).sub(c0); pts.push(v.x, v.y, v.z); }
    });
    const rec = { mesh: o, c0, M0, pts: new Float32Array(pts), white: /white/.test(o.name), half: box.getSize(V()).multiplyScalar(0.5) };
    if (o.name === 'board') boardPart = rec; else pieces.push(rec);
  });
}

async function bakeScatter() {
  const R = (await import('./vendor/rapier.mjs')).default;
  await R.init();
  const K = 4 / 0.553;
  const world3 = new R.World({ x: 0, y: -9.81 * K, z: 0 }); // 1 m of the real set = K units here
  world3.timestep = 1 / BAKE_HZ;
  world3.createCollider(R.ColliderDesc.cuboid(30, 0.5, 30).setTranslation(0, -0.5, 0));
  const bh = boardPart.half, bc = boardPart.c0;
  const boardBody = world3.createRigidBody(R.RigidBodyDesc.kinematicPositionBased().setTranslation(bc.x, bc.y, bc.z));
  world3.createCollider(R.ColliderDesc.cuboid(bh.x, bh.y, bh.z).setFriction(0.7).setRestitution(0.3), boardBody);

  // the fist lands near the front-left corner of the board
  const fist = V(-1.4, 0, 1.6);
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const bodies = pieces.map((p) => {
    const b = world3.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(p.c0.x, p.c0.y + 0.002, p.c0.z).setCcdEnabled(true));
    const cd = R.ColliderDesc.convexHull(p.pts) || R.ColliderDesc.cuboid(p.half.x, p.half.y, p.half.z);
    world3.createCollider(cd.setDensity(2.7).setFriction(0.5).setRestitution(0.35), b);
    const near = clamp(1.15 - p.c0.distanceTo(fist) / 14, 0.85, 1.12);
    // what the slab can't give: each piece leaves a little differently (contact chatter, felt pads, the fist's angle)
    p.kick = { vy: (12 + rnd() * 5.5) * near, vx: (rnd() - 0.5) * 4.5 + (p.c0.x - fist.x) * 0.6, vz: (rnd() - 0.5) * 4.5 + (p.c0.z - fist.z) * 0.5,
      w: [(rnd() - 0.5) * 16, (rnd() - 0.5) * 10, (rnd() - 0.5) * 16] };
    return b;
  });

  const F = Math.round(SIM_T * BAKE_HZ) + 1;
  const n = pieces.length;
  const frames = new Float32Array(F * n * 7), boardY = new Float32Array(F);
  const SLAM = 0.045, LIFT = 0.1; // the slab jumps 0.22 units in 45 ms and drops back
  for (let f = 0; f < F; f++) {
    const t = f / BAKE_HZ;
    if (f > 0) {
      const y = t < SLAM ? LIFT * Math.sin(Math.PI * t / SLAM) : 0;
      boardBody.setNextKinematicTranslation({ x: bc.x, y: bc.y + y, z: bc.z });
      if (f === Math.round(0.012 * BAKE_HZ)) bodies.forEach((b, i) => {
        const k = pieces[i].kick, lv = b.linvel();
        b.setLinvel({ x: lv.x + k.vx, y: k.vy, z: lv.z + k.vz }, true);
        b.setAngvel({ x: k.w[0], y: k.w[1], z: k.w[2] }, true);
      });
      world3.step();
    }
    boardY[f] = boardBody.translation().y - bc.y;
    bodies.forEach((b, i) => {
      const t3 = b.translation(), q = b.rotation(), o = (f * n + i) * 7;
      frames[o] = t3.x; frames[o + 1] = t3.y; frames[o + 2] = t3.z;
      frames[o + 3] = q.x; frames[o + 4] = q.y; frames[o + 5] = q.z; frames[o + 6] = q.w;
    });
  }
  bake = { F, n, frames, boardY };
  if (qs.has('debug')) window.__bake = pieces.map((p, i) => { const o = ((F - 1) * n + i) * 7; return [p.mesh.name, +(frames[o] - p.c0.x).toFixed(2), +(frames[o + 1] - p.c0.y).toFixed(2), +(frames[o + 2] - p.c0.z).toFixed(2)]; });
  buildShards();
  bakeDone = true;
}

// chips that break off the pieces as they crack: ballistic under the same gravity
function buildShards() {
  const K = 4 / 0.553, g = -9.81 * K;
  const makeGeo = (s) => {
    const geo = new THREE.IcosahedronGeometry(1, 0);
    const p = geo.attributes.position;
    let r = s;
    for (let k = 0; k < p.count; k++) { r = (r * 9301 + 49297) % 233280; const j = 0.55 + (r / 233280) * 0.7; p.setXYZ(k, p.getX(k) * j, p.getY(k) * j * 0.6, p.getZ(k) * j); }
    geo.computeVertexNormals();
    return geo;
  };
  const PER = 9;
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  [true, false].forEach((white) => {
    const src = pieces.map((p, i) => [p, i]).filter(([p]) => p.white === white);
    const count = src.length * PER;
    const mat = new THREE.MeshStandardMaterial({ color: white ? 0xe9edec : 0x141617, roughness: white ? 0.45 : 0.3, metalness: 0, envMapIntensity: 0.8, flatShading: true });
    const im = new THREE.InstancedMesh(makeGeo(white ? 3 : 5), mat, count);
    im.castShadow = true;
    im.frustumCulled = false;
    const list = [];
    src.forEach(([p, i]) => {
      for (let k = 0; k < PER; k++) {
        const vi = Math.floor(rnd() * (p.pts.length / 3)) * 3;
        const local = V(p.pts[vi], p.pts[vi + 1], p.pts[vi + 2]);
        const out = local.clone().setY(local.y * 0.3).normalize();
        list.push({ i, local, t0: 0.03 + rnd() * 0.07, size: 0.018 + rnd() * 0.05,
          dv: out.multiplyScalar(2.5 + rnd() * 6).add(V((rnd() - 0.5) * 2, rnd() * 4, (rnd() - 0.5) * 2)),
          axis: V(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize(), spin: (rnd() - 0.5) * 60 });
      }
    });
    im.visible = false;
    world.add(im);
    shardGroups.push({ im, list, g });
  });
}

const _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _p = V(), _p2 = V(), _m = new THREE.Matrix4(), _m2 = new THREE.Matrix4(), _inv = new THREE.Matrix4(), _one = V(1, 1, 1);
function poseAt(i, t, outP, outQ) {
  const ft = clamp(t * BAKE_HZ, 0, bake.F - 1), f0 = Math.floor(ft), f1 = Math.min(f0 + 1, bake.F - 1), a = ft - f0;
  const o0 = (f0 * bake.n + i) * 7, o1 = (f1 * bake.n + i) * 7, fr = bake.frames;
  outP.set(lerp(fr[o0], fr[o1], a), lerp(fr[o0 + 1], fr[o1 + 1], a), lerp(fr[o0 + 2], fr[o1 + 2], a));
  outQ.set(fr[o0 + 3], fr[o0 + 4], fr[o0 + 5], fr[o0 + 6]);
  _q2.set(fr[o1 + 3], fr[o1 + 4], fr[o1 + 5], fr[o1 + 6]);
  outQ.slerp(_q2, a);
}
// place a mesh so that its rest pose follows a body pose given in board space
function placeMesh(rec, pos, quat, sc = 1) {
  _m.compose(pos, quat, sc === 1 ? _one : _p2.set(sc, sc, sc)).multiply(_m2.makeTranslation(-rec.c0.x, -rec.c0.y, -rec.c0.z)).multiply(rec.M0);
  _m.premultiply(world.matrixWorld);
  rec.mesh.parent.updateMatrixWorld(true);
  rec.mesh.matrix.copy(_inv.copy(rec.mesh.parent.matrixWorld).invert().multiply(_m));
  rec.mesh.matrixAutoUpdate = false;
  rec.mesh.matrixWorldNeedsUpdate = true;
}
// ---- arrival: the section plays its entrance once it is mostly on screen (and again if you come back from above)
const INTRO_FIXED = qs.has('intro') ? +qs.get('intro') : null;
let introAt = null;
function introClock(now) {
  if (INTRO_FIXED !== null) return INTRO_FIXED;
  if (FIXED_P !== null) return 99;
  if (!loaded) return 0;
  const top = track.getBoundingClientRect().top;
  if (introAt === null && top < H * 0.45) introAt = now;
  if (introAt !== null && top > H * 0.95) introAt = null; // left upwards: replay next time
  return introAt === null ? 0 : (now - introAt) / 1000;
}
const outCubic = (x) => 1 - Math.pow(1 - x, 3);
const outBounce = (x) => {
  const n = 7.5625, d = 2.75;
  if (x < 1 / d) return n * x * x;
  if (x < 2 / d) return n * (x -= 1.5 / d) * x + 0.75;
  if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + 0.9375;
  return n * (x -= 2.625 / d) * x + 0.984375;
};
let introOn = false, dropOrder = null;
const _qa = new THREE.Quaternion(), _e = new THREE.Euler();
// the pieces fall onto their squares rank by rank, a soft bounce each
function applyIntro(ti) {
  const done = ti > 0.55 + 32 * 0.03 + 0.7;
  if (done || !pieces.length) {
    if (introOn) { pieces.forEach((r) => { r.mesh.matrixAutoUpdate = true; }); introOn = false; }
    return;
  }
  introOn = true;
  if (!dropOrder) {
    const idx = pieces.map((_, i) => i);
    idx.sort((a, b) => (pieces[a].c0.z - pieces[b].c0.z) * 10 + (pieces[a].c0.x - pieces[b].c0.x));
    dropOrder = new Array(pieces.length);
    idx.forEach((pi, k) => { dropOrder[pi] = k; });
  }
  pieces.forEach((rec, i) => {
    const k = clamp((ti - 0.55 - dropOrder[i] * 0.03) / 0.7);
    const fall = 1 - outBounce(k);
    _p.copy(rec.c0); _p.y += 1.9 * fall;
    _e.set(0.25 * fall * Math.sin(i * 1.7), 0, 0.25 * fall * Math.cos(i * 2.3));
    _qa.setFromEuler(_e);
    placeMesh(rec, _p, _qa, k <= 0 ? 0.0001 : 1);
  });
}

let scatterOn = false;
function applyScatter(s) {
  const active = bake && s > 0.0001;
  if (!active) {
    if (scatterOn) {
      [...pieces, boardPart].forEach((r) => { r.mesh.matrixAutoUpdate = true; });
      shardGroups.forEach((sg) => { sg.im.visible = false; });
      crackU.value = 0;
      scatterOn = false;
    }
    return;
  }
  scatterOn = true;
  const t = SIM_T * (1 - Math.pow(1 - s, 2.2)); // fast at the hit, then time almost stops
  pieces.forEach((rec, i) => { poseAt(i, t, _p, _q); placeMesh(rec, _p, _q); });
  const ft = clamp(t * BAKE_HZ, 0, bake.F - 1);
  _p.copy(boardPart.c0); _p.y += bake.boardY[Math.floor(ft)];
  placeMesh(boardPart, _p, _q.identity());
  crackU.value = smooth(0.015, 0.16, t);

  shardGroups.forEach((sg) => {
    sg.im.visible = true;
    sg.list.forEach((sh, k) => {
      const dt2 = t - sh.t0;
      if (dt2 <= 0) { _m.makeScale(0, 0, 0); sg.im.setMatrixAt(k, _m); return; }
      poseAt(sh.i, sh.t0, _p, _q);
      poseAt(sh.i, sh.t0 + 0.004, _p2, _q2);
      const v = _p2.sub(_p).multiplyScalar(1 / 0.004).add(sh.dv);
      const start = sh.local.clone().applyQuaternion(_q).add(_p);
      start.addScaledVector(v, dt2).y += 0.5 * sg.g * dt2 * dt2;
      start.y = Math.max(start.y, sh.size * 0.4);
      _q2.setFromAxisAngle(sh.axis, sh.spin * dt2);
      const grow = smooth(0, 0.02, dt2) * sh.size;
      _m.compose(start, _q2, V(grow, grow, grow));
      sg.im.setMatrixAt(k, _m);
    });
    sg.im.instanceMatrix.needsUpdate = true;
  });
}

// ------------------------------------------------------------------ input
let mx = 0, my = 0, smx = 0, smy = 0;
addEventListener('pointermove', (e) => { mx = e.clientX / W * 2 - 1; my = e.clientY / H * 2 - 1; });
const track = ROOT;
const targetProgress = () => {
  if (FIXED_P !== null) return FIXED_P;
  const r = track.getBoundingClientRect();
  return clamp(-r.top / Math.max(1, r.height - H));
};

// ------------------------------------------------------------------ frame
let heroWas = true;
let loaded = false, bornAt = 0, P = FIXED_P ?? 0, last = performance.now();
const UP = V(0, 1, 0);
const camRight = V(), camUp = V(), camFwd = V();
const tmp = V();
const qTmp = new THREE.Quaternion(), qSpin = new THREE.Quaternion(), qTilt = new THREE.Quaternion(), qShow = new THREE.Quaternion(), qRoll = new THREE.Quaternion();

function toScreen(v) { tmp.copy(v).project(camera); return [(tmp.x + 1) / 2 * W, (1 - tmp.y) / 2 * H]; }
// a point at screen fraction (sx, sy), `dist` units from the camera
function screenPoint(sx, sy, dist) {
  const ndc = V(sx * 2 - 1, 1 - sy * 2, 0.5).unproject(camera);
  return ndc.sub(camera.position).normalize().multiplyScalar(dist).add(camera.position);
}
function bezier(a, b, c, d, t, out) {
  const it = 1 - t;
  return out.set(0, 0, 0)
    .addScaledVector(a, it * it * it).addScaledVector(b, 3 * it * it * t)
    .addScaledVector(c, 3 * it * t * t).addScaledVector(d, t * t * t);
}

function frame(now) {
  requestAnimationFrame(frame);
  if (FIXED_P === null) {
    const rr = ROOT.getBoundingClientRect();
    if (rr.top > innerHeight * 1.05 || rr.bottom < -10) { last = now; return; }
  }
  const ti = introClock(now);
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  const target = targetProgress();
  P = FIXED_P !== null || REDUCED ? target : P + (target - P) * (1 - Math.exp(-dt * 1.5));
  smx += (mx - smx) * (1 - Math.exp(-dt * 2.5));
  smy += (my - smy) * (1 - Math.exp(-dt * 2.5));
  const time = now / 1000;

  // ---- the question leaves
  const e = smooth(EXIT[0], EXIT[1], P);
  const n = titleWords.length, stag = 0.35 / n;
  const eyeIn = outCubic(clamp((ti - 0.05) / 0.6));
  $('.eyebrow').style.opacity = eyeIn;
  $('.eyebrow').style.transform = `translateY(${(1 - eyeIn) * 14}px)`;
  titleInner.forEach((w, k) => {
    const a = outCubic(clamp((ti - 0.2 - k * 0.07) / 0.8));
    w.style.transform = a < 0.999 ? `translateY(${(1 - a) * 105}%)` : '';
    w.style.opacity = a;
  });
  titleWords.forEach((w, k) => {
    const l = easeInOut(clamp((e - k * stag) / (1 - (n - 1) * stag)));
    w.style.transform = `translateY(${-l * 0.5}em)`;
    w.style.opacity = 1 - l;
    w.style.filter = l > 0.001 ? `blur(${l * 10}px)` : '';
  });
  const le = smooth(0, 0.7, e);
  const leadIn = outCubic(clamp((ti - 0.6) / 0.8));
  leadEl.style.opacity = leadIn * (1 - le);
  leadEl.style.transform = `translateY(${(1 - leadIn) * 18 - le * 24}px)`;
  leadEl.style.filter = le > 0.001 || leadIn < 0.999 ? `blur(${le * 6 + (1 - leadIn) * 8}px)` : '';
  const cueIn = outCubic(clamp((ti - 1.1) / 0.6));
  $('#cue').style.opacity = cueIn * (1 - smooth(0, 0.5, e));

  // ---- the board steps back (smaller, further, softly blurred), and comes forward again
  const recede = smooth(RECEDE[0], RECEDE[1], P) * (1 - smooth(RETURN[0], RETURN[1], P));
  const born = loaded ? outCubic(clamp(ti / 1.5)) : 0; // the board rises out of the dark
  const scat = smooth(SCATTER[0], SCATTER[1], P);
  const dist = cameraDistance() * lerp(1.15, 1, born) * (1 + 0.04 * scat);
  const az = THREE.MathUtils.degToRad(-24 + smx * 2.5 + Math.sin(time * 0.25) * 1.2);
  const el = THREE.MathUtils.degToRad(31 - smy * 1.6 + recede * 3);
  const look = V(0, 0.35 + 0.9 * scat, 0);
  camera.position.set(look.x + dist * Math.cos(el) * Math.sin(az), look.y + dist * Math.sin(el), look.z + dist * Math.cos(el) * Math.cos(az));
  camera.lookAt(look);
  camera.updateMatrixWorld();
  camera.matrixWorld.extractBasis(camRight, camUp, camFwd);
  camFwd.negate();

  // receded: back along the view, and towards the middle of the frame, under the flying piece
  const back = mobile ? 5 : 8;
  scene.fog.near = dist * 0.95; scene.fog.far = dist * 2.6;
  world.position.set(0, lerp(-0.6, 0, born), 0)
    .addScaledVector(camFwd, back * easeInOut(recede))
    .addScaledVector(camRight, (mobile ? 0 : -3.6) * easeInOut(recede))
    .addScaledVector(camUp, (mobile ? -0.6 : -1.1) * easeInOut(recede));
  world.rotation.y = 0.35 * easeInOut(recede) - 0.45 * (1 - born);
  world.updateMatrixWorld(true);
  const boardCanvas = document.getElementById('tboard');
  const blur = recede * (mobile ? 3 : 5);
  boardCanvas.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px) brightness(${(1 - recede * 0.25).toFixed(3)})` : '';
  const [bsx, bsy] = toScreen(world.position.clone().add(V(0, 0.3, 0)));
  bgMat.uniforms.uBoardPos.value.set(bsx / W, 1 - bsy / H);

  // ---- the pieces: out like a boomerang, slow-motion stop, then home again
  const showAt = mobile ? [0.5, 0.3] : [0.735, 0.5];
  const showDist = dist * 0.52;
  const viewH = 2 * showDist * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  let glow = 0, glowPos = null;
  heroes.forEach((hp, i) => {
    const R = RANGES[i];
    const xo = clamp((P - R.outA) / (R.outB - R.outA)), xr = clamp((P - R.retA) / (R.retB - R.retA));
    const u = P < R.retA ? slowMo(xo) : 1 - easeInOut(xr);
    hp.u = u; hp.xo = xo; hp.xr = xr;
    const flying = u > 0.0005;
    hp.mesh.layers.set(flying ? 1 : 0);
    hp.mesh.castShadow = !flying;

    const restW = world.localToWorld(hp.rest.clone());
    const restS = world.scale.x;
    if (!flying) {
      hp.pivot.position.copy(restW);
      hp.pivot.quaternion.copy(world.quaternion);
      hp.pivot.scale.setScalar(restS);
      hp.spin = 0;
      return;
    }
    const sc = (hp.hFrac * (mobile ? 0.62 : 1) * viewH) / hp.h;
    const center = screenPoint(showAt[0], showAt[1], showDist);
    // a little life once it has stopped: slow turn, breathing float, leaning to the cursor
    const settled = smooth(0.9, 1, u);
    if (!REDUCED) hp.spin += dt * 0.32 * settled;
    const showPos = center.clone().addScaledVector(camUp, -hp.h * sc * 0.5 + Math.sin(time * 1.1 + i) * 0.04 * settled);
    // boomerang: up out of the square, a wide swing out to the right and back, then in
    const b1 = restW.clone().addScaledVector(UP, 3.2).addScaledVector(camRight, -1.2);
    const b2 = showPos.clone().addScaledVector(camRight, 5.5).addScaledVector(camUp, 2.2).addScaledVector(camFwd, 4.5);
    bezier(restW, b1, b2, showPos, u, hp.pivot.position);
    hp.pivot.scale.setScalar(lerp(restS, sc, easeInOut(clamp(u * 1.08))));
    // stand the piece towards the lens (we look down at the board, not at the hero)
    qTilt.setFromUnitVectors(UP, camUp.clone().lerp(UP, 0.25).normalize());
    qShow.copy(qTilt);
    qTmp.copy(world.quaternion).slerp(qShow, easeInOut(u));
    qSpin.setFromAxisAngle(UP, (hp.face + Math.PI * 4 + hp.spin + smx * 0.35) * u);
    qRoll.setFromAxisAngle(V(1, 0, 0), Math.sin(Math.PI * u) * 0.55 * (1 - u) + smy * 0.08 * settled);
    hp.pivot.quaternion.copy(qTmp).multiply(qSpin).multiply(qRoll);
    if (u > glow) { glow = u; glowPos = center; }
  });
  if (glowPos) { const [gx, gy] = toScreen(glowPos); bgMat.uniforms.uGlowPos.value.set(gx / W, 1 - gy / H); }
  bgMat.uniforms.uGlowK.value = glow;
  bgMat.uniforms.uTime.value = time;

  // ---- render: void, board, hero
  bgR.render(bgScene, ortho);
  scene.environment = envBoard; scene.environmentIntensity = 0.35;
  camera.layers.set(0);
  boardR.render(scene, camera);
  scene.environment = envHero; scene.environmentIntensity = 0.45;
  camera.layers.set(1);
  // the piece canvas only draws while a piece is out (plus one frame to clear it)
  const heroOut = glow > 0.001;
  if (heroOut || heroWas) heroR.render(scene, camera);
  heroWas = heroOut;
  if (!bakeStarted && P > 0.3) startBake();

  // ---- the slam
  const sP = clamp((P - SCATTER[0]) / (SCATTER[1] - SCATTER[0]));
  if (sP <= 0.0001) applyIntro(ti);
  applyScatter(sP);
  playSwap(swapTitle, sP, 0.03, 0.3, 0.22, 0.55);
  playSwap(swapText, sP, 0.1, 0.36, 0.34, 0.68);

  // ---- words for each proof, and the line that draws out of the piece
  steps.forEach((s, i) => {
    const hp = heroes[i];
    const xo = hp ? hp.xo : 0, xr = hp ? hp.xr : 0;
    const inn = smooth(0.3, 0.85, xo), out = smooth(0, 0.4, xr);
    const vis = inn * (1 - out);
    s.kids.forEach((k, j) => {
      const l = easeOut(clamp((inn - j * 0.08) / 0.6));
      k.style.opacity = l * (1 - out);
      k.style.transform = `translateY(${(1 - l) * 34 - out * 26}px)`;
      k.style.filter = (1 - l) + out > 0.02 ? `blur(${((1 - l) + out) * 6}px)` : '';
    });
    s.rule.style.transform = `scaleX(${easeOut(clamp((inn - 0.15) / 0.6))})`;
    const v = Math.round(PROOFS[i].to * easeOut(smooth(0.35, 0.95, xo)));
    if (v !== s.shown) { s.num.textContent = v + PROOFS[i].suffix; s.shown = v; }
    s.el.style.pointerEvents = vis > 0.5 ? 'auto' : 'none';

    // step indicator
    s.nav.style.transform = `scaleX(${vis})`;
    s.navLi.style.color = vis > 0.5 ? 'var(--ink)' : '';

    // the callout: a smooth arc from the piece's side to the figure's rule
    const L = lines[i];
    const draw = smooth(0.55, 1, xo) * (1 - smooth(0, 0.3, xr));
    if (!hp || draw <= 0.001) { L.g.style.display = 'none'; pins[i].forEach((p) => { p.style.display = 'none'; }); return; }
    L.g.style.display = '';
    const sideW = hp.pivot.position.clone()
      .addScaledVector(camUp, hp.h * hp.pivot.scale.x * 0.42)
      .addScaledVector(camRight, -hp.r * hp.pivot.scale.x * 0.82);
    const [sx, sy] = toScreen(sideW);
    const rr = s.rule.getBoundingClientRect();
    const ex = rr.left + 72 + (mobile ? 0 : 0), ey = rr.top + rr.height / 2;
    const dx = sx - ex;
    const sag = mobile ? H * 0.06 : H * 0.2;
    const d = mobile
      ? `M${sx},${sy} C${sx - 10},${sy + sag * 2} ${ex + dx * 0.6},${ey - sag} ${ex},${ey}`
      : `M${sx},${sy} C${sx - dx * 0.28},${sy + sag} ${ex + dx * 0.55},${ey} ${ex},${ey}`;
    L.path.setAttribute('d', d);
    grad.setAttribute('x1', sx); grad.setAttribute('y1', sy); grad.setAttribute('x2', ex); grad.setAttribute('y2', ey);
    const len = L.path.getTotalLength();
    const dd = easeInOut(draw);
    L.path.style.strokeDasharray = `${len} ${len}`;
    L.path.style.strokeDashoffset = `${len * (1 - dd)}`;
    L.dot.setAttribute('cx', sx); L.dot.setAttribute('cy', sy);
    L.ring.setAttribute('cx', sx); L.ring.setAttribute('cy', sy);
    L.ring.setAttribute('r', 8 + Math.sin(time * 2.2) * 1.5);
    L.ring.style.opacity = 0.6 * smooth(0, 0.2, draw);
    L.dot.style.opacity = smooth(0, 0.15, draw);
    const tip = L.path.getPointAtLength(len * dd);
    L.end.setAttribute('cx', tip.x); L.end.setAttribute('cy', tip.y);
    L.end.style.opacity = smooth(0.05, 0.3, draw);
    // pins appear as the line's tip passes them
    pins[i].forEach((p, j) => {
      const f = PIN_AT[j];
      const on = smooth(f, f + 0.08, dd) * (1 - smooth(0, 0.25, xr));
      p.style.display = on > 0.01 ? 'block' : 'none';
      if (on <= 0.01) return;
      const pt = L.path.getPointAtLength(len * f);
      p.style.opacity = on;
      p.style.transform = `translate(${pt.x}px, ${pt.y}px) scale(${0.4 + 0.6 * easeOut(on)})`;
    });
  });

  navEl.style.opacity = recede * (1 - smooth(FINALE[0], FINALE[1], P));
  const fin = smooth(FINALE[0], FINALE[1], P);
  const finEl = $('#finale');
  finEl.style.opacity = fin;
  finEl.style.transform = `${mobile ? '' : 'translateY(-50%)'} translateY(${(1 - easeOut(fin)) * 30}px)`;
  finEl.style.filter = fin < 0.98 ? `blur(${(1 - fin) * 8}px)` : '';
  finEl.style.pointerEvents = fin > 0.5 ? 'auto' : 'none';

  if (loaded && bakeDone && !window.done && now - bornAt > (FIXED_P !== null ? 2200 : 0)) window.done = 1;
}
resize();
requestAnimationFrame(frame);
