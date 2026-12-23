import 'cypress-mochawesome-reporter/register'
import './commands'

// Ignore errors thrown by blocked third-party ad scripts; anything else still fails the test.
Cypress.on('uncaught:exception', (err) => {
  if (/adsbygoogle|googletag|Script error/i.test(err.message)) {
    return false
  }
})
