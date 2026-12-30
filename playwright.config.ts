import { defineConfig, devices } from '@playwright/test';

// Tests run against the built site in out/ (npm run build first).
// They use the Chrome already installed on this computer, so no browser download is needed.
// To test a deployed copy instead: set BASE_URL, e.g. BASE_URL=https://next-preview.fixura.pages.dev npm test
const PORT = 3100;
const BASE_URL = process.env.BASE_URL;

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  reporter: 'list',
  use: { baseURL: BASE_URL || `http://localhost:${PORT}`, channel: 'chrome', reducedMotion: 'reduce' },
  webServer: BASE_URL ? undefined : { command: `npx serve out -l ${PORT} --no-clipboard`, port: PORT, reuseExistingServer: true },
  projects: [
    // The smallest phone and a phone held sideways: layout checks only.
    { name: 'small-phone', testMatch: 'layout.spec.ts', use: { ...devices['Desktop Chrome'], channel: 'chrome', viewport: { width: 320, height: 568 }, isMobile: true, hasTouch: true } },
    { name: 'landscape', testMatch: 'layout.spec.ts', use: { ...devices['Desktop Chrome'], channel: 'chrome', viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true } },
    { name: 'phone', use: { ...devices['Desktop Chrome'], channel: 'chrome', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
    { name: 'tablet', use: { ...devices['Desktop Chrome'], channel: 'chrome', viewport: { width: 768, height: 1024 }, isMobile: true, hasTouch: true } },
    { name: 'desktop', use: { ...devices['Desktop Chrome'], channel: 'chrome', viewport: { width: 1320, height: 900 } } },
  ],
});
