# Playwright API Tests

API test automation project built with [Playwright Test](https://playwright.dev/docs/api-testing).

The repository currently contains API tests for the Conduit / Learn WebdriverIO demo API, plus experimental Playwright fixtures and a Platzi user schema.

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
│   │   │   ├── ApiController.ts
│   │   │   ├── ArticleController.ts
│   │   │   ├── BaseController.ts
│   │   │   └── UserController.ts
│   │   └── types.ts
│   ├── fixtures
│   │   ├── Users.ts
│   │   ├── base-fixture.ts
│   │   ├── fixture-test.spec.ts
│   │   └── products-fixtures.ts
│   ├── platzi
│   │   └── schemas
│   │       └── user-schema.ts
├── tests
│   └── conduit
│       ├── article
│       │   ├── articlCreateValidation.spec.ts
│       │   └── articleCreate.spec.ts
│       ├── fixtures
│       │   ├── setup
│       │   │   └── article.setup.ts
│       │   ├── controllerProviderFixture.ts
│       │   └── fixtures.ts
│       └── settings
│           ├── update-settings-negative.spec.ts
│           └── update-settings.spec.ts
├── utils
│   └── conduit
│       ├── conduit-api-helper.ts
│       ├── data-generator-utils.ts
│       └── file-utils.ts
├── global-setup.ts
├── global-teardown.ts
├── playwright.config.ts
├── package.json
└── README.md
```

## Test Coverage

### Conduit

- Authenticate user and create authorized API context
- Cache and validate the Conduit authentication token
- Create articles with randomly generated data
- Get a created article by slug
- Create an article using only `title` and `tagList`
- Verify unique slugs for articles with duplicate titles
- Reject article creation without authentication
- Validate article payloads without a title
- Get current user settings
- Update user settings
- Reject settings updates without authentication
- Validate user settings with an invalid email
- Create setup articles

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
CONDUIT_BASE_URL=https://conduit-api.learnwebdriverio.com
CONDUIT_EMAIL=your_email@example.com
CONDUIT_PASSWORD=your_password
```

Do not commit `.env` to Git. It is ignored by `.gitignore`.

The authorization fixture caches a validated JWT in `.token`. Treat this file as a secret and regenerate it when the credentials change.

## Playwright Projects

Configured projects:

```text
conduit       -> tests/conduit (depends on conduit-setup)
conduit-setup -> tests/conduit/fixtures/setup/*.setup.ts
```

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run Conduit tests:

```bash
npx playwright test --project=conduit
```

Run a specific test file:

```bash
npx playwright test tests/conduit/settings/update-settings.spec.ts --project=conduit
```

Run a test without its setup-project dependency:

```bash
npx playwright test tests/conduit/settings/update-settings-negative.spec.ts --project=conduit --no-deps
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

### Conduit helpers

```text
utils/conduit/conduit-api-helper.ts
utils/conduit/data-generator-utils.ts
apps/conduit/controllers/ApiController.ts
apps/conduit/controllers/ArticleController.ts
apps/conduit/controllers/BaseController.ts
apps/conduit/controllers/UserController.ts
apps/conduit/types.ts
tests/conduit/fixtures/controllerProviderFixture.ts
tests/conduit/fixtures/fixtures.ts
```

Used for:

- creating users
- getting auth tokens
- generating random users and articles
- creating authorized request contexts
- providing reusable article and user controllers as fixtures
- creating and fetching articles
- getting current user settings
- updating user settings
- defining Conduit-specific types

## Schemas

Platzi user schemas are located in:

```text
apps/platzi/schemas/user-schema.ts
```

They are used to validate user API responses with Zod.

## Notes

This project uses public practice APIs, so test data and API responses may change over time.

Some tests create and update test data during execution. The setup project creates three articles before the dependent Conduit project runs.

## Author

Created as part of API test automation practice with Playwright.
