import { cartProductIds, detailProductId, quantity } from '../../fixtures/products.json'
import { haveTrimmedText, parsePrice } from '../../support/utils/text'
import ProductsPage from '../../pages/ProductsPage'
import ProductDetailPage from '../../pages/ProductDetailPage'
import CartPage from '../../pages/CartPage'

// Guest cart: each test starts with fresh cookies, so the cart is always empty at the start.
describe('Cart', () => {
  beforeEach(() => {
    ProductsPage.visit()
  })

  it('adds products with the same name and price as the product list', () => {
    const expected = {}

    cartProductIds.forEach((id) => {
      ProductsPage.cardName(id)
        .invoke('text')
        .then((name) => {
          expected[id] = { name: name.trim() }
        })
      ProductsPage.cardPrice(id)
        .invoke('text')
        .then((price) => {
          expected[id].price = price.trim()
        })
      ProductsPage.addToCart(id)
      ProductsPage.continueShopping()
    })

    CartPage.visit()
    CartPage.rows().should('have.length', cartProductIds.length)
    cy.then(() => {
      cartProductIds.forEach((id) => {
        CartPage.itemName(id).should(haveTrimmedText(expected[id].name))
        CartPage.itemPrice(id).should(haveTrimmedText(expected[id].price))
        CartPage.itemQuantity(id).should(haveTrimmedText('1'))
      })
    })
  })

  it('adds a product with a chosen quantity and updates the total', () => {
    ProductDetailPage.visit(detailProductId)
    ProductDetailPage.addToCart(quantity)
    ProductsPage.viewCartFromModal()

    CartPage.itemQuantity(detailProductId).should(haveTrimmedText(String(quantity)))
    CartPage.itemPrice(detailProductId)
      .invoke('text')
      .then((price) => {
        CartPage.itemTotal(detailProductId)
          .invoke('text')
          .then((total) => {
            expect(parsePrice(total)).to.eq(parsePrice(price) * quantity)
          })
      })
  })

  it('removes a product from the cart', () => {
    const [id] = cartProductIds
    ProductsPage.addToCart(id)
    ProductsPage.viewCartFromModal()
    CartPage.row(id).should('be.visible')

    CartPage.removeButton(id).click()

    CartPage.row(id).should('not.exist')
    CartPage.emptyCartMessage().should('be.visible')
  })
})
