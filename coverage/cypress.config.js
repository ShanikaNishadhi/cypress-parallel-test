const {defineConfig} = require('cypress');
module.exports = defineConfig({
  video: false,
  e2e: {
    baseUrl: 'http://localhost:4600',
    specPattern: 'coverage/specs/*.cy.js',
    supportFile: 'coverage/support.js',
    setupNodeEvents(on, config) { require('@cypress/code-coverage/task')(on, config); return config; },
  },
});
