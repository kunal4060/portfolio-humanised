# Test execution status

The Playwright test files are included and cover six core user journeys. They have not been run successfully in the build environment used to prepare this portfolio: browser navigation was restricted and installing the test dependency timed out.

Please run the commands below on a machine with Node.js and browser installation access before describing the suite as passing:

```bash
npm install
npx playwright install chromium
npm test
```

The PNG files in `screenshots/` are visual reference images for the demo interface. They are not evidence from a client environment or proof that the automated tests passed.
