# DGP UI Automation

## Prerequisites
- Node.js (v16 or later recommended)
- Playwright (already initialized)

## Configuration
Edit `config.js` and set your actual login credentials and the target URL:

```
module.exports = {
  baseUrl: 'https://vi-preprod-api.everisolutions.com/backoffice/#/login',
  username: 'YOUR_USERNAME',
  password: 'YOUR_PASSWORD'
};
```

## Install Dependencies
If you haven't already, install dependencies:

```
npm install
```

## Playwright Browsers Setup
After installing dependencies, you must install Playwright browsers:

```
npx playwright install
```

This step is required for Playwright to detect and run tests.

## Running the Login Test
To execute the login test in `seed.spec.ts`:

```
npx playwright test seed.spec.ts
```

## Directory Structure
- `seed.spec.ts` - Main test file using the login POM
- `pageobjects/LoginPage.js` - Page Object Model for the login page
- `config.js` - Configuration for credentials and URL

## Notes
- Update selectors in `LoginPage.js` if the login page changes.
- You can add more tests or steps after login as needed.

## Troubleshooting
- If no tests are detected or you see errors about missing browsers, make sure to run `npx playwright install`.
- Ensure your Node.js version is compatible (v16 or later).
