// Registers the service worker on a local server, goes offline, reloads, and checks the game still starts.
// Usage: node test/offline.mjs   (serves the project on http://localhost:8765, which browsers treat as secure)
import { chromium, ROOT } from './lib.mjs';
import { spawn } from 'child_process';
const srv = spawn('python3', ['-m', 'http.server', '8765', '--bind', '127.0.0.1'], { cwd: ROOT, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 800));
const b = await chromium.launch({ args: ['--use-angle=metal', '--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport: { width: 820, height: 1180 } }), p = await ctx.newPage(), errors = [];
p.on('pageerror', e => errors.push(e.message));
try {
  await p.goto('http://localhost:8765/');
  await p.evaluate(async () => { await navigator.serviceWorker.register('sw.js'); await navigator.serviceWorker.ready; });
  await p.waitForTimeout(800);
  const cached = await p.evaluate(async () => (await caches.keys()).join(','));
  srv.kill(); await ctx.setOffline(true);
  await p.reload(); await p.waitForTimeout(2500);
  const ok = await p.evaluate(() => !!document.querySelector('canvas') && document.fonts.check('20px Alexandria', 'بوبو'));
  console.log(`caches: ${cached}\noffline start: ${ok ? 'OK' : 'FAILED'}`, errors.length ? '\n' + errors.join('\n') : '');
  process.exitCode = ok && !errors.length ? 0 : 1;
} finally { srv.kill(); await b.close(); }
