// Every README board, laid out in CSS pixels at GitHub's own column width (846) and at phone width (390).
const U = '../../Portfolio/public/uploads/';
const S = U + 'slides/';
const mob = new URLSearchParams(location.search).has('mob');
if (mob) document.body.classList.add('mob');
const W = mob ? 390 : 846;
const img = (src, x, y, w, extra = '') => `<img src="${src}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;${extra}">`;
const $ = (q) => document.querySelector(q);
const section = (id, html) => document.body.insertAdjacentHTML('beforeend', `<section class="s" id="${id}">${html}</section>`);

const rnd = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
const DEFS = `<defs>
  <filter id="dry" color-interpolation-filters="sRGB" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="7" xChannelSelector="R" yChannelSelector="G"/></filter>
</defs>`;
const strands = (n, w, h, seed, col = '#93867e') => { const R = rnd(seed); let o = ''; for (let i = 0; i < n; i++) { const x = R() * w, a = 10 + R() * 26; let d = `M${x} -20`; let px = x; for (let y = 0; y < h + 60; y += 70) { const s = (y / 70) % 2 ? 1 : -1; px = x + s * a * .3; d += ` Q ${x + s * a * 1.6} ${y + 15} ${px} ${y + 50}`; } o += `<path d="${d}" fill="none" stroke="${col}" stroke-opacity="${.05 + R() * .1}" stroke-width="${1.5 + R() * 4}" stroke-linecap="round"/>`; } return o; };

// ---- the way in. The portrait is one whole painting: its beard hangs over the edge of the paper into the dark
// section below. Both live in one board, so nothing in the beard is ever cut, joined or invented.
const EDGE = mob ? 724 : 580; // where the paper stops
const FH = mob ? 640 : 800, FX = mob ? 195 : 602, FY = mob ? 300 : 30; // figure height, centre x, top
const view = (n, f, ar, dx) => `<img data-v="${n}" src="${U + f}" style="left:${-(FH * ar) / 2 + dx}px">`;
section('hero', `<div class="dark" style="left:0;right:0;top:${EDGE}px;bottom:0"></div>
  <div class="copy on-paper"><p class="who">Momo Motazedi</p>
    <h1>Interfaces that make sense and feel alive.</h1>
    <p>I’m a senior UI/UX designer at Metacore in Berlin. I design game interfaces and build the tools that bring them into Unity.</p></div>
  <svg width="0" height="0">${DEFS}</svg>
  <div class="fig" style="position:absolute;left:${FX}px;top:${FY}px;height:${FH}px;width:0">
    ${view('front', 'portrait.webp', 742 / 1268, 0)}${view('profile', 'profile.webp', 544 / 1000, FH * -.012)}${view('side', 'side.webp', 570 / 1000, FH * -.03)}
    <svg data-v="lids" width="10" height="10" style="position:absolute;left:${-(FH * 742 / 1268) / 2}px;top:0;overflow:visible"><g transform="scale(${FH / 1268})">
      <g filter="url(#dry)"><ellipse cx="0" cy="0" rx="31" ry="54" fill="#f8b07a" id="lidL"/><ellipse cx="0" cy="0" rx="31" ry="54" fill="#f8b07a" id="lidR"/></g>
      <g fill="none" stroke="#1b1414" stroke-width="13" stroke-linecap="round" filter="url(#dry)"><path id="lashL" d="M-26 0 Q 0 16 26 0"/><path id="lashR" d="M-26 0 Q 0 16 26 0"/></g></g></svg>
  </div>
  <div class="copy lead"><h2>Around <span class="hl" style="--chip:var(--sun)">90%</span> of daily players turned on Auto‑Merge.</h2>
  <p>I led UX for this Merge Mansion feature, from wireframes to release, and it won Metacore’s internal Act of the Year. I also rebuilt the game’s design system into one library of components and tokens.</p>
  <p class="m">Metacore, senior UI/UX designer, 2024 to today</p></div>`);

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
  : `<div style="left:0;top:0;width:480px;height:380px;overflow:hidden">${img(U + 'work/traditional-art-02.webp', -432, -8, 860)}</div><div style="inset:0;background:linear-gradient(transparent 74%,#050404 98%),linear-gradient(90deg,transparent 42%,#050404 56%)"></div><div class="copy"><h2>I trained in fine art.</h2><p>I hold a BA in painting from the Florence Academy of Fine Arts, and I sculpt.</p></div>`);

// ---- the way out: the same beard comes out of the dark, back onto paper. It starts black at the edge and warms to its own tone
const OUT = mob ? 76 : 84, BY = mob ? -308 : -396; // paper edge; portrait top
const beard = (css) => `<img src="${U}portrait.webp" style="position:absolute;height:${FH}px;left:${FX - (FH * 742 / 1268) / 2}px;top:${BY - OUT}px;${css}">`;
section('outro', `<div style="left:0;right:0;top:0;height:${OUT}px;background:#050404"></div>
  <div style="left:0;right:0;top:${OUT}px;bottom:0;overflow:hidden">${beard('filter:brightness(.18)')}<div style="position:absolute;inset:0;-webkit-mask:linear-gradient(transparent,#000 ${mob ? 80 : 100}px)">${beard('')}</div></div>
  <div class="copy on-paper"><h2>Have a game or a role in mind?</h2><p>I’d love to hear about it.</p></div>`);
section('links', `<div class="pill a on-paper">${mob ? 'LinkedIn' : 'Find me on LinkedIn'}</div><div class="pill b on-paper">Behance</div>`);

// ---- time. The page is still; only the head turn, the blink and the match header move.
window.setPupils = (l, r) => { for (const [k, v] of [['L', l], ['R', r]]) { $('#lid' + k).setAttribute('transform', `translate(${v})`); $('#lash' + k).setAttribute('transform', `translate(${v})`); } };
window.hero = ({ view = 'front', rot = 0, y = 0, sx = 1, blink = false }) => {
  document.querySelectorAll('#hero [data-v]').forEach((e) => { e.style.display = e.dataset.v === view || (e.dataset.v === 'lids' && blink) ? 'block' : 'none'; });
  $('.fig').style.transform = `translateY(${y}px) rotate(${rot}deg) scaleX(${sx})`;
};
window.header = (a, b = a, k = 0) => document.querySelectorAll('[data-h]').forEach((e, i) => { e.style.opacity = i === b && k > 0 ? k : i === a ? 1 : 0; e.style.zIndex = i === b ? 2 : 1; });
setPupils([276, 336], [463, 336]); hero({}); header(0);

window.ready = Promise.all([...document.images].map((i) => i.decode()));
