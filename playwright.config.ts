import { defineConfig } from '@playwright/test';
import { ARGS, CHROME } from './tests/e2e/helpers';
export default defineConfig({
  testDir: 'tests/e2e', timeout: 240_000, workers: 1, reporter: 'list',
  use: { baseURL: 'http://127.0.0.1:4173', viewport: { width: 1100, height: 720 }, launchOptions: { executablePath: CHROME, args: ARGS }, permissions: ['microphone', 'camera'] },
  webServer: { command: 'npx vite build && npx vite preview --port 4173 --host 127.0.0.1', url: 'http://127.0.0.1:4173/', reuseExistingServer: true, timeout: 120_000 },
});
