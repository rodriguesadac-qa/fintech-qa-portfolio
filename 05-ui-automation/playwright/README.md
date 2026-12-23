# UI Test Automation – Authentication

## Project Overview

This project contains automated UI tests for the authentication flow of a demo fintech banking application.

The objective is to validate key login functionalities, error handling, account lockout behaviour and password visibility.

## Application Under Test

- **Application:** QA Practice – Practice Login Form
- **URL:** https://www.qapractice.com/practice-login-form
- **Environment:** Public demo application
- **Browser:** Chromium

## Technologies

- JavaScript
- Playwright
- Playwright Test
- Chromium

## Automated Test Scenarios

| # | Test Scenario | Expected Behaviour |
|---|---|---|
| 1 | Valid credentials | User successfully logs in and can sign out. |
| 2 | Invalid credentials | Error message and remaining login attempts are displayed. |
| 3 | Empty fields | Form rejects submission and displays validation feedback. |
| 4 | Account lockout | Three failed attempts trigger a 30-second lockout. |
| 5 | Password visibility | User can show and hide the password. |

## Test Execution

Install dependencies:

```bash
npm install
npx playwright install chromium
```

Run automated tests:

```bash
npx playwright test
```

Generate and open the HTML report:

```bash
npx playwright show-report
```

## Execution Results

**Initial execution: 23 December 2026**

| Metric | Result |
|---|---:|
| Total tests | 5 |
| Passed | 5 |
| Failed | 0 |
| Execution time | 15.4 seconds |

**Status: All automated tests passed.**

## Scope and Limitations

This initial automation suite focuses on the login interface and its immediate behaviours.

Password recovery, identity verification, session management across devices and broader security scenarios are not covered by this automation suite.

The tests were executed against a public demo application, not a production banking system.

## Future Improvements

- Automate password recovery scenarios.
- Expand authentication negative testing.
- Add API-level authentication tests.
- Integrate automated tests into a CI/CD pipeline.
- Improve test coverage and reporting.