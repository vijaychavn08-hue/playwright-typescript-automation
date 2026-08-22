# Advanced Playwright TypeScript Automation Framework

[![Playwright Tests](https://github.com/vijaychavn08-hue/playwright-typescript-automation/actions/workflows/playwright-tests.yml/badge.svg)](https://github.com/vijaychavn08-hue/playwright-typescript-automation/actions)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6.3-blue.svg)](https://www.typescriptlang.org/)
[![Playwright](https://img.shields.io/badge/Playwright-1.48.2-green.svg)](https://playwright.dev/)
[![Cucumber](https://img.shields.io/badge/Cucumber_BDD-11.2.0-brightgreen.svg)](https://cucumber.io/)
[![Node.js](https://img.shields.io/badge/Node.js-LTS-brightgreen.svg)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

An enterprise-grade, portfolio-ready end-to-end automation framework built with **Playwright**, **TypeScript**, **Cucumber BDD**, and a companion **JavaScript** execution layer, modeling modern web test architecture standards.

---

## 🎯 Application Under Test

- **Target App**: [SauceDemo E-Commerce](https://www.saucedemo.com/)
- **Test Credentials**: Public demo credentials only (`standard_user`, `secret_sauce`, `locked_out_user`).
- **Zero Proprietary/Client Data**: Strictly designed for public SDET portfolio demonstration.

---

## 🏗️ Architecture & Key Features

```
┌────────────────────────────────────────────────────────────────────────┐
│                          Test Execution Layer                          │
│   ┌──────────────────────────────────┐┌────────────────────────────┐   │
│   │   Playwright Test (.spec.ts)     ││    Cucumber BDD (.feature) │   │
│   └─────────────────┬────────────────┘└──────────────┬─────────────┘   │
└─────────────────────┼────────────────────────────────┼─────────────────┘
                      │                                │
                      ▼                                ▼
┌──────────────────────────────────┐     ┌───────────────────────────┐
│   Custom Fixtures (testFixtures) │     │  Custom World & Hooks     │
└─────────────────────┬────────────┘     └─────────────┬─────────────┘
                      │                                │
                      └───────────────┬────────────────┘
                                      ▼
┌────────────────────────────────────────────────────────────────────────┐
│                     Page Object Model (src/pages/)                     │
│         (LoginPage, InventoryPage, CartPage, CheckoutPage)             │
└─────────────────────────────────────┬──────────────────────────────────┘
                                      │
                                      ▼
┌────────────────────────────────────────────────────────────────────────┐
│                   Reusable Components (src/components/)                │
│            (HeaderComponent, ProductCard, NavigationComponent)         │
└─────────────────────────────────────┬──────────────────────────────────┘
                                      │
                                      ▼
┌────────────────────────────────────────────────────────────────────────┐
│               Utilities & JS Layer (src/utils, src/javascript)         │
│              (WaitUtils, DomUtils, NetworkUtils, TestData)             │
└─────────────────────────────────────┬──────────────────────────────────┘
                                      │
                                      ▼
┌────────────────────────────────────────────────────────────────────────┐
│                            Playwright Core                             │
│                  (Chromium, Firefox, WebKit Engines)                   │
└─────────────────────────────────────┬──────────────────────────────────┘
                                      │
                                      ▼
┌────────────────────────────────────────────────────────────────────────┐
│                    SauceDemo Demo Web Application                      │
└────────────────────────────────────────────────────────────────────────┘
```

### Architectural Highlights

- **Strict TypeScript**: Configured with `"strict": true`, strict null checks, and typed interfaces.
- **Dual Execution Engine**: Supports both **Playwright Test Runner** (`@playwright/test`) and **Cucumber BDD** (`@cucumber/cucumber`).
- **Page Object Model (POM)**: High-level business flows encapsulated across dedicated page classes shared seamlessly across both Playwright specs and Cucumber step definitions.
- **Component-Based Architecture**: Reusable UI widgets (`HeaderComponent`, `ProductCardComponent`, `CartItemComponent`, `NavigationComponent`).
- **Custom Playwright Fixtures**: Modular dependency injection providing initialized page objects and pre-authenticated user sessions (`loggedInPage`).
- **Custom Cucumber World & Hooks**: Scenario-scoped lifecycle management with automatic failure screenshot captures.
- **Companion JavaScript Layer**: In-browser DOM inspection and client-side calculations (`dynamicElements.js`, `domDiscovery.js`) executed via `page.evaluate()`.
- **Network Interception & Utilities**: Request monitoring, route mock helpers, and media blocking utilities.
- **Cross-Browser Multi-Engine Testing**: Out-of-the-box support for **Chromium**, **Firefox**, and **WebKit**.
- **Resilient Test Artifacts**: Video recording, screenshot capture, and execution trace viewer retention on test failure.
- **CI/CD Integration**: Pre-configured GitHub Actions workflow executing TypeScript typechecks, Playwright multi-browser suites, and Cucumber BDD tests with artifact uploads.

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
├── features/                         # Cucumber BDD Feature Files
│   ├── 01-login.feature              # Authentication & sidebar logout
│   ├── 02-products.feature           # Product catalog, sorting, and details
│   ├── 03-cart.feature               # Shopping cart add/remove operations
│   ├── 04-checkout.feature           # Checkout purchase & validation rules
│   └── 05-negative-login.feature     # Negative authentication matrix
├── src/
│   ├── bdd/                          # Cucumber BDD Layer
│   │   ├── steps/                    # Step Definitions
│   │   │   ├── cart.steps.ts
│   │   │   ├── checkout.steps.ts
│   │   │   ├── login.steps.ts
│   │   │   ├── negative-login.steps.ts
│   │   │   └── products.steps.ts
│   │   └── support/                  # BDD World & Lifecycle Hooks
│   │       ├── hooks.ts
│   │       └── world.ts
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
├── tests/                            # Playwright Spec Suites
│   ├── 01-login.spec.ts              # Authentication & logout workflows
│   ├── 02-products.spec.ts           # Product catalog, sorting, and details
│   ├── 03-cart.spec.ts               # Shopping cart add/remove operations
│   ├── 04-checkout.spec.ts           # End-to-end checkout purchase & validations
│   ├── 05-negative-login.spec.ts     # Negative authentication & data-driven tests
│   └── 06-javascript-dom.spec.js     # JavaScript DOM discovery spec
├── .env.example                      # Environment variables template
├── .gitignore                        # Git ignore patterns
├── cucumber.js                       # Cucumber BDD configuration
├── LICENSE                           # MIT License
├── package.json                      # NPM configuration and test scripts
├── playwright.config.ts              # Playwright test configuration
├── README.md                         # Portfolio documentation
└── tsconfig.json                     # TypeScript compiler configuration
```

---

## 🧪 Test Coverage & Execution Matrix

### 1. Playwright Test Suites (`tests/`)

| Suite | Description | Tags |
| :--- | :--- | :--- |
| [`01-login.spec.ts`](tests/01-login.spec.ts) | Valid authentication, sidebar logout, and network tracking | `@smoke`, `@regression` |
| [`02-products.spec.ts`](tests/02-products.spec.ts) | Catalog count, Price & Name sorting, product details navigation | `@smoke`, `@regression` |
| [`03-cart.spec.ts`](tests/03-cart.spec.ts) | Header cart badge synchronization, item additions, and removal | `@smoke`, `@regression` |
| [`04-checkout.spec.ts`](tests/04-checkout.spec.ts) | Full E2E purchase completion, required field validation, and cancel routing | `@smoke`, `@regression` |
| [`05-negative-login.spec.ts`](tests/05-negative-login.spec.ts) | Locked-out user alert and data-driven invalid credential matrix | `@regression` |
| [`06-javascript-dom.spec.js`](tests/06-javascript-dom.spec.js) | In-browser DOM metrics evaluation and dynamic price calculations | `@regression` |

### 2. Cucumber BDD Feature Suites (`features/`)

| Feature File | Scenarios Covered | Tags |
| :--- | :--- | :--- |
| [`01-login.feature`](features/01-login.feature) | Valid login and sidebar logout workflows | `@smoke`, `@regression` |
| [`02-products.feature`](features/02-products.feature) | Catalog count, Price/Name sorting matrix, product details roundtrip | `@smoke`, `@regression` |
| [`03-cart.feature`](features/03-cart.feature) | Dynamic cart badge updates, item removal on inventory & cart page | `@smoke`, `@regression` |
| [`04-checkout.feature`](features/04-checkout.feature) | Complete E2E purchase, field validation (missing First/Last/Zip) | `@smoke`, `@regression` |
| [`05-negative-login.feature`](features/05-negative-login.feature) | Locked-out user alert and invalid credentials data-driven matrix | `@regression` |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: `v18.0.0` or higher (LTS recommended)
- **npm**: `v9.0.0` or higher

### Installation

```bash
# Clone repository
git clone https://github.com/vijaychavn08-hue/playwright-typescript-automation.git
cd playwright-typescript-automation

# Install dependencies
npm ci

# Install Playwright browser binaries
npx playwright install --with-deps
```

---

## 🏃 Test Execution Commands

### Playwright Test Suite
```bash
# Run all Playwright tests across Chromium, Firefox, WebKit
npm test

# Run tagged smoke tests
npm run test:smoke

# Run tagged regression tests
npm run test:regression

# Run specifically on Chromium, Firefox, or WebKit
npm run test:chromium
npm run test:firefox
npm run test:webkit

# Run in headed mode
npm run test:headed

# Run in interactive debug mode
npm run test:debug

# Run JavaScript DOM discovery spec
npm run test:js

# Validate TypeScript type safety
npm run typecheck

# View Playwright HTML report
npm run report
```

### Cucumber BDD Suite
```bash
# Run all Cucumber BDD feature scenarios
npm run bdd

# Run Cucumber BDD smoke tests
npm run bdd:smoke

# Run Cucumber BDD regression tests
npm run bdd:regression
```

---

## 📊 Reporting & Diagnostics

- **Playwright HTML Report**: Step-by-step timings, DOM snapshots, network calls, and failure traces (`playwright-report/`).
- **Cucumber HTML & JSON Reports**: High-level BDD scenario execution logs and step status (`reports/cucumber-report.html`).
- **Automatic Failure Artifacts**: Full page screenshots, videos, and action traces are recorded on test failures.

---

## ⚙️ CI/CD Pipeline

The framework is configured with **GitHub Actions** ([`.github/workflows/playwright-tests.yml`](.github/workflows/playwright-tests.yml)):
- Automatically runs on `push` and `pull_request` against `main` and `master`.
- Sets up Node.js with npm caching.
- Executes full typecheck (`npm run typecheck`).
- Runs full Playwright multi-browser test suite (`npm test`).
- Runs Cucumber BDD test suite (`npm run bdd`).
- Publishes Playwright HTML reports, Cucumber BDD reports, and failure traces as build artifacts.

---

## 👤 Author

**Vijay Chavan**
- **Role**: Senior Automation QA Engineer | SDET | Automation Lead
- **LinkedIn**: [linkedin.com/in/vijaychavhan08](https://www.linkedin.com/in/vijaychavhan08/)
- **GitHub**: [github.com/vijaychavn08-hue](https://github.com/vijaychavn08-hue)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
