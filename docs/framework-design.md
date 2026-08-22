# Framework Design Patterns & Best Practices

## 1. Page Object Model (POM)
Every web page is modeled as a TypeScript class under `src/pages/` inheriting from `BasePage`. Business operations (e.g. `login()`, `addProductToCart()`, `checkout()`) encapsulate locator interaction and routing transitions.

## 2. Component-Based Architecture
Shared interactive widgets (like the universal `HeaderComponent`, repeating `ProductCardComponent`, `CartItemComponent`, and `NavigationComponent`) are isolated under `src/components/` with scoped locator roots.

## 3. Dependency Injection via Fixtures
Rather than manually creating page instances in test bodies, tests consume custom fixtures extended from Playwright's `test.extend()`, ensuring clean test isolation and parallel safety.

## 4. Test Data Decoupling
External JSON datasets in `src/test-data/` are strongly typed with TypeScript interfaces in `src/utils/testDataLoader.ts`, allowing data-driven test generation across multiple test scenarios.

## 5. Web-First Auto-Waiting
All assertions use Playwright's `expect(locator)...` which automatically retries and waits for actionable DOM states without artificial delays.
