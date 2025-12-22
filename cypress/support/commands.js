// ***********************************************
// Custom Cypress Commands with POM integration
// ***********************************************

import RegistrationPage from '../pages/RegistrationPage'
import LoginPage from '../pages/LoginPage'
import ProductsPage from '../pages/ProductsPage'
import CartPage from '../pages/CartPage'


// Registration Commands

// Navigate to Signup/Login page
Cypress.Commands.add('navigateToSignup', () => {
  ProductsPage.loginButton().click()
})

// Register a new user using POM
Cypress.Commands.add('registerUser', (user) => {
  RegistrationPage.signupName().type(user.name)
  RegistrationPage.signupEmail().type(user.email)
  RegistrationPage.signupButton().click()
})

// Submit empty registration form (negative test)
Cypress.Commands.add('submitEmptyRegistration', () => {
  RegistrationPage.submitEmptyForm()
})


// Login Commands

// Login a user via POM
Cypress.Commands.add('loginUser', (user) => {
  LoginPage.emailInput().type(user.email)
  LoginPage.passwordInput().type(user.password)
  LoginPage.loginButton().click()
})

// Logout user via POM
Cypress.Commands.add('logoutUser', () => {
  LoginPage.logoutButton().click()
})

// Cart & Products Commands

// Add multiple products dynamically to cart
Cypress.Commands.add('addMultipleProductsToCart', (count = 3) => {
  ProductsPage.productItems().then(($products) => {
    const limit = Math.min(count, $products.length)
    for (let i = 0; i < limit; i++) {
      ProductsPage.addToCartButton($products[i]).click()
    }
  })
})

// Capture product names and prices from Products page
Cypress.Commands.add('captureProductsInfo', (count = 3) => {
  const productsInfo = []
  ProductsPage.productItems().then(($products) => {
    const limit = Math.min(count, $products.length)
    for (let i = 0; i < limit; i++) {
      const product = $products[i]
      ProductsPage.productName(product).then(nameEl => {
        ProductsPage.productPrice(product).then(priceEl => {
          productsInfo.push({
            name: nameEl.text(),
            price: priceEl.text()
          })
        })
      })
    }
  })
  return cy.wrap(productsInfo)
})

// Navigate to Cart page
Cypress.Commands.add('goToCart', () => {
  CartPage.cartLink().click()
})

// Remove a product from cart
Cypress.Commands.add('removeCartItem', (index = 0) => {
  CartPage.cartItems().eq(index).then(item => {
    CartPage.removeItemButton(item).click()
  })
})

// Clear cookies and localStorage (utility)
Cypress.Commands.add('clearSession', () => {
  cy.clearCookies()
  cy.clearLocalStorage()
})

// Generate a unique email
Cypress.Commands.add('generateUniqueEmail', (prefix = 'testuser') => {
  const timestamp = Date.now()
  return `${prefix}_${timestamp}@mail.com`
})
