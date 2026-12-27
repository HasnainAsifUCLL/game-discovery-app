const { defineConfig } = require('cypress');

// Only for the unit tests: no baseUrl, so Cypress does not wait for the web server (`npm run web`).
module.exports = defineConfig({
  e2e: {
    specPattern: 'cypress/e2e/unit/*.cy.ts',
    supportFile: false,
  },
});
