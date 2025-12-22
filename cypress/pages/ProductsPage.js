class ProductsPage {

  loginButton() {
    return cy.get('.navbar-nav').children().eq(3)
  }

  productItems() {
    return cy.get('.single-products')
  }
  continueButton() {
    return cy.get('.close-modal')
  }

  productName(productElement) {
    return cy.wrap(productElement).find('.productinfo p.name')
  }

  productPrice(productElement) {
    return cy.wrap(productElement).find('.productinfo p.price')
  }

  addToCartButton(productElement) {
    return cy.wrap(productElement).find('.add-to-cart')
  }

  productByName(name) {
    return cy.get('.product').contains(name).parents('.product')
  }

  addProductToCartByName(name) {
    this.productByName(name).find('.add-to-cart').click()
  }

}

export default new ProductsPage()
