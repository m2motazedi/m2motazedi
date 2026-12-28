// node render.mjs [desk|mob] [board ...]  ->  ../assets/*.webp (desktop) and ../assets/m-*.webp (phone)
// Desktop and phone render side by side. Name boards to redo only those: node render.mjs mob hero
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { mkdirSync, statSync } from 'node:fs';

const OUT = path.resolve('../assets');
mkdirSync(OUT, { recursive: true });
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const Q = { quality: 90, alphaQuality: 100, smartSubsample: true, effort: 4 };
const ease = (t) => 1 - (1 - t) ** 3;

// head turn: [state, ms]. Hard cel swaps, with a small lean before and a settle after.
function turn() {
  const f = [];
  const tween = (view, from, to, n) => { for (let i = 1; i <= n; i++) { const k = ease(i / n); f.push([{ view, rot: from[0] + (to[0] - from[0]) * k, y: from[1] + (to[1] - from[1]) * k }, 40]); } };
  const hold = (view, ms, blink) => f.push([{ view, blink }, ms]);
  hold('side', 1100); tween('side', [0, 0], [-1.6, 3], 5);
  tween('profile', [1.4, 0], [.6, -2], 3);
  tween('front', [1.8, -4], [0, 0], 8);
  hold('front', 1500); hold('front', 120, true); hold('front', 2600); hold('front', 110, true); hold('front', 130); hold('front', 110, true); hold('front', 2400);
  tween('front', [0, 0], [1.4, 3], 5);
  tween('profile', [-1, 0], [-.4, -2], 3);
  tween('side', [-1.6, -4], [0, 0], 8);
  return f;
}
const states = () => { const f = []; for (let i = 0; i < 6; i++) { f.push([[i], 1500]); for (const k of [.2, .48, .72, .88, .96]) f.push([[i, (i + 1) % 6, k], 40]); } return f; };

const part = () => [[0, 700], ...Array.from({ length: 34 }, (_, i) => [(i + 1) / 34, 40])];

const args = process.argv.slice(2);
const sizes = args.includes('desk') ? [false] : args.includes('mob') ? [true] : [false, true];
const only = args.filter((a) => a !== 'desk' && a !== 'mob');
const want = (id) => !only.length || only.includes(id);
// one browser per size: a second tab in the same browser counts as background and stalls
await Promise.all(sizes.map(async (mob) => {
  const browser = await puppeteer.launch({ executablePath: CHROME, args: ['--allow-file-access-from-files', '--disable-lcd-text'] });
  const page = await browser.newPage();
  page.on('pageerror', (e) => { throw e; });
  // every board height is even, so both scales land on whole pixels and the seams stay invisible
  await page.setViewport({ width: mob ? 390 : 846, height: 900, deviceScaleFactor: mob ? 2.5 : 2 });
  await page.goto(pathToFileURL(path.resolve('art.html')).href + (mob ? '?mob' : ''), { waitUntil: 'networkidle0' });
  await page.evaluate(() => Promise.all([document.fonts.ready, window.ready]));
  const pre = mob ? 'm-' : '';
  const grab = async (id) => Buffer.from(await (await page.$('#' + id)).screenshot({ omitBackground: true }));
  const save = async (name, img, opt = {}) => { const file = path.join(OUT, pre + name + '.webp'); const i = await img.webp({ ...Q, ...opt }).toFile(file); console.log(pre + name, i.width + 'x' + (i.pageHeight || i.height), (statSync(file).size / 1024).toFixed(0) + ' KB'); };
  const film = async (name, id, frames, set, loop = 0) => {
    const shots = [];
    for (const [st] of frames) { await page.evaluate(set, st); shots.push(await grab(id)); }
    await save(name, sharp(shots, { join: { animated: true } }), { delay: frames.map((x) => x[1]), loop, quality: 84 });
  };
  if (want('hero')) await save('hero-still', sharp(await grab('hero')));
  if (want('hero')) await film('hero', 'hero', turn(), (s) => window.hero(s));
  if (want('rivals')) await save('rivals-still', sharp(await grab('rivals')));
  if (want('rivals')) await film('rivals', 'rivals', states(), (s) => window.header(...s));
  if (want('metacore')) await save('metacore-still', sharp(await grab('metacore')));
  if (want('metacore')) await film('metacore', 'metacore', part(), (t) => window.curtain(t), 1); // plays once and stays open
  for (const id of ['esh', 'figbridge', 'cutoff', 'tools', 'clay', 'outro'].filter(want)) await save(id, sharp(await grab(id)));
  if (want('links')) {
  const links = await grab('links'); const m = await sharp(links).metadata(); const third = Math.round(m.width / 3);
  await save('linkedin', sharp(links).extract({ left: 0, top: 0, width: third, height: m.height }));
  await save('behance', sharp(links).extract({ left: third, top: 0, width: m.width - third, height: m.height }));
  }
  await browser.close();
}));
