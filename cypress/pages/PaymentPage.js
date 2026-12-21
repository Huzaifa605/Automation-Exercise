const PaymentPage = {
  nameOnCard: () => cy.get('[data-qa="name-on-card"]'),
  cardNumber: () => cy.get('[data-qa="card-number"]'),
  cvc: () => cy.get('[data-qa="cvc"]'),
  expiryMonth: () => cy.get('[data-qa="expiry-month"]'),
  expiryYear: () => cy.get('[data-qa="expiry-year"]'),
  payButton: () => cy.get('[data-qa="pay-button"]'),
  orderPlaced: () => cy.get('[data-qa="order-placed"]'),

  pay(card) {
    this.nameOnCard().type(card.nameOnCard)
    this.cardNumber().type(card.number, { log: false })
    this.cvc().type(card.cvc, { log: false })
    this.expiryMonth().type(card.expiryMonth)
    this.expiryYear().type(card.expiryYear)
    this.payButton().click()
  },
}

export default PaymentPage
