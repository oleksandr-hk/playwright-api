# Playwright API Tests

API test automation project built with [Playwright Test](https://playwright.dev/docs/api-testing).  
The tests cover product and user API scenarios for the Platzi Fake Store API.

## Tech Stack

- TypeScript
- Playwright Test
- Node.js
- Faker
- Zod
- Platzi Fake Store API: `https://api.escuelajs.co`

## Project Structure

```text
.
├── tests
│   ├── products
│   │   ├── delete-product.spec.ts
│   │   ├── filtering-products.spec.ts
│   │   ├── get-products.spec.ts
│   │   └── update-product.spec.ts
│   ├── schemas
│   │   └── user-schema.ts
│   ├── users
│   │   ├── create-user.spec.ts
│   │   ├── get-user.spec.ts
│   │   ├── is-available.spec.ts
│   │   └── update-user.spec.ts
│   └── utils
│       ├── data-generator-utils.ts
│       ├── product-api-helper.ts
│       └── user-api-helper.ts
├── playwright.config.ts
├── package.json
└── README.md
```

## Test Coverage

Product tests include:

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

User tests include:

- Get users list
- Get user by id
- Create user
- Negative user creation scenarios
- Update user with partial payload
- Negative user update scenario
- Check email availability
- User response schema validation with Zod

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
npx playwright test tests/users/create-user.spec.ts
```

Run tests by title:

```bash
npx playwright test -g "get customer list returns correct data"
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

API helpers include the `/api/v1` path segment in request URLs, for example:

```ts
request.get("api/v1/products")
request.post("api/v1/users")
```

## Useful Helpers

Product API helper functions are located in:

```text
tests/utils/product-api-helper.ts
```

They are used for reusable API actions, such as:

- `createProduct`
- `updateProduct`
- `deleteProduct`
- `getProductById`
- `getProductsBySlug`
- `getProductsWithPagination`

User API helper functions are located in:

```text
tests/utils/user-api-helper.ts
```

They are used for reusable API actions, such as:

- `createUser`
- `updateUser`
- `deleteUser`
- `getAllUsers`
- `getUseByIdResponse`
- `checkEmailAvailability`

Test data generator functions are located in:

```text
tests/utils/data-generator-utils.ts
```

They are used for generating reusable test data, such as:

- `buildNewProduct`
- `buildUpdatedProduct`
- `buildNewUser`
- `generateRandomString`
- `getRandomInt`

## Schemas

User schemas are located in:

```text
tests/schemas/user-schema.ts
```

They are used to validate user API responses with Zod.

## Notes

This project uses a public test API, so test data and API responses may change over time.  
Some tests create, update, and delete products or users during execution.

Some scenarios are marked with `test.fail` when the API behavior does not match the documented expected behavior.

## Author

Created as part of API test automation practice with Playwright.
