const titleIds = { Mr: '#id_gender1', Mrs: '#id_gender2' }

const SignupPage = {
  heading: () => cy.contains('h2', 'Enter Account Information'),
  title: (title) => cy.get(titleIds[title]),
  password: () => cy.get('[data-qa="password"]'),
  day: () => cy.get('[data-qa="days"]'),
  month: () => cy.get('[data-qa="months"]'),
  year: () => cy.get('[data-qa="years"]'),
  firstName: () => cy.get('[data-qa="first_name"]'),
  lastName: () => cy.get('[data-qa="last_name"]'),
  company: () => cy.get('[data-qa="company"]'),
  address1: () => cy.get('[data-qa="address"]'),
  address2: () => cy.get('[data-qa="address2"]'),
  country: () => cy.get('[data-qa="country"]'),
  state: () => cy.get('[data-qa="state"]'),
  city: () => cy.get('[data-qa="city"]'),
  zipcode: () => cy.get('[data-qa="zipcode"]'),
  mobile: () => cy.get('[data-qa="mobile_number"]'),
  createAccountButton: () => cy.get('[data-qa="create-account"]'),

  fillAccountInfo(user) {
    this.title(user.title).check()
    this.password().type(user.password, { log: false })
    this.day().select(user.birth.day)
    this.month().select(user.birth.month)
    this.year().select(user.birth.year)
    this.firstName().type(user.firstName)
    this.lastName().type(user.lastName)
    this.company().type(user.company)
    this.address1().type(user.address1)
    this.address2().type(user.address2)
    this.country().select(user.country)
    this.state().type(user.state)
    this.city().type(user.city)
    this.zipcode().type(user.zipcode)
    this.mobile().type(user.mobile)
  },

  submit() {
    this.createAccountButton().click()
  },
}

export default SignupPage
