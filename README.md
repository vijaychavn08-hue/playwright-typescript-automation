# Advanced Playwright TypeScript Automation Framework

[![Playwright Tests](https://github.com/vijaychavn08-hue/playwright-typescript-automation/actions/workflows/playwright-tests.yml/badge.svg)](https://github.com/vijaychavn08-hue/playwright-typescript-automation/actions)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6.3-blue.svg)](https://www.typescriptlang.org/)
[![Playwright](https://img.shields.io/badge/Playwright-1.48.2-green.svg)](https://playwright.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-LTS-brightgreen.svg)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

An enterprise-grade, portfolio-ready end-to-end automation framework built with **Playwright**, **TypeScript**, and a companion **JavaScript** execution layer, modeling modern web test architecture standards.

---

## 🎯 Application Under Test

- **Target App**: [SauceDemo E-Commerce](https://www.saucedemo.com/)
- **Test Credentials**: Public demo credentials only (`standard_user`, `secret_sauce`, `locked_out_user`).
- **Zero Proprietary/Client Data**: Strictly designed for public SDET portfolio demonstration.

---

## 🏗️ Architecture & Key Features

```
┌─────────────────────────────────────────────────────────┐
│                  Test Suites (tests/)                   │
│   (01-login, 02-products, 03-cart, 04-checkout, etc.)   │
└────────────────────────────┬────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────┐
│            Custom Fixtures (src/fixtures/)              │
│      (testFixtures.ts: Custom Page & User Fixtures)     │
└────────────────────────────┬────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────┐
│              Page Object Model (src/pages/)             │
│   (LoginPage, InventoryPage, CartPage, CheckoutPage)    │
└────────────────────────────┬────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────┐
│            Reusable Components (src/components/)        │
│   (HeaderComponent, ProductCard, NavigationComponent)   │
└────────────────────────────┬────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────┐
│        Utilities & JS Layer (src/utils, src/javascript) │
│       (WaitUtils, DomUtils, NetworkUtils, TestData)     │
└────────────────────────────┬────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────┐
│                     Playwright Core                     │
│         (Chromium, Firefox, WebKit Engines)             │
└────────────────────────────┬────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────┐
│             SauceDemo Demo Web Application              │
└─────────────────────────────────────────────────────────┘
```

### Architectural Highlights

- **Strict TypeScript**: Configured with `"strict": true`, strict null checks, and typed interfaces.
- **Page Object Model (POM)**: High-level business flows encapsulated across dedicated page classes.
- **Component-Based Architecture**: Reusable UI widgets (`HeaderComponent`, `ProductCardComponent`, `CartItemComponent`, `NavigationComponent`).
- **Custom Playwright Fixtures**: Modular dependency injection providing initialized page objects and pre-authenticated user sessions (`loggedInPage`).
- **Companion JavaScript Layer**: Demonstrates in-browser DOM inspection and client-side calculations (`dynamicElements.js`, `domDiscovery.js`) executed via `page.evaluate()`.
- **Network Interception & Utilities**: Request monitoring, route mock helpers, and media blocking utilities.
- **Cross-Browser Multi-Engine Testing**: Out-of-the-box support for **Chromium**, **Firefox**, and **WebKit**.
- **Resilient Test Artifacts**: Video recording, screenshot capture, and execution trace viewer retention on test failure.
- **CI/CD Integration**: Pre-configured GitHub Actions workflow running on Ubuntu with test report artifact uploads.

---

## 📂 Project Structure

```
playwright-typescript-automation/
├── .github/
│   └── workflows/
│       └── playwright-tests.yml        # GitHub Actions CI workflow
├── docs/
│   ├── architecture.md               # System architecture documentation
│   ├── ci-cd.md                      # CI/CD pipeline guide
│   ├── execution.md                  # Detailed execution options
│   └── framework-design.md           # Design patterns and best practices
├── src/
│   ├── components/                   # Scoped reusable UI components
│   │   ├── BaseComponent.ts
│   │   ├── CartItemComponent.ts
│   │   ├── HeaderComponent.ts
│   │   ├── NavigationComponent.ts
│   │   └── ProductCardComponent.ts
│   ├── config/                       # Runtime environment config
│   │   └── environment.ts
│   ├── fixtures/                     # Custom Playwright test fixtures
│   │   └── testFixtures.ts
│   ├── javascript/                   # Companion JavaScript layer
│   │   ├── domDiscovery.js
│   │   └── dynamicElements.js
│   ├── pages/                        # Page Object Model classes
│   │   ├── BasePage.ts
│   │   ├── CartPage.ts
│   │   ├── CheckoutCompletePage.ts
│   │   ├── CheckoutPage.ts
│   │   ├── InventoryPage.ts
│   │   ├── LoginPage.ts
│   │   └── ProductDetailsPage.ts
│   ├── test-data/                    # JSON external test datasets
│   │   ├── checkout-data.json
│   │   └── login-data.json
│   └── utils/                        # Core utilities
│       ├── domUtils.ts
│       ├── networkUtils.ts
│       ├── testDataLoader.ts
│       └── waitUtils.ts
├── tests/                            # Test Suites
│   ├── 01-login.spec.ts              # Authentication & logout workflows
│   ├── 02-products.spec.ts           # Product catalog, sorting, and details
│   ├── 03-cart.spec.ts               # Shopping cart add/remove operations
│   ├── 04-checkout.spec.ts           # End-to-end checkout purchase & validations
│   ├── 05-negative-login.spec.ts     # Negative authentication & data-driven tests
│   └── 06-javascript-dom.spec.js     # JavaScript DOM discovery spec
├── .env.example                      # Environment variables template
├── .gitignore                        # Git ignore patterns
├── LICENSE                           # MIT License
├── package.json                      # NPM configuration and test scripts
├── playwright.config.ts              # Playwright test configuration
├── README.md                         # Portfolio documentation
└── tsconfig.json                     # TypeScript compiler configuration
```

---

## 🧪 Test Suites & Coverage

| Suite | Description | Tags |
| :--- | :--- | :--- |
| [`01-login.spec.ts`](tests/01-login.spec.ts) | Valid authentication, sidebar logout, and network tracking | `@smoke`, `@regression` |
| [`02-products.spec.ts`](tests/02-products.spec.ts) | Catalog count, Price & Name sorting, product details navigation | `@smoke`, `@regression` |
| [`03-cart.spec.ts`](tests/03-cart.spec.ts) | Header cart badge synchronization, item additions, and removal | `@smoke`, `@regression` |
| [`04-checkout.spec.ts`](tests/04-checkout.spec.ts) | Full E2E purchase completion, required field validation, and cancel routing | `@smoke`, `@regression` |
| [`05-negative-login.spec.ts`](tests/05-negative-login.spec.ts) | Locked-out user alert and data-driven invalid credential matrix | `@regression` |
| [`06-javascript-dom.spec.js`](tests/06-javascript-dom.spec.js) | In-browser DOM metrics evaluation and dynamic price calculations | `@regression` |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: `v18.0.0` or higher (LTS recommended)
- **npm**: `v9.0.0` or higher

### Installation

```bash
# Clone the repository
git clone https://github.com/vijaychavn08-hue/playwright-typescript-automation.git
cd playwright-typescript-automation

# Install dependencies
npm ci

# Install Playwright browser engines
npx playwright install --with-deps
```

---

## 🏃 Test Execution

```bash
# Run all tests across all configured browsers
npm test

# Run Smoke suite only
npm run test:smoke

# Run Regression suite only
npm run test:regression

# Run specifically on Chromium, Firefox, or WebKit
npm run test:chromium
npm run test:firefox
npm run test:webkit

# Run tests in headed browser mode
npm run test:headed

# Run tests in interactive debug mode
npm run test:debug

# Run the companion JavaScript DOM discovery spec
npm run test:js

# Validate TypeScript type safety
npm run typecheck

# View the Playwright HTML test report
npm run report
```

---

## 📊 Reporting & Debugging

- **Interactive HTML Report**: Comprehensive execution breakdown with step-by-step timings, DOM snapshots, and error traces.
- **Automatic Failure Artifacts**: Screenshots, videos, and full action traces are automatically retained on test failures for zero-guesswork debugging.

---

## ⚙️ CI/CD Pipeline

The framework is configured with **GitHub Actions** ([`.github/workflows/playwright-tests.yml`](.github/workflows/playwright-tests.yml)):
- Automatically runs on `push` and `pull_request` against `main` and `master`.
- Sets up Node.js with npm caching.
- Executes full typecheck and automated test suites in parallel.
- Publishes HTML reports and trace artifacts accessible via GitHub Actions run summaries.

---

## 👤 Author

**Vijay Chavan**
- **Role**: Senior Automation QA Engineer | SDET | Automation Lead
- **LinkedIn**: [linkedin.com/in/vijaychavhan08](https://www.linkedin.com/in/vijaychavhan08/)
- **GitHub**: [github.com/vijaychavn08-hue](https://github.com/vijaychavn08-hue)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
