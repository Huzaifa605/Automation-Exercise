class RegistrationPage {

  signupName() {
    return cy.get('[data-qa="signup-name"]')
  }
  signupEmail() {
    return cy.get('[data-qa="signup-email"]')
  }
  signupButton() {
    return cy.get('[data-qa="signup-button"]')
  }
  titleMr() {
    return cy.get('#id_gender1')
  }

  password() {
    return cy.get('#password')
  }

  day() {
    return cy.get('#days')
  }

  month() {
    return cy.get('#months')
  }

  year() {
    return cy.get('#years')
  }

  firstName() {
    return cy.get('#first_name')
  }

  lastName() {
    return cy.get('#last_name')
  }

  company() {
    return cy.get('#company')
  }

  address1() {
    return cy.get('#address1')
  }

  address2() {
    return cy.get('#address2')
  }

  country() {
    return cy.get('#country')
  }

  state() {
    return cy.get('#state')
  }

  city() {
    return cy.get('#city')
  }

  zipcode() {
    return cy.get('#zipcode')
  }

  mobileNumber() {
    return cy.get('#mobile_number')
  }

  createAccountButton() {
    return cy.get('button[data-qa="create-account"]')
  }

  fillRegistrationForm(user) {
    this.titleMr().check()
    this.password().type(user.password)

    this.day().select(user.dob.day)
    this.month().select(user.dob.month)
    this.year().select(user.dob.year)
    this.firstName().type(user.firstName)
    this.lastName().type(user.lastName)
    this.company().type(user.company)
    this.address1().type(user.address1)
    this.address2().type(user.address2)
    this.country().select(user.country)
    this.state().type(user.state)
    this.city().type(user.city)
    this.zipcode().type(user.zipcode)
    this.mobileNumber().type(user.mobile)

    this.createAccountButton().click()
  }
}

export default new RegistrationPage()
