# Automation Exercise – Cypress E2E & API Tests

End-to-end UI and API test suite built with Cypress for [automationexercise.com](https://automationexercise.com), a public website made for practising test automation.

[![CI](https://github.com/Huzaifa605/Automation-Exercise/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Huzaifa605/Automation-Exercise/actions/workflows/ci.yml)
![Cypress](https://img.shields.io/badge/Cypress-15-17202C?logo=cypress&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-%3E%3D20-339933?logo=node.js&logoColor=white)

## What's covered

| Area         | Flow                                                                   | Type | Spec                         |
| ------------ | ---------------------------------------------------------------------- | ---- | ---------------------------- |
| Registration | Register a new user, then delete the account                           | UI   | `e2e/ui/register.cy.js`      |
| Registration | Signup with an already registered email is rejected                    | UI   | `e2e/ui/register.cy.js`      |
| Login        | Valid login (session kept after reload)                                | UI   | `e2e/ui/login.cy.js`         |
| Login        | Wrong password / unregistered email are rejected                       | UI   | `e2e/ui/login.cy.js`         |
| Logout       | Logout returns to the login page                                       | UI   | `e2e/ui/login.cy.js`         |
| Products     | Product list shows name and price for every item                       | UI   | `e2e/ui/products.cy.js`      |
| Products     | Search returns only matching products                                  | UI   | `e2e/ui/products.cy.js`      |
| Products     | Product detail page matches the listing and shows its details          | UI   | `e2e/ui/products.cy.js`      |
| Cart         | Added products keep the listing's name and price                       | UI   | `e2e/ui/cart.cy.js`          |
| Cart         | Chosen quantity is kept and the line total is correct                  | UI   | `e2e/ui/cart.cy.js`          |
| Cart         | Removing a product empties the cart                                    | UI   | `e2e/ui/cart.cy.js`          |
| Checkout     | Logged-in user checks out, pays and sees "Order Placed!"               | UI   | `e2e/ui/checkout.cy.js`      |
| Contact us   | Contact form is submitted with a file attachment                       | UI   | `e2e/ui/contact.cy.js`       |
| Products API | `GET /api/productsList`, unsupported `POST`, `POST /api/searchProduct` | API  | `e2e/api/products.api.cy.js` |
| Account API  | `POST /api/verifyLogin` with valid, wrong and missing credentials      | API  | `e2e/api/account.api.cy.js`  |

## Tech stack

- [Cypress 15](https://www.cypress.io/) (JavaScript) for UI and API tests
- Page Object Model for the UI layer
- [cypress-mochawesome-reporter](https://github.com/LironEr/cypress-mochawesome-reporter) for the HTML report
- ESLint (with `eslint-plugin-cypress`) and Prettier
- GitHub Actions for CI

## Project structure

```
.
├── .github/workflows/ci.yml      # lint + headless test run on every push and pull request
├── cypress/
│   ├── e2e/
│   │   ├── api/                  # API tests (cy.request)
│   │   └── ui/                   # end-to-end UI tests
│   ├── fixtures/                 # test data (fake user profile, products, checkout, contact)
│   │   └── files/                # file used by the contact form upload test
│   ├── pages/                    # page objects: selectors + page actions
│   └── support/
│       ├── commands.js           # custom commands (create/delete user via API, UI login)
│       ├── e2e.js                # global setup
│       └── utils/                # API helper, user factory, text helpers
├── cypress.config.js
├── eslint.config.mjs
└── package.json
```

## Running locally

Requirements: Node.js 20 or newer.

```bash
npm ci                 # install dependencies
npm test               # full suite, headless
npm run test:headed    # full suite with the browser visible
npm run test:ui        # UI tests only
npm run test:api       # API tests only
npm run cy:open        # Cypress interactive runner
npm run lint           # ESLint
npm run format         # Prettier
```

### Test report

Each run writes a self-contained HTML report to `cypress/reports/index.html`, with screenshots of failures embedded. Open it with:

```bash
npm run report
```

## CI

The [GitHub Actions workflow](.github/workflows/ci.yml) runs on every push and pull request (and can be started manually). It installs with `npm ci`, runs ESLint and the Prettier check, then runs the full suite headless. If anything fails, the HTML report and screenshots are uploaded as build artifacts.

## Design decisions

**Page Object Model.** Each page has one file in `cypress/pages/` that owns its selectors and common actions (`LoginPage.login(user)`, `PaymentPage.pay(card)`). Specs read as user flows and keep the assertions, so a selector change is fixed in one place. Page objects stay plain objects with no base classes or inheritance.

**Selector strategy.** `data-qa` attributes first (the site provides them on forms and key buttons), then stable IDs or `href`s (`#product-1`, `a[href="/view_cart"]`), and text only where the text is what the user sees. No positional selectors such as `eq(3)` on navigation.

**Avoiding flakiness.**

- No hard-coded waits. Every step waits on a visible state (the cart modal is visible, the URL changed, the confirmation heading is shown) through Cypress's built-in retrying assertions.
- No `{ force: true }` clicks. ESLint fails the build on unnecessary waits and forced actions.
- Third-party ad and analytics hosts are blocked in `cypress.config.js`, because they slow the site down and can cover the page.
- Every test creates its own data and cleans it up, so tests don't depend on each other or on run order.
- One retry is allowed in CI (`runMode: 1`) to absorb network hiccups on a shared public site. Retried attempts are listed in the Cypress run output.

**Test data.** Static data lives in `cypress/fixtures/` and is fake (example.com emails, a well-known test card number). Tests that need an account create a unique user through the site's public API in `beforeEach` and delete it in `afterEach`, so no shared or personal account is used and the suite can be re-run at any time. Cart tests run as a guest, so each test starts with an empty cart.

**API tests.** The site's API always answers HTTP 200 and puts the real result in `responseCode` inside the body, so the API tests assert on that field (and on the response shape), not only on the HTTP status.

## What I'd add next

- Cross-browser runs (Chrome, Firefox, Edge) as a CI matrix
- Parallel spec execution to shorten CI time
- Accessibility checks with `cypress-axe` on key pages
- Visual regression checks for the cart and checkout pages
- JSON schema validation for API responses
- A TypeScript migration for typed page objects and fixtures

## Author

**Huzaifa Khalid**: QA Automation Engineer

- LinkedIn: [linkedin.com/in/mhuzaifa-khalid](https://www.linkedin.com/in/mhuzaifa-khalid)
- Website: [sepivex.com](https://sepivex.com)
