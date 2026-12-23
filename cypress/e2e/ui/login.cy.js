import profile from '../../fixtures/user.json'
import { buildUser } from '../../support/utils/userFactory'
import Header from '../../pages/Header'
import LoginPage from '../../pages/LoginPage'

describe('Login and logout', () => {
  let user

  beforeEach(() => {
    user = buildUser(profile)
    cy.createUserViaApi(user)
    LoginPage.visit()
  })

  afterEach(() => {
    cy.deleteUserViaApi(user)
  })

  it('logs in with valid credentials and keeps the session after reload', () => {
    LoginPage.login(user)

    Header.loggedInAs().should('contain.text', user.name)
    cy.reload()
    Header.loggedInAs().should('contain.text', user.name)
  })

  it('rejects a wrong password', () => {
    LoginPage.login({ ...user, password: 'wrong-password' })

    LoginPage.loginError().should('be.visible')
    Header.loggedInAs().should('not.exist')
  })

  it('rejects an email that is not registered', () => {
    LoginPage.login({ ...user, email: `not.registered.${Date.now()}@example.com` })

    LoginPage.loginError().should('be.visible')
    Header.loggedInAs().should('not.exist')
  })

  it('logs out and returns to the login page', () => {
    LoginPage.login(user)
    Header.loggedInAs().should('be.visible')

    Header.logoutLink().click()

    cy.location('pathname').should('eq', '/login')
    Header.loggedInAs().should('not.exist')
    Header.signupLoginLink().should('be.visible')
  })
})
