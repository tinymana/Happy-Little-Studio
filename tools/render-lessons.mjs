/** Paints all 30 lesson references with the real engine and saves every step. node tools/render-lessons.mjs [id,id] [outDir] */
import { chromium } from '@playwright/test'; import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path'; import { build } from 'vite';
const only = process.argv[2] && process.argv[2] !== 'all' ? process.argv[2].split(',') : null, out = process.argv[3] || 'public/assets/lessons';
fs.mkdirSync(out, { recursive: true });
const dir = fs.mkdtempSync('/tmp/lab-'); // bundle once so editing source files does not reload the page mid-painting
await build({ configFile: false, root: '.', base: './', logLevel: 'error', build: { outDir: dir, emptyOutDir: true, target: 'es2022', rollupOptions: { input: 'tools/lab.html' } } });
const srv = http.createServer((q, r) => { const f = path.join(dir, q.url.split('?')[0]); if (!fs.existsSync(f)) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': f.endsWith('.js') ? 'text/javascript' : 'text/html' }); r.end(fs.readFileSync(f)); }).listen(0);
const url = `http://127.0.0.1:${srv.address().port}/tools/lab.html`; const CH = '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome';
const b = await chromium.launch({ executablePath: process.env.CHROME || (fs.existsSync(CH) ? CH : undefined), args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const save = (n, d) => fs.writeFileSync(`${out}/${n}`, Buffer.from(d.split(',')[1], 'base64'));
try {
  const p = await b.newPage(); p.on('pageerror', (e) => console.log('ERR', e.message)); await p.goto(url); await p.waitForFunction('window.ready');
  for (const id of (await p.evaluate(() => LESSONS.map((l) => l.id))).filter((i) => !only || only.includes(i))) {
    const t = Date.now(), r = await p.evaluate(async (id) => { const l = LESSONS.find((x) => x.id === id), w = new PaintWorld(eng, 1536, 1152, 1, 1, 1), h = new Painter(w, l.seed), g = GROUNDS.find((x) => x.id === l.ground); w.prep(g.rgb, g.name, l.coat ? h.coat(l.coat, l.coat === 'liquidClear' ? 0.22 : 0.32) : undefined); const s = []; for (const st of l.steps) { st.paint(h); s.push(png(w, false, 'image/webp', 0.72, 0.3125)); await new Promise((r) => setTimeout(r)); } const full = png(w, false, 'image/webp', 0.84, 0.75); const n = w.strokes; w.dispose(); return { s, full, n }; }, id);
    r.s.forEach((d, i) => save(`${id}-${i + 1}.webp`, d)); save(`${id}.webp`, r.full); console.log(id, r.n, 'strokes', ((Date.now() - t) / 1000).toFixed(0) + 's');
  }
} finally { await b.close(); srv.close(); }
