// Every README board, laid out in CSS pixels at GitHub's own column width (846) and at phone width (390).
const U = '../../Portfolio/public/uploads/';
const S = U + 'slides/';
const mob = new URLSearchParams(location.search).has('mob');
if (mob) document.body.classList.add('mob');
const W = mob ? 390 : 846;
const img = (src, x, y, w, extra = '') => `<img src="${src}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;${extra}">`;
const $ = (q) => document.querySelector(q);
const section = (id, html) => document.body.insertAdjacentHTML('beforeend', `<section class="s" id="${id}">${html}</section>`);

// ---- hair, drawn the way the character's beard is: scalloped lobes with a dry-brush edge
const rnd = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
const DEFS = `<defs>
  <filter id="dry" color-interpolation-filters="sRGB" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="7" xChannelSelector="R" yChannelSelector="G"/></filter>
</defs>`;
function lobes(d, { r = [16, 34], seed = 7, step = 0.95, inset = 0.35 } = {}) {
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d);
  const R = rnd(seed), L = p.getTotalLength(); let out = '', l = 0;
  while (l < L) {
    const rad = r[0] + (r[1] - r[0]) * R(); const a = p.getPointAtLength(l), b = p.getPointAtLength(Math.min(L, l + 1));
    const n = Math.atan2(b.y - a.y, b.x - a.x) + Math.PI / 2; // points into the mass
    out += `<circle cx="${a.x + Math.cos(n) * rad * inset}" cy="${a.y + Math.sin(n) * rad * inset}" r="${rad}"/>`;
    l += rad * 2 * step * (0.62 + 0.3 * R());
  }
  return out;
}
const strands = (n, w, h, seed, col = '#93867e') => { const R = rnd(seed); let o = ''; for (let i = 0; i < n; i++) { const x = R() * w, a = 10 + R() * 26; let d = `M${x} -20`; let px = x; for (let y = 0; y < h + 60; y += 70) { const s = (y / 70) % 2 ? 1 : -1; px = x + s * a * .3; d += ` Q ${x + s * a * 1.6} ${y + 15} ${px} ${y + 50}`; } o += `<path d="${d}" fill="none" stroke="${col}" stroke-opacity="${.05 + R() * .1}" stroke-width="${1.5 + R() * 4}" stroke-linecap="round"/>`; } return o; };

// ---- the way in. The hero and the board under it are one sheet of the site's own curtain hair:
// the painted beard melts into it, and further down the same hair parts onto the dark world.
const H0 = mob ? 752 : 600, H1 = mob ? 640 : 620;
const FH = mob ? 640 : 800, FX = mob ? 195 : 602, FY = mob ? 300 : 30; // figure height, centre x, top
const MELT = mob ? [622, 716] : [478, 584]; // the figure fades into the sheet between these heights
const view = (n, f, ar, dx) => `<img data-v="${n}" src="${U + f}" style="left:${-(FH * ar) / 2 + dx}px">`;
section('hero', `<canvas id="mane" style="left:0;top:0;width:${W}px;height:${H0}px"></canvas>
  <div class="copy on-paper"><p class="who">Momo Motazedi</p>
    <h1>Interfaces that make sense and feel alive.</h1>
    <p>I’m a senior UI/UX designer at Metacore in Berlin. I design game interfaces and build the tools that bring them into Unity.</p></div>
  <div style="inset:0;-webkit-mask-image:linear-gradient(#000 ${MELT[0]}px,transparent ${MELT[1]}px)"><svg width="0" height="0">${DEFS}</svg>
  <div class="fig" style="position:absolute;left:${FX}px;top:${FY}px;height:${FH}px;width:0">
    ${view('front', 'portrait.webp', 742 / 1268, 0)}${view('profile', 'profile.webp', 544 / 1000, FH * -.012)}${view('side', 'side.webp', 570 / 1000, FH * -.03)}
    <svg data-v="lids" width="10" height="10" style="position:absolute;left:${-(FH * 742 / 1268) / 2}px;top:0;overflow:visible"><g transform="scale(${FH / 1268})">
      <g filter="url(#dry)"><ellipse cx="0" cy="0" rx="31" ry="54" fill="#f8b07a" id="lidL"/><ellipse cx="0" cy="0" rx="31" ry="54" fill="#f8b07a" id="lidR"/></g>
      <g fill="none" stroke="#1b1414" stroke-width="13" stroke-linecap="round" filter="url(#dry)"><path id="lashL" d="M-26 0 Q 0 16 26 0"/><path id="lashR" d="M-26 0 Q 0 16 26 0"/></g></g></svg>
  </div></div>`);

