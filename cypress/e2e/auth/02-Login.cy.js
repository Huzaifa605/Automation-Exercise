/// <reference types="cypress" />

import LoginPage from '../../pages/LoginPage'

describe('User Login & Session Management', () => {

  beforeEach(() => {
    cy.visit('/login')
  })

  it('should login with valid credentials', () => {
    cy.fixture('user').then((user) => {
      cy.loginUser(user.existingUser)

      LoginPage.loggedInUsername(user.existingUser.name)
         .should('be.visible')
    })
  })

  it('should maintain login session after reload', () => {
    cy.fixture('user').then((user) => {
      cy.loginUser(user.existingUser)

      LoginPage.loggedInUsername(user.existingUser.name)
         .should('be.visible')

      cy.reload()

      LoginPage.loggedInUsername(user.existingUser.name)
         .should('be.visible')
    })
  })

  it('should logout user successfully', () => {
    cy.fixture('user').then((user) => {
      cy.loginUser(user.existingUser)

      LoginPage.loggedInUsername(user.existingUser.name)
         .should('be.visible')

      cy.logoutUser()

      LoginPage.loginButton()
        .should('be.visible')

      LoginPage.loggedInUsername(user.existingUser.name)
        .should('not.exist')
    })
  })

  it('should not login with invalid credentials', () => {
    cy.fixture('user').then((user) => {
      cy.loginUser(user.invalidUser)

      LoginPage.loginErrorMessage()
        .should('be.visible')
    })
  })

})
