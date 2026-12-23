import { detailProductId, searchTerm } from '../../fixtures/products.json'
import { haveTrimmedText } from '../../support/utils/text'
import ProductsPage from '../../pages/ProductsPage'
import ProductDetailPage from '../../pages/ProductDetailPage'

describe('Products', () => {
  beforeEach(() => {
    ProductsPage.visit()
  })

  it('lists products with a name and a price', () => {
    ProductsPage.heading().should('be.visible')
    ProductsPage.productCards()
      .should('have.length.greaterThan', 0)
      .each(($card) => {
        expect($card.find('.productinfo p').text().trim()).not.to.be.empty
        expect($card.find('.productinfo h2').text().trim()).to.match(/^Rs\. \d+$/)
      })
  })

  it('searches products by name', () => {
    ProductsPage.search(searchTerm)

    ProductsPage.searchedHeading().should('be.visible')
    ProductsPage.productNames()
      .should('have.length.greaterThan', 0)
      .each(($name) => {
        expect($name.text().toLowerCase()).to.include(searchTerm.toLowerCase())
      })
  })

  it('opens a product and shows its details', () => {
    ProductsPage.cardName(detailProductId)
      .invoke('text')
      .then((listName) => {
        ProductsPage.viewProduct(detailProductId)

        cy.location('pathname').should('eq', `/product_details/${detailProductId}`)
        ProductDetailPage.name().should(haveTrimmedText(listName.trim()))
      })

    ProductDetailPage.price()
      .invoke('text')
      .should('match', /Rs\. \d+/)
    ProductDetailPage.category().should('be.visible')
    ProductDetailPage.availability().should('be.visible')
    ProductDetailPage.condition().should('be.visible')
    ProductDetailPage.brand().should('be.visible')
  })
})
