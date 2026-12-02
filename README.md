# Lead handling & quality checks — portfolio demos

**Live demo:** [Lead Desk app](https://kunal4060.github.io/portfolio-humanised/)

I put these two small projects together to show how I approach everyday automation and QA work. The example is based on a simple situation: a small team receives enquiries from its website and needs a reliable way to check them and keep track of follow-ups.

Both projects are practice builds using fictional people and companies. They are intended to make the workflow and testing approach easy to review; they are not previous paid client work or production systems.

## 1. Website enquiry workflow (n8n)

A website sends a new enquiry to an n8n webhook. The workflow tidies up the submitted details, checks that a name and valid email address are present, then returns a clear response. Valid and invalid submissions take separate paths.

**Included:** importable workflow JSON, sample requests, expected responses and notes on what would need to be added before a real launch.

## 2. Lead Desk (web app + Playwright)

Lead Desk is a small browser-based demo for a team that wants to see recent enquiries, search by contact or company, and add a new lead. Playwright tests cover the main user journeys and a few common mistakes, such as submitting an invalid email address.

**Included:** the demo app, Playwright test suite, test plan, bug-report template and visual reference screenshots.

## Run the projects

### n8n

1. Open n8n and choose **Workflows → Import from File**.
2. Import `n8n-automation/lead-intake-validation.json`.
3. Open the Webhook node and use its test URL while trying the sample requests.
4. Check the execution view and response for both the valid and invalid examples.

The workflow currently validates and responds; it does not save enquiries or send notifications. Those steps depend on the client's CRM, email provider, field mapping and credentials.

### Lead Desk and browser tests

You will need Node.js 18 or newer.

```bash
cd web-testing
npm install
npx playwright install chromium
npm test
```

To open the app without running the tests:

```bash
npm run start
# visit http://127.0.0.1:4173
```

## What I would confirm before doing this for a client

- Where enquiries should be stored and which fields are required
- Whether duplicate enquiries should be flagged
- Who should receive notifications and by which channel
- Which browsers and devices need to be supported
- The test/staging URL, test accounts and acceptance criteria
- How failed workflow runs should be reported and retried

I would also agree on access, data handling, expected results and scope before making changes to a live system. Never put client passwords or API keys in the project files.

## Current limitations

The n8n workflow is a starter flow and has no database, CRM, email integration, authentication or rate limiting. Lead Desk keeps newly added records in browser memory, so a refresh resets them. The Playwright tests are included but need to be run locally; see `web-testing/EXECUTION-NOTES.md` for the current verification status.
