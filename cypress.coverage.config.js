const {defineConfig} = require('cypress');
module.exports = defineConfig({
  video: false,
  e2e: {
    baseUrl: 'http://localhost:4600',
    specPattern: 'cov-demo/specs/*.cy.js',
    supportFile: 'cov-demo/support.js',
    setupNodeEvents(on, config) { require('@cypress/code-coverage/task')(on, config); return config; },
  },
});
