// @ts-check
import { defineConfig } from '@playwright/test';

const frontendPort = 8080;
const appUrl = `http://localhost:${frontendPort}`;

export default defineConfig({
  reporter: 'list',
  workers: 1,
  timeout: 4000,
  testDir: './tests',
  use: {
    browserName: 'chromium',
    baseURL: appUrl,
  },
  webServer: {
    command: 'npm run server',
    reuseExistingServer: true,
    url: appUrl,
  },
});
