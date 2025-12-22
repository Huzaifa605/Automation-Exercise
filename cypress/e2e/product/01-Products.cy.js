/// <reference types="cypress" />

import ProductsPage from '../../pages/ProductsPage'

describe('Products Page & API Validation', () => {

  beforeEach(() => {
    cy.visit('/') 
  })

  it('should display products list', () => {
    ProductsPage.productItems()
      .should('have.length.greaterThan', 0)
  })

  it('should validate product API response', () => {
    cy.intercept('GET', '**/products').as('productsAPI')
    cy.visit('/products')

    cy.wait('@productsAPI').then((interception) => {
      const response = interception.response
      expect(response.statusCode).to.eq(200)
    })
  })

  it('should render products only after API success', () => {
    cy.intercept('GET', '**/products').as('productsAPI')
    cy.visit('/products')

    cy.wait('@productsAPI')

    ProductsPage.productItems().should('exist')
      
  })

})
