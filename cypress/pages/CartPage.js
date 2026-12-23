const row = (id) => cy.get(`#product-${id}`)

const CartPage = {
  visit: () => cy.visit('/view_cart'),
  rows: () => cy.get('#cart_info_table tbody tr[id^="product-"]'),
  row,
  itemName: (id) => row(id).find('.cart_description h4 a'),
  itemPrice: (id) => row(id).find('.cart_price p'),
  itemQuantity: (id) => row(id).find('.cart_quantity button'),
  itemTotal: (id) => row(id).find('.cart_total_price'),
  removeButton: (id) => cy.get(`a.cart_quantity_delete[data-product-id="${id}"]`),
  emptyCartMessage: () => cy.get('#empty_cart'),
  proceedToCheckout: () => cy.contains('a.check_out', 'Proceed To Checkout'),
}

export default CartPage
