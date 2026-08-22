# Test Execution Guide

## Prerequisites
- Node.js LTS (v18+)
- npm

## Setup
```bash
npm ci
npx playwright install
```

## Running Tests

### Run all tests across all configured browsers
```bash
npm test
```

### Run tagged smoke tests
```bash
npm run test:smoke
```

### Run tagged regression tests
```bash
npm run test:regression
```

### Run on specific browser engine
```bash
npm run test:chromium
npm run test:firefox
npm run test:webkit
```

### Run in headed mode
```bash
npm run test:headed
```

### Debug mode
```bash
npm run test:debug
```

### Run JavaScript DOM discovery spec
```bash
npm run test:js
```

### View HTML Test Report
```bash
npm run report
```
