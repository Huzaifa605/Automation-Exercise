import RegistrationPage from '../../pages/RegistrationPage'
import { generateUserData } from '../../support/dataGenerator'

describe('User Registration Flow', () => {

  beforeEach(() => {
    cy.visit('/login')
  })

  it('Scenario 1 & 2: Register new user with random data via UI', () => {

    const user = generateUserData()

    cy.intercept('POST', '/signup').as('signupApi')

    cy.registerUser(user)

    cy.wait('@signupApi').then(({ response }) => {
      expect(response.statusCode).to.eq(200)
    })

    RegistrationPage.fillRegistrationForm(user)

    cy.contains('Account Created!').should('be.visible')
    cy.contains('Continue').click()

    cy.contains(`Logged in as ${user.name}`).should('be.visible')
  })

  it('Scenario 5: Negative registration - existing email', () => {

    cy.fixture('user').then((data) => {
      cy.intercept('POST', '/signup').as('signupApi')

      cy.registerUser(data.existingUser)

      cy.contains('Email Address already exist!').should('be.visible')
    })
  })

  it('Scenario 5: Negative registration - missing required fields', () => {

    cy.intercept('POST', '/api/signup').as('signupApi')

    RegistrationPage.signupButton().click()

    cy.url().should('include', '/login')
  })
})
