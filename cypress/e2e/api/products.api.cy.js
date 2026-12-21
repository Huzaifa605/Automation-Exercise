import { searchTerm } from '../../fixtures/products.json'
import { apiRequest } from '../../support/utils/api'

describe('API: products', () => {
  it('GET /api/productsList returns the product catalogue', () => {
    apiRequest('GET', '/api/productsList').then(({ status, json }) => {
      expect(status).to.eq(200)
      expect(json.responseCode).to.eq(200)
      expect(json.products).to.be.an('array').and.not.be.empty
      json.products.forEach((product) => {
        expect(product).to.include.all.keys('id', 'name', 'price', 'brand', 'category')
      })
    })
  })

  it('POST /api/productsList is rejected as an unsupported method', () => {
    apiRequest('POST', '/api/productsList').then(({ json }) => {
      expect(json.responseCode).to.eq(405)
      expect(json.message).to.eq('This request method is not supported.')
    })
  })

  it('POST /api/searchProduct returns only matching products', () => {
    apiRequest('POST', '/api/searchProduct', { search_product: searchTerm }).then(({ json }) => {
      expect(json.responseCode).to.eq(200)
      expect(json.products).to.be.an('array').and.not.be.empty
      json.products.forEach((product) => {
        const searchable = `${product.name} ${product.category.category}`.toLowerCase()
        expect(searchable).to.include(searchTerm.toLowerCase())
      })
    })
  })

  it('POST /api/searchProduct without a search term returns 400', () => {
    apiRequest('POST', '/api/searchProduct').then(({ json }) => {
      expect(json.responseCode).to.eq(400)
    })
  })
})
