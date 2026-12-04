import { defineConfig, devices } from '@playwright/test';

const url = 'http://127.0.0.1:3179';

export default defineConfig({
  testDir: './tests',
  use: { ...devices['Desktop Chrome'], baseURL: url },
  webServer: {
    command: 'node --import ./tests/mock-telegram.mjs node_modules/next/dist/bin/next ' +
      (process.env.CI ? 'start' : 'dev') + ' --hostname 127.0.0.1 --port 3179',
    url,
    timeout: 120_000,
  },
});