section('metacore', `<div class="glow"></div>
  <div class="copy"><h2>Around <span class="hl" style="--chip:var(--sun)">90%</span> of daily players turned on Auto‑Merge.</h2>
  <p>I led UX for this Merge Mansion feature, from wireframes to release, and it won Metacore’s internal Act of the Year. I also rebuilt the game’s design system into one library of components and tokens.</p>
  <p class="m">Metacore, senior UI/UX designer, 2024 to today</p></div>
  <canvas id="curtain" style="left:0;top:0;width:${W}px;height:${H1}px"></canvas>`);

const DPR = devicePixelRatio;
const load = (src) => { const i = new Image(); i.src = src; return i.decode().then(() => i); };
const cv = (w, h, el = document.createElement('canvas')) => { el.width = Math.round(w * DPR); el.height = Math.round(h * DPR); const c = el.getContext('2d', { willReadFrequently: true }); c.scale(DPR, DPR); c.imageSmoothingQuality = 'high'; return c; };
const UP = mob ? 330 : 260; // how far the sheet reaches up behind the head
const CW = W * (mob ? 1.5 : 1.1), CH = CW * 1300 / 760; // one half of the curtain; solid to 55% of its width
// locks of the character's own beard, fanned out from the chin: [x, y, turn, scale, flip]
const LOCKS = mob
  ? [[165, 700, 50, .74, 1], [225, 700, -50, .74, -1], [104, 742, 80, .62, -1], [290, 742, -80, .62, 1]]
  : [[566, 590, 78, .98, 1], [402, 662, 80, .92, -1], [292, 702, 89, 1, 1], [646, 614, -66, .9, -1]];
// each view's own beard joins the silhouette, so the sheet fits the head whichever way it faces: [file, aspect, nudge]
const VIEWS = { front: ['portrait.webp', 742 / 1268, 0], profile: ['profile.webp', 544 / 1000, FH * -.012], side: ['side.webp', 570 / 1000, FH * -.03] };
let mane = {};
let halves;
window.ready = (async () => {
  const [port, L, R] = await Promise.all([load(U + 'portrait.webp'), load(U + 'hair/curtain-left.webp'), load(U + 'hair/curtain-right.webp')]);
  const half = (im, x) => { const c = cv(W * 2, UP + H1); c.drawImage(im, x + W / 2, 0, CW, CH); return createImageBitmap(c.canvas); };
  halves = await Promise.all([half(L, W * .5 - CW * .47), half(R, W * .5 - CW * .53)]);
  const sh = cv(W, H0), k = FH / 1268, top = 640;
  sh.fillStyle = '#251c1c'; sh.fillRect(0, 0, W, H0);
  for (const h of halves) sh.drawImage(h, -W / 2, H0 - UP, W * 2, UP + H1);
  // as dark as the painted beard where they meet, easing to the curtain's own tone at the bottom
  const tone = sh.createLinearGradient(0, MELT[0] - 40, 0, H0); tone.addColorStop(0, '#a4a0a0'); tone.addColorStop(.45, '#b4b0b0'); tone.addColorStop(1, '#fff');
  sh.globalCompositeOperation = 'multiply'; sh.fillStyle = tone; sh.fillRect(0, 0, W, H0);
  for (const [name, [file, ar, dx]] of Object.entries(VIEWS)) {
    const im = await load(U + file), m = cv(W, H0), cut = (MELT[0] - FY) / FH;
    m.drawImage(im, 0, im.height * cut, im.width, im.height * (1 - cut), FX - FH * ar / 2 + dx, MELT[0], FH * ar, FH * (1 - cut));
    for (const [x, y, turn, z, f] of LOCKS) { m.save(); m.translate(x, y); m.rotate(turn * Math.PI / 180); m.scale(z * f, z); m.drawImage(port, 0, top, 742, 1268 - top, -371 * k, 0, 742 * k, (1268 - top) * k); m.restore(); }
    m.fillRect(0, H0 - 6, W, 40);
    m.globalCompositeOperation = 'source-in'; m.drawImage(sh.canvas, 0, 0, W, H0);
    mane[name] = m.canvas;
  }
  cv(W, H0, $('#mane')); hero({});
  curtain(1);
})();
// 0 shut, 1 parted. Heavy cloth: nothing moves at the top, and the hem follows late.
window.curtain = (t) => {
  const c = cv(W, H1, $('#curtain')), px = 1 / DPR, far = W * (mob ? 1 : .72);
  for (let y = 0; y < H1; y += px) {
    const v = y / H1, drape = 1 - Math.exp(-((Math.max(0, y - 6) / (mob ? 120 : 125)) ** 1.35)), late = Math.min(1, Math.max(0, t * 1.35 - v * .35));
    const e = late < .5 ? 4 * late ** 3 : 1 - (-2 * late + 2) ** 3 / 2, dx = far * drape * e * (1 - .06 * Math.sin(v * 5.5));
    halves.forEach((h, i) => c.drawImage(h, 0, Math.round((UP + y) * DPR), h.width, 1, (i ? dx : -dx) - W / 2, y, W * 2, px));
  }
};

