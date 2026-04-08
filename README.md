# Ezra QA Assessment — BDD Automation Framework

## Project Overview

BDD automation framework for Ezra's take home assessment (booking flow), built with **Cucumber**, **Playwright**, and **TypeScript** using Page Object Model.

---

## Documentation

- [`docs/TEST_PLAN.md`] — 15 test cases + top 3 explanations
- [`docs/SECURITY_STRATEGY.md`] — IDOR test case, HTTP requests, security strategy

---

## Setup

```bash
npm install
npx playwright install chromium



## Running Tests

| Command                 | Description                           |
|-------------------------|---------------------------------------|
| npm test                | Run all tests                         |
| npm run test:smoke      | Run smoke tests                       |
| npm run test:regression | Run regression suite                  |
| npm run test:payment    | Run payment failure tests             |
| npm run test:headed     | Run with browser visible              | 
| npm run report          | Opens the HTML report in your browser |

---

## Test Coverage

| Test Case | Description                             |
|-----------|-----------------------------------------|
| TC1       | Complete booking with valid card        |
| TC2       | Declined card shows error               |
| TC3       | Empty required fields block progression |
| TC4       | No plan selected blocks progression     |
| TC7       | Expired card rejection                  | 
| TC8       | Location selection validation           |
| TC9       | Insufficient funds rejection            |
| TC10      | Invalid card number                     |
| TC11      | Incorrect CVC rejection                 |
| TC12      | Date selection validation               |
| TC13      | Time slot selection validation          |
| TC14      | Mobile viewport usability               |
| TC15      | Promo code field interaction            |

---

## Framework Structure

ezra-qa-assessment/
│
├── config/                                 # Centralized configuration
│   └── credentials.ts                      # Credentials management
│
├── docs/                                   #  Written deliverables
│   ├── TEST_PLAN.md                        # 15 test cases + top 3 explanations
│   └── SECURITY_STRATEGY.md                # IDOR test, HTTP requests, security strategy
│
├── features/                               # Gherkin feature files
│   ├── booking-happy-path.feature          # TC1: Happy path scenarios
│   ├── payment-failures.feature            # TC2, TC7, TC9, TC10, TC11
│   └── validation-tests.feature            # TC3, TC4, TC8, TC12, TC13, TC14, TC15
│
├── step-definitions/                       # Step implementations
│   ├── combined-steps.ts                   # Main step definitions (login, booking flow, confirmation)
│   ├── payment-steps.ts                    # Payment-specific steps
│   └── validation-steps.ts                 # Validation-specific steps
│
├── pages/                                  # Page Object Model
│   ├── MemberPortalLoginPage.ts            # Login page object
│   ├── MemberDashboardPage.ts              # Dashboard page object
│   ├── PlanSelectionPage.ts                # Plan selection page object
│   ├── LocationDateTimeSelectionPage.ts    # Location, Date, Time selection page object
│   ├── PaymentPage.ts                      # Payment page object
│   └── ConfirmationPage.ts                 # Confirmation page object
│
├── fixtures/                               # Test data
│   ├── member-factory.ts                   # Dynamic member data generator
│   └── stripe-cards.ts                     # Stripe test card constants
│
├── hooks/                                  # Cucumber hooks
│   └── hooks.ts                            # Browser lifecycle management
│
├── reports/                                # Test reports (generated)
│   └── cucumber-report.html                # HTML test report
│
├── .env.example                            # Environment variable template
├── .gitignore                              # Git ignore file
├── cucumber.json                           # Cucumber configuration
├── playwright.config.ts                    # Playwright configuration
├── package.json                            # Dependencies and scripts
├── tsconfig.json                           # TypeScript configuration
└── README.md                               # Project documentation











