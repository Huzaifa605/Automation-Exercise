import profile from '../../fixtures/user.json'
import { buildUser } from '../../support/utils/userFactory'
import { apiRequest } from '../../support/utils/api'

describe('API: verify login', () => {
  let user

  beforeEach(() => {
    user = buildUser(profile)
    cy.createUserViaApi(user)
  })

  afterEach(() => {
    cy.deleteUserViaApi(user)
  })

  it('confirms valid credentials', () => {
    apiRequest('POST', '/api/verifyLogin', { email: user.email, password: user.password }).then(
      ({ json }) => {
        expect(json.responseCode).to.eq(200)
        expect(json.message).to.eq('User exists!')
      },
    )
  })

  it('rejects a wrong password', () => {
    apiRequest('POST', '/api/verifyLogin', { email: user.email, password: 'wrong-password' }).then(
      ({ json }) => {
        expect(json.responseCode).to.eq(404)
        expect(json.message).to.eq('User not found!')
      },
    )
  })

  it('returns 400 when the email is missing', () => {
    apiRequest('POST', '/api/verifyLogin', { password: user.password }).then(({ json }) => {
      expect(json.responseCode).to.eq(400)
    })
  })
})