const fan = mob
  ? [['10', -62, 262, 190, 1951], ['14', 262, 262, 190, 1873], ['11', 10, 232, 215, 1839], ['13', 165, 232, 215, 1839], ['14', 76, 196, 262, 1873]]
  : [['10', -6, 262, 262, 1951], ['12', 612, 262, 262, 1951], ['11', 124, 218, 300, 1839], ['13', 448, 218, 300, 1839], ['14', 258, 168, 356, 1873]];
section('esh', `<div class="grid"></div><div class="glow"></div>
  ${fan.map(([n, x, y, w]) => img(`${S}esh/${n}-screen-phone.webp`, x, y, w)).join('')}
  <div class="copy"><h2>Esports Heroes</h2><p>I owned the design system and the product UI, from the first concept to the build in Unity.</p><p class="m">Legendary Play, iOS and Android</p></div>`);

const HDR = [31, 32, 33, 34, 35, 36];
const hdr = mob ? [14, 226, 362] : [250, 240, 562];
section('rivals', `<img src="${S}rivals/baked-01-cover.webp" style="left:0;top:0;width:100%;height:100%;object-fit:cover">
  ${mob ? img(`${S}rivals/14-screen-phone.webp`, 45, 176, 330) : img(`${S}rivals/14-screen-phone.webp`, 404, 20, 420) }
  <div class="copy"><h2>RIVALS</h2><p>One match header that changes with every phase of play, and a shared icon system.</p><p class="m">Legendary Play, in a team of three designers</p></div>
  <div class="hdr" style="left:${hdr[0]}px;top:${hdr[1]}px;width:${hdr[2]}px;height:${hdr[2] * 241 / 917}px">${HDR.map((n) => `<img data-h="${n}" src="${S}rivals/${n}-${n === 33 ? 'header-winchance' : 'match-header'}.webp" style="position:absolute;inset:0">`).join('')}</div>`);

const pan = mob ? [[20, 226, 214], [156, 262, 214]] : [[398, 40, 252], [560, 84, 252]];
section('figbridge', `<div class="panel" style="left:${pan[0][0]}px;top:${pan[0][1]}px;width:${pan[0][2]}px"><img src="${S}figbridge/04-review.webp"></div>
  <div class="panel" style="left:${pan[1][0]}px;top:${pan[1][1]}px;width:${pan[1][2]}px"><img src="${S}figbridge/07-export-done.webp"></div>
  <div class="copy"><h2>FigBridge</h2><p>My own tool. Export a frame from Figma, and Unity gets a screen you can edit. I design it and build it with AI assistance and engineering review.</p><p class="m">Motazedi Labs, alpha with designers</p></div>`);

const cars = mob
  ? [['14-iphone-18', -160, 200, 340], ['13-iphone-17', 232, 200, 340], ['26-frame-6', -18, 160, 440]]
  : [['14-iphone-18', -80, 196, 440], ['12-iphone-18', 500, 196, 440], ['26-frame-6', 138, 156, 590]];
section('cutoff', `<img src="${S}cutoff/baked-01-cover.webp" style="left:0;top:0;width:100%;height:100%;object-fit:cover;opacity:.75"><div style="inset:0;background:linear-gradient(#140a0ce0,#140a0c00 58%)"></div>
  ${cars.map(([n, x, y, w]) => img(`${S}cutoff/${n}.webp`, x, y, w)).join('')}
  <div class="copy"><h2>CUTOFF</h2><p>All UI and visual assets for an open‑world racer, from the garage to the race controls.</p><p class="m">Game Logic, 2018 to 2019</p></div>`);

