// Makes the app icons and the iOS startup images, and writes the startup <link> tags into index.html.
// Usage: node test/icons.mjs
import { browser, ROOT } from './lib.mjs';
import fs from 'fs'; import path from 'path'; import os from 'os';

const BOBO = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').match(/<svg class="blob"[\s\S]*?<\/svg>/)[0];
const germ = (x, y, r) => `<g transform="translate(${x} ${y})">${Array.from({ length: 9 }, (_, i) => { const a = i / 9 * Math.PI * 2; return `<circle cx="${Math.cos(a) * r * 1.12}" cy="${Math.sin(a) * r * 1.12}" r="${r * 0.2}" fill="#2fd1ad"/>`; }).join('')}
  <circle r="${r}" fill="#25c7a5"/><circle cx="${-r * 0.35}" cy="${-r * 0.1}" r="${r * 0.28}" fill="#fff"/><circle cx="${r * 0.35}" cy="${-r * 0.1}" r="${r * 0.28}" fill="#fff"/>
  <circle cx="${-r * 0.3}" cy="${-r * 0.05}" r="${r * 0.14}" fill="#16121f"/><circle cx="${r * 0.3}" cy="${-r * 0.05}" r="${r * 0.14}" fill="#16121f"/></g>`;
const ICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fcfff"/><stop offset="1" stop-color="#c8edff"/></linearGradient>
  <linearGradient id="sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f5c97f"/><stop offset="1" stop-color="#e19f4f"/></linearGradient></defs>
  <rect width="512" height="512" fill="url(#sky)"/>
  <path d="M0 196 Q128 170 256 190 T512 180 V512 H0Z" fill="url(#sand)"/>
  <path d="M244 150 C240 230 250 300 300 380 S330 470 330 512 H200 C200 470 180 430 160 380 S170 230 180 150Z" fill="#5b3a22"/>
  ${[[60, 260, 5], [420, 300, 6], [470, 420, 4], [90, 440, 6], [380, 470, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#c98448"/>`).join('')}
  ${germ(372, 396, 34)}
  <svg x="76" y="90" width="330" height="330" viewBox="0 0 100 100">${BOBO.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</svg>
</svg>`;

// iOS picks a startup image by device size in points and pixel ratio
const PHONES = [[440, 956, 3], [430, 932, 3], [420, 912, 3], [402, 874, 3], [393, 852, 3], [390, 844, 3], [428, 926, 3], [414, 896, 3], [414, 896, 2], [375, 812, 3], [375, 667, 2]];
const PADS = [[1032, 1376, 2], [1024, 1366, 2], [834, 1210, 2], [834, 1194, 2], [820, 1180, 2], [834, 1112, 2], [810, 1080, 2], [768, 1024, 2], [744, 1133, 2]];

const out = path.join(ROOT, 'icons'); fs.mkdirSync(out, { recursive: true });
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hb-icons-'));
const b = await browser();
{ // icons
  const p = await b.newPage({ viewport: { width: 512, height: 512 } });
  await p.setContent(`<body style="margin:0">${ICON}</body>`);
  await p.screenshot({ path: path.join(out, 'icon-512.png') });
  for (const [s, name] of [[192, 'icon-192.png'], [180, 'apple-touch-icon.png']]) {
    await p.setViewportSize({ width: s, height: s }); await p.setContent(`<body style="margin:0">${ICON.replace('width="512" height="512"', `width="${s}" height="${s}"`)}</body>`);
    await p.screenshot({ path: path.join(out, name) });
  }
  await p.close();
}
const tags = [];
const shoot = async (w, h, d, land) => {
  const [vw, vh] = land ? [h, w] : [w, h], name = `start-${vw}x${vh}${d === 2 && w < 700 ? '@2' : ''}.png`;
  const ctx = await b.newContext({ viewport: { width: vw, height: vh }, deviceScaleFactor: d });
  const p = await ctx.newPage();
  // load the real page but not its script, so the splash stays up
  await p.route('**/*', r => { const u = new URL(r.request().url()); if (u.pathname.endsWith('game.js')) return r.abort(); const f = path.join(ROOT, decodeURIComponent(u.pathname === '/' ? 'index.html' : u.pathname)); return fs.existsSync(f) ? r.fulfill({ path: f }) : r.abort(); });
  await p.goto('http://game.test/'); await p.waitForTimeout(400);
  const raw = path.join(tmp, name); await p.screenshot({ path: raw }); await ctx.close();
  fs.copyFileSync(raw, path.join(out, name)); // the splash gradient is vertical, so rows repeat and PNG stays small
  tags.push(`<link rel="apple-touch-startup-image" media="(device-width:${w}px) and (device-height:${h}px) and (-webkit-device-pixel-ratio:${d}) and (orientation:${land ? 'landscape' : 'portrait'})" href="icons/${name}">`);
};
for (const [w, h, d] of PHONES) await shoot(w, h, d, false);
for (const [w, h, d] of PADS) { await shoot(w, h, d, false); await shoot(w, h, d, true); }
await b.close();
const html = path.join(ROOT, 'index.html'), src = fs.readFileSync(html, 'utf8');
fs.writeFileSync(html, src.replace(/<!--START-IMAGES-->[\s\S]*?<!--\/START-IMAGES-->|<!--START-IMAGES-->/, `<!--START-IMAGES-->\n${tags.join('\n')}\n<!--/START-IMAGES-->`));
console.log(`${tags.length} startup images, 3 icons`);
