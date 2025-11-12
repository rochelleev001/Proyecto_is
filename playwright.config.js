// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests/specs', // Esto queda como está para compatibilidad
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
  },

  /* Configure projects for major browsers */
  projects: [
    // ==================== PROYECTOS POR TIPO DE PRUEBA ====================
    {
      name: 'functional',
      testDir: './tests/specs', // Donde están auth-flow.spec.js y example.spec.js
    },
    {
      name: 'performance',
      testDir: './tests/performance',
      timeout: 30000, // Más tiempo para pruebas de performance
    },
    {
      name: 'security', 
      testDir: './tests/security',
    },

    // ==================== PROYECTOS POR NAVEGADOR (opcional) ====================
    // Puedes comentar estas secciones si solo quieres usar Chromium para todas las pruebas
    {
      name: 'chromium-functional',
      testDir: './tests/specs',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox-functional',
      testDir: './tests/specs', 
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit-functional',
      testDir: './tests/specs',
      use: { ...devices['Desktop Safari'] },
    },
    
    // Configuración de navegadores para performance y security (solo Chromium para ser más rápido)
    {
      name: 'chromium-performance',
      testDir: './tests/performance',
      use: { ...devices['Desktop Chrome'] },
      timeout: 30000,
    },
    {
      name: 'chromium-security',
      testDir: './tests/security',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});