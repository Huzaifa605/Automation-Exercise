const ContactPage = {
  visit: () => cy.visit('/contact_us'),
  heading: () => cy.contains('h2', 'Get In Touch'),
  name: () => cy.get('[data-qa="name"]'),
  email: () => cy.get('[data-qa="email"]'),
  subject: () => cy.get('[data-qa="subject"]'),
  message: () => cy.get('[data-qa="message"]'),
  fileInput: () => cy.get('input[name="upload_file"]'),
  submitButton: () => cy.get('[data-qa="submit-button"]'),
  successMessage: () =>
    cy.contains('.contact-form .status', 'Success! Your details have been submitted successfully.'),

  fill(contact) {
    this.name().type(contact.name)
    this.email().type(contact.email)
    this.subject().type(contact.subject)
    this.message().type(contact.message)
  },

  attach(filePath) {
    this.fileInput().selectFile(filePath)
  },

  // The site asks for confirmation with window.confirm; Cypress accepts it by default.
  submit() {
    this.submitButton().click()
  },
}

export default ContactPage
