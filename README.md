# Playwright API Tests

API test automation project built with [Playwright Test](https://playwright.dev/docs/api-testing).

The repository contains API tests for several practice services:

- Platzi Fake Store API
- Conduit / Learn WebdriverIO demo API
- News API

## Tech Stack

- TypeScript
- Playwright Test
- Node.js
- Faker
- Dotenv
- Zod

## Project Structure

```text
.
├── apps
│   ├── conduit
│   │   ├── controllers
│   │   │   └── UserController.ts
│   │   ├── fixtures
│   │   │   └── fixture.ts
│   │   └── types.ts
│   ├── fixtures
│   │   ├── Users.ts
│   │   ├── base-fixture.ts
│   │   ├── fixture-test.spec.ts
│   │   └── products-fixtures.ts
│   ├── news
│   │   ├── fixtures
│   │   │   └── news-fixture.ts
│   │   └── test-data
│   │       └── get-news.data.ts
│   ├── platzi
│   │   └── schemas
│   │       └── user-schema.ts
│   └── utils
│       ├── conduit
│       │   ├── conduit-api-helper.ts
│       │   ├── data-generator-utils.ts
│       │   └── file-utils.ts
│       └── platzi
│           ├── data-generator-utils.ts
│           ├── product-api-helper.ts
│           └── user-api-helper.ts
├── tests
│   ├── conduit
│   │   ├── setup
│   │   │   └── article.setup.ts
│   │   ├── update-settings-negative.spec.ts
│   │   └── update-settings.spec.ts
│   ├── news
│   │   └── get-news.spec.ts
│   └── platzi
│       ├── products
│       │   ├── delete-product.spec.ts
│       │   ├── filtering-products.spec.ts
│       │   ├── get-products.spec.ts
│       │   └── update-product.spec.ts
│       └── users
│           ├── create-user.spec.ts
│           ├── get-user.spec.ts
│           ├── is-available.spec.ts
│           └── update-user.spec.ts
├── global-setup.ts
├── global-teardown.ts
├── playwright.config.ts
├── package.json
└── README.md
```

## Test Coverage

### Platzi products

- Get products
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

### Platzi users

- Get users list
- Get user by id
- Create user
- Negative user creation scenarios
- Update user with partial payload
- Negative user update scenarios
- Check email availability
- User response schema validation with Zod

### Conduit

- Create dynamic test user
- Authenticate user and create authorized API context
- Get current user settings
- Update user settings

### News API

- Get news using reusable fixture and test data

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

## Environment Variables

The project uses `.env` and loads it in `playwright.config.ts` via `dotenv`.

Create a `.env` file in the project root:

```env
FAKE_BASE_URL=https://api.escuelajs.co
CONDUIT_BASE_URL=https://conduit-api.learnwebdriverio.com
CONDUIT_DEFAULT_EMAIL=your_email@example.com
CONDUIT_PASSWORD=your_password
```

Do not commit `.env` to Git. It is ignored by `.gitignore`.

## Playwright Projects

Configured projects:

```text
fake-platzi   -> tests/platzi
news          -> tests/news
conduit       -> tests/conduit (depends on conduit-setup)
conduit-setup -> tests/conduit/setup/*.setup.ts
```

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run Platzi tests:

```bash
npx playwright test --project=fake-platzi
```

Run Conduit tests:

```bash
npx playwright test --project=conduit
```

Run News tests:

```bash
npx playwright test --project=news
```

Run a specific test file:

```bash
npx playwright test tests/conduit/update-settings.spec.ts --project=conduit
```

Run tests by title:

```bash
npx playwright test -g "user can update setting"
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

## Useful Helpers

### Platzi helpers

```text
apps/utils/platzi/product-api-helper.ts
apps/utils/platzi/user-api-helper.ts
apps/utils/platzi/data-generator-utils.ts
```

Used for reusable product/user API actions and test data generation.

### Conduit helpers

```text
apps/utils/conduit/conduit-api-helper.ts
apps/utils/conduit/data-generator-utils.ts
apps/conduit/controllers/UserController.ts
apps/conduit/fixtures/fixture.ts
apps/conduit/types.ts
```

Used for:

- creating users
- getting auth tokens
- creating authorized request contexts
- getting current user settings
- updating user settings
- defining Conduit-specific types

### News helpers

```text
apps/news/fixtures/news-fixture.ts
apps/news/test-data/get-news.data.ts
```

Used for News API request setup and reusable test data.

## Schemas

Platzi user schemas are located in:

```text
apps/platzi/schemas/user-schema.ts
```

They are used to validate user API responses with Zod.

## Notes

This project uses public practice APIs, so test data and API responses may change over time.

Some tests create, update, and delete test data during execution.

Some scenarios may be marked with `test.fail` when the API behavior does not match the documented expected behavior.

## Author

Created as part of API test automation practice with Playwright.
