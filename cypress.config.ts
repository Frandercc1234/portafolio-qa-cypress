import { defineConfig } from 'cypress';

export default defineConfig({
  // En la raíz y no dentro de `e2e`: lo de `e2e` pisa a `--config` y la corrida móvil salía a 1440.
  viewportWidth: 1440,
  viewportHeight: 900,
  video: true,
  retries: { runMode: 1, openMode: 0 },
  e2e: {
    setupNodeEvents(on) {
      on('task', { log(m) { console.log(JSON.stringify(m)); return null; } });
    },
    baseUrl: 'https://frandercenteno.vercel.app',
    specPattern: 'cypress/e2e/**/*.cy.ts',
    supportFile: 'cypress/support/e2e.ts',
    screenshotOnRunFailure: true,
    defaultCommandTimeout: 8000,
  },
});
