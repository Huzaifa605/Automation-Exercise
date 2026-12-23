const info = () => cy.get('.product-information')
const field = (label) => cy.contains('.product-information p', label)

const ProductDetailPage = {
  visit: (id) => cy.visit(`/product_details/${id}`),
  name: () => info().find('h2'),
  price: () => info().find('span span'),
  category: () => field('Category:'),
  availability: () => field('Availability:'),
  condition: () => field('Condition:'),
  brand: () => field('Brand:'),
  quantity: () => cy.get('#quantity'),
  addToCartButton: () => info().find('button.cart'),

  addToCart(quantity) {
    this.quantity().clear().type(String(quantity))
    this.addToCartButton().click()
    cy.get('#cartModal').should('be.visible')
  },
}

export default ProductDetailPage
