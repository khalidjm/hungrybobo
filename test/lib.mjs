// Shared test setup: headless Chromium (with WebGL on Metal) serving the project folder at http://game.test/
import { createRequire } from 'module'; import { execSync } from 'child_process'; import fs from 'fs'; import os from 'os'; import path from 'path'; import { fileURLToPath } from 'url';
export const { chromium } = createRequire(os.homedir() + '/.claude/skills/teardown/package.json')('playwright');
export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const SIZES = { ipad: [820, 1180, 2], ipadL: [1180, 820, 2], iphone: [402, 874, 3], ipadPro: [1032, 1376, 2], se: [375, 667, 2], miniL: [1133, 744, 2] };
export async function browser() {
  execSync('npm run build', { cwd: ROOT, stdio: 'ignore' }); // test the code in src/, never a stale js/game.js
  return chromium.launch({ args: ['--use-angle=metal', '--ignore-gpu-blocklist', '--enable-webgl'] }); }
export async function open(b, size = 'ipad', query = '?test', errors = []) {
  const [w, h, s] = SIZES[size];
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: s, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  const p = await ctx.newPage();
  p.on('pageerror', e => errors.push('pageerror ' + e.message));
  p.on('console', m => { if (/error|warn/i.test(m.type())) errors.push(m.type() + ' ' + m.text().slice(0, 1500)); });
  await p.route('**/*', r => { const u = new URL(r.request().url()), f = path.join(ROOT, decodeURIComponent(u.pathname === '/' ? 'index.html' : u.pathname)); return u.host === 'game.test' && fs.existsSync(f) ? r.fulfill({ path: f }) : r.abort(); });
  await p.goto('http://game.test/' + query); await p.waitForTimeout(1200);
  return p;
}
