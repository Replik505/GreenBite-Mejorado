
 // @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,

  reporter: 'html',

  // Tiempo máximo por prueba: 120 segundos
  timeout: 120000,

  use: {
    baseURL: 'http://localhost:5173',

    // Mostrar el navegador
    headless: false,

    // Velocidad de ejecución
    launchOptions: {
      slowMo: 1500,
    },

    // Evidencias de las pruebas
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'on',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],

  // Iniciar GreenBite automáticamente
  webServer: {
    command: 'npm.cmd run dev -- --port 5173 --strictPort',
    url: 'http://localhost:5173',
    reuseExistingServer: !process.env.CI,
    timeout: 120000,
  },
});
