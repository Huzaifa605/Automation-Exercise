class LoginPage {

  emailInput() {
    return cy.get('[data-qa="login-email"]')
  }

  passwordInput() {
    return cy.get('[data-qa="login-password"]')
  }

  loginButton() {
    return cy.get('[data-qa="login-button"]')
  }

  logoutButton() {
    return cy.get('a[href="/logout"]')
  }

  loggedInUsername(userName) {
    return cy.contains(userName)
  }

  loginErrorMessage() {
    return cy.contains('Your email or password is incorrect')
  }

  errorMessage() {
    return cy.get('.error')
  }

  fillLoginFormAndSubmit(user) {
    this.emailInput().type(user.email)
    this.passwordInput().type(user.password)
    this.loginButton().click()
  }

}

export default new LoginPage()
