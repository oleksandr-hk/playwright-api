# Playwright API Tests

API test automation project built with [Playwright Test](https://playwright.dev/docs/api-testing).  
The tests cover product CRUD operations and product filtering scenarios for the Platzi Fake Store API.

## Tech Stack

- TypeScript
- Playwright Test
- Node.js
- Platzi Fake Store API: `https://api.escuelajs.co`

## Project Structure

```text
.
├── tests
│   ├── products
│   │   ├── crud-products.spec.ts
│   │   └── filtering-products-hw.spec.ts
│   └── utils
│       ├── api-helper.ts
│       └── data-generator-utils.ts
├── playwright.config.ts
├── package.json
└── README.md
```

## Test Coverage

Current tests include:

- Create product
- Get product by id
- Get product by slug
- Update product
- Delete product
- Product pagination
- Filter products by title
- Filter products by price
- Filter products by price range
- Filter products by category
- Combine multiple product filters
- Negative filtering scenarios

## Prerequisites

Make sure you have installed:

- Node.js
- npm

Recommended Node.js version: `18+`

## Installation

Clone the repository:

```bash
git clone <repository-url>
cd Playwright-API
```

Install dependencies:

```bash
npm install
```

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run tests only for the configured project:

```bash
npx playwright test --project=fake-platzi
```

Run a specific test file:

```bash
npx playwright test tests/products/crud-products.spec.ts
```

List all available tests:

```bash
npx playwright test --list
```

## HTML Report

After running tests, open the Playwright HTML report:

```bash
npx playwright show-report
```

## Configuration

The main Playwright configuration is located in:

```text
playwright.config.ts
```

The project uses the following base URL:

```ts
baseURL: "https://api.escuelajs.co"
```

## Useful Helpers

API helper functions are located in:

```text
tests/utils/api-helper.ts
```

They are used for reusable API actions, such as:

- `createProduct`
- `updateProduct`
- `deleteProduct`
- `getProductById`
- `getProductsBySlug`
- `getProductsWithPagination`

Test data generator functions are located in:

```text
tests/utils/data-generator-utils.ts
```

They are used for generating reusable test data, such as:

- `buildNewProduct`
- `buildUpdatedProduct`
- `generateRandomString`
- `getRandomInt`

## Notes

This project uses a public test API, so test data and API responses may change over time.  
Some tests create, update, and delete products during execution.

## Author

Created as part of API test automation practice with Playwright.
