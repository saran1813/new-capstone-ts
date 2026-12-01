import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout:30000,
  reporter: [['html', { open: 'never' }]],
  use: {
    baseURL: 'https://github.com',
    ...devices['Desktop Chrome'],
    headless: true,
    screenshot: 'on',
    video: 'on',
    trace: 'on'
  }
});
