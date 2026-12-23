// "Account Created!" / "Account Deleted!" confirmation pages
const AccountPage = {
  accountCreated: () => cy.get('[data-qa="account-created"]'),
  accountDeleted: () => cy.get('[data-qa="account-deleted"]'),
  continueButton: () => cy.get('[data-qa="continue-button"]'),
}

export default AccountPage
