import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  testDir: './tests',

  use: {
    headless: false,
    video: 'on',
    screenshot: 'only-on-failure',
    trace: 'on',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    }
  ],

});