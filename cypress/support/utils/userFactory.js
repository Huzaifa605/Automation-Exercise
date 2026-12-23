// Builds a unique user from the fixture profile so every test owns its own account.
export const uniqueId = () => `${Date.now()}${Cypress._.random(1000, 9999)}`

export const buildUser = (profile) => {
  const id = uniqueId()
  return {
    ...profile,
    name: `${profile.name} ${id.slice(-6)}`,
    email: `qa.user.${id}@example.com`,
  }
}
