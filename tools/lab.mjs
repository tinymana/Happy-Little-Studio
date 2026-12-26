/** Run a script of brushwork in the paint lab and save pictures: node tools/lab.mjs script.js outPrefix */
import { chromium } from '@playwright/test'; import fs from 'node:fs';
const [, , script, out] = process.argv;
const b = await chromium.launch({ executablePath: process.env.CHROME || (fs.existsSync('/opt/pw-browsers/chromium-1243/chrome-linux64/chrome') ? '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' : undefined), args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage(); p.on('console', (m) => console.log(m.text())); p.on('pageerror', (e) => console.log('ERR', e.message));
await p.goto(process.env.LAB || 'http://127.0.0.1:5199/tools/lab.html'); await p.waitForFunction('window.ready', null, { timeout: 20000 });
const t = Date.now(); const r = await p.evaluate(fs.readFileSync(script, 'utf8'));
for (const [k, v] of Object.entries(r || {})) fs.writeFileSync(`${out}-${k}.jpg`, Buffer.from(v.split(',')[1], 'base64'));
console.log('done', Date.now() - t, 'ms'); await b.close();
