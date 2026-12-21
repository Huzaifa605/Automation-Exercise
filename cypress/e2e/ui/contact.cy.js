import contact from '../../fixtures/contact.json'
import ContactPage from '../../pages/ContactPage'

describe('Contact us', () => {
  it('submits the form with a file attachment', () => {
    ContactPage.visit()
    ContactPage.heading().should('be.visible')

    ContactPage.fill(contact)
    ContactPage.attach(contact.attachment)
    ContactPage.fileInput().should(($input) => {
      expect($input[0].files[0].name).to.eq('contact-attachment.txt')
    })
    ContactPage.submit()

    ContactPage.successMessage().should('be.visible')
  })
})
