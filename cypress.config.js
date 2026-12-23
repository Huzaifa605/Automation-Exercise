const { defineConfig } = require('cypress')

module.exports = defineConfig({
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    reportDir: 'cypress/reports',
    reportPageTitle: 'Automation Exercise - Test Report',
    charts: true,
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false,
  },
  e2e: {
    setupNodeEvents(on) {
      require('cypress-mochawesome-reporter/plugin')(on)
    },
    baseUrl: 'https://automationexercise.com',
    specPattern: 'cypress/e2e/**/*.cy.js',
    viewportWidth: 1366,
    viewportHeight: 900,
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 60000,
    // One retry in CI absorbs network blips on a shared public site; failures still show in the report.
    retries: { runMode: 1, openMode: 0 },
    // Ad and analytics scripts slow the site down and can overlay the page, so they are blocked.
    blockHosts: [
      '*.googlesyndication.com',
      '*.doubleclick.net',
      '*.googleadservices.com',
      '*.google-analytics.com',
      '*.googletagmanager.com',
      '*.googletagservices.com',
      '*.adtrafficquality.google',
      'fundingchoicesmessages.google.com',
    ],
  },
})
