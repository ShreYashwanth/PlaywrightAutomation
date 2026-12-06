const { defineConfig, devices } = require ('@playwright/test');
const environments = require('./config/config/environment');
const selectedEnvironment = process.env.TEST_ENV || 'qa';
module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [
    ['list'],
    ['html', { open: 'never' }]
  ],
  use: {
    baseURL: environments[selectedEnvironment].baseURL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    headless: true
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['DesktopChrome']}
    },
    {
      name: 'firefox',
      use: { ...devices['DesktopFirefox']}
    },
    {
      name: 'webkit',
      use: { ...devices['DesktopSafari']}
    }
  ]
});

