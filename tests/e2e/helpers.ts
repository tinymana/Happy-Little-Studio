import fs from 'node:fs'; import type { Page } from '@playwright/test';
export const CHROME = process.env.CHROME || ['/opt/pw-browsers/chromium-1243/chrome-linux64/chrome'].find((p) => fs.existsSync(p));
export const ARGS = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--autoplay-policy=no-user-gesture-required'];
export async function boot(p: Page, url = '/play/') { await p.goto(url); await p.waitForSelector('.menu', { timeout: 60_000 }); await p.evaluate(() => { (window as any).hls.settings.easyColors = true; }); }
export const hls = <T>(p: Page, f: string) => p.evaluate(f) as Promise<T>;
