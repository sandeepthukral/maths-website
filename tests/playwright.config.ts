import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: '.',
  fullyParallel: true,
  use: { ...devices['Desktop Chrome'], baseURL: 'http://localhost:8765' },
  webServer: {
    command: 'node generate_manifest.js && node server.js',
    cwd: '..',
    url: 'http://localhost:8765',
    reuseExistingServer: true
  }
});
