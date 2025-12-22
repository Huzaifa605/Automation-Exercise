class CartPage {


  cartLink() {
    return cy.get('.navbar-nav').find('a[href="/view_cart"]')
  }

  cartItems() {
    return cy.get('.cart_product')
  }
  deleteCartItem() {
    return cy.get('.cart_delete')
  }

  cartItemName() {
    return cy.get('.cart_description') 
  }

  deleteFirstItem() {
    return  cy.get('.cart_quantity_delete').first().click({ force: true })
  }
  cartItemPrice() {
    return cy.get('.cart_price')
  }

  removeItemButton(cartItem) {
    return cy.wrap(cartItem).find('.remove-item')
  }

  emptyCartMessage() {
    return cy.contains('Your cart is empty')
  }

}

export default new CartPage()
