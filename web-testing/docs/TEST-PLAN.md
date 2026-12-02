# Test plan — Lead Desk

## Why I built this

This demo represents a small team's enquiry list. I want to check that someone can find an existing contact, add a new enquiry and get useful feedback if they enter incomplete details.

## What is covered

- The dashboard opens and shows its three sample enquiries.
- Search finds a contact or company and shows a helpful empty state when nothing matches.
- The add-lead form catches a missing name or malformed email.
- A valid enquiry appears at the top of the list and updates the displayed count.
- Cancel closes the form without adding anything.

## Test setup

- App: local demo served at `http://127.0.0.1:4173`
- Browser automation: Playwright Test
- Browser: Chromium
- Data: fictional sample contacts only

## Test cases

| ID | User action | Expected result |
|---|---|---|
| LD-01 | Open the dashboard | Page heading and three sample leads are visible |
| LD-02 | Search for `Vertex` | Priya Shah is shown; unrelated rows are hidden |
| LD-03 | Search for a value with no match | A clear no-results message appears |
| LD-04 | Submit a malformed email | An inline error appears and the form stays open |
| LD-05 | Add a lead with a valid email | New row appears, count changes from 3 to 4, confirmation appears |
| LD-06 | Open the form and select Cancel | Form closes and the list is unchanged |

## Run the tests

```bash
npm install
npx playwright install chromium
npm test
npm run report
```

## Boundaries

This is a front-end demo. New records live only in browser memory and disappear on refresh. The current suite targets desktop Chromium; it is not a cross-browser, security, performance or accessibility certification. For a client project, I would add the agreed browsers, real API behaviour, permissions and regression cases to the test scope.