const hl = (t, c, r) => `<span class="hl" style="--chip:var(--${c});--tilt:${r}deg">${t}</span>`;
section('tools', `<svg class="hairs" width="${W}" height="420"><g filter="url(#dry)">${strands(mob ? 9 : 18, W, 420, 77)}</g></svg>
  <h2>I design in ${hl('Figma', 'candy', -1.5)}, animate in ${hl('After Effects', 'sky', 1)} and ${hl('Spine', 'peach', -1.2)}, build in ${hl('Unity', 'leaf', 1.4)}, and prototype in ${hl('Unreal', 'sun', -1)}.</h2>`);

section('clay', mob
  ? `<div style="left:0;top:0;width:390px;height:360px;overflow:hidden">${img(U + 'work/traditional-art-02.webp', -410, -10, 800)}</div><div style="inset:0;background:linear-gradient(transparent 50%,#050404 68%)"></div><div class="copy"><h2>I trained in fine art.</h2><p>I hold a BA in painting from the Florence Academy of Fine Arts, and I sculpt.</p></div>`
  : `<div style="left:0;top:0;width:480px;height:380px;overflow:hidden">${img(U + 'work/traditional-art-02.webp', -432, -8, 860)}</div><div style="inset:0;background:linear-gradient(90deg,transparent 42%,#050404 56%)"></div><div class="copy"><h2>I trained in fine art.</h2><p>I hold a BA in painting from the Florence Academy of Fine Arts, and I sculpt.</p></div>`);

// ---- outro: the beard runs out into curls on cream
const H9 = mob ? 560 : 470;
const BH = mob ? 640 : 800, BX = mob ? 195 : 602, BY = mob ? -300 : -380; // the hero's own portrait: only its beard is in frame
const tip = mob
  ? 'M 430 40 C 360 44, 320 60, 306 130 L 94 130 C 84 70, 40 48, -40 44'
  : 'M 920 60 C 830 62, 772 84, 742 170 L 492 170 C 470 84, 250 66, -60 56';
section('outro', `<div style="left:0;top:0;width:100%;height:100%"><img src="${U}portrait.webp" style="position:absolute;height:${BH}px;left:${BX - (BH * 742 / 1268) / 2}px;top:${BY}px;clip-path:inset(${mob ? 55 : 55}% 0 0 0)"></div>
  <svg width="${W}" height="${H9}" style="left:0;top:0">
  <defs><linearGradient id="g9" x1="0" y1="0" x2="0" y2="200" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#050404"/><stop offset=".6" stop-color="#1a1313"/><stop offset="1" stop-color="#1c1515"/></linearGradient></defs>
  <g filter="url(#dry)" fill="url(#g9)" stroke="#1c1515"><g stroke="none"><path d="${tip} L -60 -60 L ${W + 60} -60 Z"/>${lobes(tip, { r: mob ? [20, 34] : [34, 58], seed: 9 })}</g></g></svg>
  <div class="copy on-paper"><h2>Have a game or a role in mind?</h2><p>I’d love to hear about it.</p></div>`);
section('links', `<div class="pill a on-paper">${mob ? 'LinkedIn' : 'Find me on LinkedIn'}</div><div class="pill b on-paper">Behance</div>`);

// ---- time. The page is still; only the head turn, the blink and the match header move.
window.setPupils = (l, r) => { for (const [k, v] of [['L', l], ['R', r]]) { $('#lid' + k).setAttribute('transform', `translate(${v})`); $('#lash' + k).setAttribute('transform', `translate(${v})`); } };
window.hero = ({ view = 'front', rot = 0, y = 0, sx = 1, blink = false }) => {
  document.querySelectorAll('#hero [data-v]').forEach((e) => { e.style.display = e.dataset.v === view || (e.dataset.v === 'lids' && blink) ? 'block' : 'none'; });
  if (mane[view]) { const c = $('#mane').getContext('2d'); c.clearRect(0, 0, W, H0); c.drawImage(mane[view], 0, 0, W, H0); }
  $('.fig').style.transform = `translateY(${y}px) rotate(${rot}deg) scaleX(${sx})`;
};
window.header = (a, b = a, k = 0) => document.querySelectorAll('[data-h]').forEach((e, i) => { e.style.opacity = i === b && k > 0 ? k : i === a ? 1 : 0; e.style.zIndex = i === b ? 2 : 1; });
setPupils([276, 336], [463, 336]); hero({}); header(0);
