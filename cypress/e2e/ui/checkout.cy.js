import profile from '../../fixtures/user.json'
import checkout from '../../fixtures/checkout.json'
import { buildUser } from '../../support/utils/userFactory'
import ProductsPage from '../../pages/ProductsPage'
import CartPage from '../../pages/CartPage'
import CheckoutPage from '../../pages/CheckoutPage'
import PaymentPage from '../../pages/PaymentPage'

describe('Checkout', () => {
  let user

  beforeEach(() => {
    user = buildUser(profile)
    cy.createUserViaApi(user)
    cy.loginViaUi(user)
  })

  afterEach(() => {
    cy.deleteUserViaApi(user)
  })

  it('places an order as a logged-in user', () => {
    ProductsPage.visit()
    ProductsPage.addToCart(checkout.productId)
    ProductsPage.viewCartFromModal()
    CartPage.row(checkout.productId).should('be.visible')

    CartPage.proceedToCheckout().click()

    cy.location('pathname').should('eq', '/checkout')
    CheckoutPage.deliveryAddress()
      .should('contain.text', `${user.firstName} ${user.lastName}`)
      .and('contain.text', user.address1)
      .and('contain.text', user.city)
    CheckoutPage.comment().type(checkout.comment)
    CheckoutPage.placeOrderButton().click()

    PaymentPage.pay(checkout.card)

    PaymentPage.orderPlaced().should('contain.text', 'Order Placed!')
  })
})
