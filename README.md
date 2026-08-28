# Practo Automation Suite — Cypress (UI + API)

An end-to-end test automation project built with **Cypress**, automating the [Practo](https://www.practo.com) healthcare platform. It covers **UI automation** using the Page Object Model and **API testing** against a mock server, with **fixture-driven test data** and rich **HTML reporting**.

> Built as my final Cypress training project at Cognizant — demonstrating a scalable, maintainable QA automation framework.

---

## ✨ Highlights

- **Page Object Model (POM)** — clean separation of page locators/actions from test logic
- **UI + API testing** in one framework
- **Fixture-driven data** — external JSON keeps test data out of the test code
- **Mochawesome HTML reports** with screenshots and videos
- **Tag-based execution** (`smoke`, `regression`) via `@cypress/grep`
- **Automatic retries** on failure for stability
- Cypress hooks (`before`, `beforeEach`, `afterEach`, `after`)

---

## 🧰 Tech Stack

| Area | Tools |
|------|-------|
| Framework | Cypress 15 |
| Language | JavaScript |
| Design pattern | Page Object Model |
| Reporting | cypress-mochawesome-reporter |
| Plugins | cypress-xpath, cypress-file-upload, @cypress/grep |

---

## 📁 Project Structure

```
MASTER PROJECT/
├── cypress/
│   ├── e2e/MASTER/
│   │   ├── api_tests.cy.js         # API test suite (GET/POST, mock server)
│   │   └── practoAutomation.cy.js  # UI automation suite (POM based)
│   ├── Page_Object_Model/
│   │   ├── HospitalPage.js
│   │   ├── DiagnosticsPage.js
│   │   └── CorporateWellnessPage.js
│   ├── fixtures/                   # Test data (JSON)
│   └── support/                    # Custom commands & config
├── cypress.config.js
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org) (v18 or later)

### 1. Install dependencies
```bash
npm install
```

### 2. Run the tests

**Interactive mode** (opens the Cypress app — watch tests run live):
```bash
npx cypress open
```
Then choose **E2E Testing → Chrome →** click any spec file.

**Headless mode** (runs all tests in the terminal):
```bash
npm test
```

**Headless + generate HTML report:**
```bash
npm run test:report
```
The report is created at `cypress/reports/`. Open the generated `.html` file in a browser.

---

## 🧪 Test Coverage

**API suite** (`api_tests.cy.js`)
- Fetch hospitals list and validate response schema
- Get diagnostics cities
- Submit corporate wellness form (POST) with fixture data
- Validate user session

**UI suite** (`practoAutomation.cy.js`)
- Smoke test on Practo home page
- Hospital search, diagnostics, and corporate wellness flows via Page Objects

---

## 👤 Author

**Sameer Walke** — Software Test Engineer (SDET)
[LinkedIn](https://www.linkedin.com/in/samwalke08/) · [GitHub](https://github.com/sameerwalke1) · [Portfolio](https://sameerwalke1.github.io)
