# Framework Architecture

The **Advanced Playwright TypeScript Automation Framework** is engineered following enterprise automation architecture standards.

## Layered Hierarchy

```
┌─────────────────────────────────────────────────────────┐
│                  Test Suites (tests/)                   │
│   (01-login, 02-products, 03-cart, 04-checkout, etc.)   │
└────────────────────────────┬────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────┐
│            Custom Fixtures (src/fixtures/)              │
│       (testFixtures.ts: Page & Component Providers)     │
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
└─────────────────────────────────────────────────────────┘
```

## Architectural Highlights

1. **Strict TypeScript Typing**: Full TypeScript coverage with strict mode, custom fixture type safety, and zero `any` usage.
2. **Page Object & Component Architecture**: Clean separation between page-level user journeys and reusable atomic UI widgets (Header, Product Cards, Sidebar Navigation, Cart Items).
3. **Custom Playwright Fixtures**: Automated lifecycle management injecting typed page objects and pre-authenticated user sessions (`loggedInPage`).
4. **Companion JavaScript Layer**: Demonstrates in-browser DOM inspection (`page.evaluate()`) extracting performance metrics and dynamic inventory catalogs.
5. **Network Resilience**: Network request tracking, error interception, and media blocking utilities for lightning-fast execution.
