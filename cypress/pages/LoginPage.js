const LoginPage = {
  visit: () => cy.visit('/login'),

  // Login form
  loginEmail: () => cy.get('[data-qa="login-email"]'),
  loginPassword: () => cy.get('[data-qa="login-password"]'),
  loginButton: () => cy.get('[data-qa="login-button"]'),
  loginError: () => cy.contains('.login-form p', 'Your email or password is incorrect!'),

  // Signup form
  signupName: () => cy.get('[data-qa="signup-name"]'),
  signupEmail: () => cy.get('[data-qa="signup-email"]'),
  signupButton: () => cy.get('[data-qa="signup-button"]'),
  signupError: () => cy.contains('.signup-form p', 'Email Address already exist!'),

  login(user) {
    this.loginEmail().type(user.email)
    this.loginPassword().type(user.password, { log: false })
    this.loginButton().click()
  },

  startSignup(user) {
    this.signupName().type(user.name)
    this.signupEmail().type(user.email)
    this.signupButton().click()
  },
}

export default LoginPage
