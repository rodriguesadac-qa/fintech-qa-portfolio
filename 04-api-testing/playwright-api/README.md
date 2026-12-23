# API Automation Testing — Playwright

## Overview

This project contains automated API tests developed with Playwright and JavaScript, using the public Restful Booker API.

The objective is to validate API functionality, data integrity, authentication and authorization mechanisms through automated tests.

## Tech Stack

- JavaScript
- Playwright Test
- REST API
- JSON
- Git and GitHub

## API Under Test

Restful Booker: https://restful-booker.herokuapp.com

## Test Coverage

| HTTP Method | Scenario |
|---|---|
| GET | Retrieve the booking list |
| GET | Retrieve a specific booking |
| POST | Create a new booking |
| POST | Authenticate and retrieve a token |
| PUT | Update a booking with valid authentication |
| PUT | Reject an update without authentication |
| PUT | Reject an update with an invalid token |
| PATCH | Partially update an existing booking |
| DELETE | Delete a booking with valid authentication |
| DELETE | Reject deletion without authentication |

## Project Structure

```text
playwright-api/
├── helpers/
│   └── booking.helpers.js
├── tests/
│   └── booking.spec.js
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.js
└── README.md
```

## Installation

Clone the repository and navigate to this project directory.

Install dependencies:

```bash
npm install
```

## Run Tests

Execute all API tests:

```bash
npm test
```

## Test Results

Latest execution:

- Total tests: 10
- Passed: 10
- Failed: 0

## Key QA Practices

- Positive and negative testing
- HTTP status code validation
- Response body validation
- Authentication and authorization testing
- Data integrity verification
- Reusable helper functions
- Automated API regression testing

## Limitations

This project uses a public demonstration API. Its availability, data and behaviour may change independently of the test suite.

The credentials used are demonstration credentials and are not associated with real user accounts.

## Author

QA Automation Portfolio — [GitHub](https://github.com/rodriguesadac-qa/fintech-qa-portfolio)