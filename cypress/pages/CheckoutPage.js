const CheckoutPage = {
  deliveryAddress: () => cy.get('#address_delivery'),
  comment: () => cy.get('textarea[name="message"]'),
  placeOrderButton: () => cy.get('a[href="/payment"]'),
}

export default CheckoutPage
