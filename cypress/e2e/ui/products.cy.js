import ProductsPage from '../../pages/ProductsPage'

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
})
