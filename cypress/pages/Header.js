const navLink = (path) => cy.get(`.shop-menu a[href="${path}"]`)

const Header = {
  signupLoginLink: () => navLink('/login'),
  productsLink: () => navLink('/products'),
  cartLink: () => navLink('/view_cart'),
  contactLink: () => navLink('/contact_us'),
  logoutLink: () => navLink('/logout'),
  deleteAccountLink: () => navLink('/delete_account'),
  loggedInAs: () => cy.contains('.shop-menu a', 'Logged in as'),
}

export default Header
