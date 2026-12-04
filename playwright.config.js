// @ts-check
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30 * 1000,

  expect: {
    timeout: 5000,
  },

  reporter: 'html',

  use: {
    browserName: 'chromium',   // ✅ fixed typo
    headless: false,          // optional (for debugging)
    screenshot: 'on',
    //trace: 'retain-on-failure',
  },
});

