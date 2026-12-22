import { defineConfig, devices } from '@playwright/test';

const PORT = 3100;

/**
 * End-to-end tests run against a production build (closest to what visitors get).
 * Viewports 360 / 768 / 1440 are covered per page in later steps.
 */
export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
    // Scroll reveals and entrances would otherwise race the checks; visitors who ask for less
    // motion get the same finished page.
    contextOptions: { reducedMotion: 'reduce' },
    // Visitors who already answered the cookie notice, so it never covers what a test clicks.
    // The cookie notice tests start from an empty storage instead (tests/e2e/layout.spec.ts).
    storageState: {
      cookies: [],
      origins: [
        {
          origin: `http://localhost:${PORT}`,
          localStorage: [
            {
              name: 'riva:consent:v1',
              value: JSON.stringify({ choice: 'refused', date: '2026-12-06T00:00:00.000Z' }),
            },
          ],
        },
      ],
    },
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: `npm run build && npm run start -- --port ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 240_000,
  },
});
