import { apiRequest, toAccountForm } from './utils/api'
import LoginPage from '../pages/LoginPage'
import Header from '../pages/Header'

Cypress.Commands.add('createUserViaApi', (user) => {
  apiRequest('POST', '/api/createAccount', toAccountForm(user)).then(({ json }) => {
    expect(json.responseCode, `create ${user.email}`).to.eq(201)
  })
})

// Cleanup: tolerant on purpose, the account may already be gone (e.g. deleted through the UI).
Cypress.Commands.add('deleteUserViaApi', (user) => {
  apiRequest('DELETE', '/api/deleteAccount', { email: user.email, password: user.password })
})

Cypress.Commands.add('loginViaUi', (user) => {
  LoginPage.visit()
  LoginPage.login(user)
  Header.loggedInAs().should('contain.text', user.name)
})
