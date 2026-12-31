const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:8081',
    viewportWidth: 1000,
    viewportHeight: 800,
    scrollBehavior: 'center',
    setupNodeEvents(on, config) {},
  },
});
