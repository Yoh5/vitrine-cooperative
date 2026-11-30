import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: 'test/e2e',
  timeout: 60_000,
  use: { channel: 'msedge', baseURL: 'http://localhost:4321', viewport: { width: 390, height: 844 } },
  webServer: { command: 'npx astro build && npx astro preview --port 4321', url: 'http://localhost:4321/fr/', reuseExistingServer: false, timeout: 180_000 },
});
