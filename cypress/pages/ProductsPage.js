const card = (id) => cy.get(`.productinfo a.add-to-cart[data-product-id="${id}"]`).parent()

const ProductsPage = {
  visit: () => cy.visit('/products'),
  heading: () => cy.contains('h2.title', 'All Products'),
  productCards: () => cy.get('.features_items .product-image-wrapper'),
  productNames: () => cy.get('.features_items .productinfo p'),

  cardName: (id) => card(id).find('p'),
  cardPrice: (id) => card(id).find('h2'),

  cartModal: () => cy.get('#cartModal'),

  addToCart(id) {
    cy.get(`.productinfo a.add-to-cart[data-product-id="${id}"]`).click()
    this.cartModal().should('be.visible')
  },

  continueShopping() {
    cy.get('#cartModal .close-modal').click()
    this.cartModal().should('not.be.visible')
  },

  viewCartFromModal() {
    cy.get('#cartModal a[href="/view_cart"]').click()
  },
}

export default ProductsPage
