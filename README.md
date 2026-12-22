# Playwright Automation Learning Framework

End-to-end test automation framework built with **Playwright**, **JavaScript**, and **TypeScript**.

## Tech Stack
- **Test Runner:** Playwright (`@playwright/test`)
- **Languages:** JavaScript & TypeScript
- **Patterns:** Page Object Model (POM), Custom Fixtures, Data-Driven Testing
- **CI/CD:** GitHub Actions (`.github/workflows/playwright.yml`)

## Project Structure
- `framework/` — Reusable Page Objects, test data, TypeScript interfaces, and custom fixtures
- `javascript/` — Standalone JavaScript fundamentals, arrays, and objects exercises
- `tests/` — Playwright UI, API, E2E, mocking, auth, visual, and debugging test suites

## Running Tests
```bash
# Install dependencies
npm ci
npx playwright install chromium

# Run core API, POM, and E2E suite
npx playwright test tests/api-ui-e2e.spec.js tests/pom-directory.spec.js tests/api-employees.spec.js --project=chromium

# Run smoke tests only
npx playwright test --grep "@smoke" --project=chromium

# Open last HTML report
npx playwright show-report