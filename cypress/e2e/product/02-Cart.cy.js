/// <reference types="cypress" />

import ProductsPage from '../../pages/ProductsPage'
import CartPage from '../../pages/CartPage'
import LoginPage from '../../pages/LoginPage'

describe('Cart Functionality', () => {

  beforeEach(() => {

    cy.visit('/login', { timeout: 120000, failOnStatusCode: false })
    cy.fixture('user').then((user) => {
      cy.loginUser(user.existingUser)

    })
  })

  it('should add multiple products to cart', () => {
    ProductsPage.productItems().then(($products) => {
      expect($products.length).to.be.greaterThan(2)

      for (let i = 0; i < 3; i++) {
        cy.wrap($products[i])
          .trigger('mouseover')
          .find('.add-to-cart').eq(0)
          .should('be.visible')
          .click()
        ProductsPage.continueButton().click()
      }
    })

    CartPage.cartLink().click()


    CartPage.cartItems().should('have.length', 3)
    CartPage.deleteCartItem().each(($btn) => {
      cy.wrap($btn).click()
    })

  })

  it('should validate product name and price in cart', () => {

    ProductsPage.productItems().first().then(($product) => {

      const $overlay = $product.find('.overlay-content').first()
      const price = $overlay.children().eq(0).text().trim()
      const name = $overlay.children().eq(1).text().trim()

      cy.wrap($product)
        .trigger('mouseover')
        .find('.add-to-cart').eq(0)
        .should('be.visible')
        .click()

      ProductsPage.continueButton().click()

      CartPage.cartLink().click()

      CartPage.cartItemName().first()
        .should('contain.text', name)

      CartPage.cartItemPrice().first()
        .should('contain.text', price)
      CartPage.deleteCartItem().each(($btn) => {
        cy.wrap($btn).click()
      })

    })

  })

  it('should remove item and update cart state', () => {
    cy.intercept('GET', '**/delete_cart/*').as('deleteCart')
    ProductsPage.productItems().first().then(($product) => {
      cy.wrap($product)
        .trigger('mouseover')
        .find('.add-to-cart').eq(0)
        .should('be.visible')
        .click()

      ProductsPage.continueButton().click()
    })

    CartPage.cartLink().click()

    CartPage.deleteFirstItem()

    cy.wait('@deleteCart', { timeout: 10000 }).its('response.statusCode').should('eq', 200)

    CartPage.cartItems().should('have.length', 0)


  })

})
