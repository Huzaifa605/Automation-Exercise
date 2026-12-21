import profile from '../../fixtures/user.json'
import { buildUser } from '../../support/utils/userFactory'
import Header from '../../pages/Header'
import LoginPage from '../../pages/LoginPage'
import SignupPage from '../../pages/SignupPage'
import AccountPage from '../../pages/AccountPage'

describe('Registration', () => {
  let user

  beforeEach(() => {
    user = buildUser(profile)
    LoginPage.visit()
  })

  // Safety net: removes the account if a test fails before deleting it.
  afterEach(() => {
    cy.deleteUserViaApi(user)
  })

  it('registers a new user and deletes the account', () => {
    LoginPage.startSignup(user)

    SignupPage.heading().should('be.visible')
    SignupPage.fillAccountInfo(user)
    SignupPage.submit()

    AccountPage.accountCreated().should('contain.text', 'Account Created!')
    AccountPage.continueButton().click()
    Header.loggedInAs().should('contain.text', user.name)

    Header.deleteAccountLink().click()
    AccountPage.accountDeleted().should('contain.text', 'Account Deleted!')
    AccountPage.continueButton().click()
    Header.loggedInAs().should('not.exist')
  })

  it('rejects signup with an email that is already registered', () => {
    cy.createUserViaApi(user)

    LoginPage.startSignup(user)

    LoginPage.signupError().should('be.visible')
    cy.location('pathname').should('eq', '/signup')
  })
})
