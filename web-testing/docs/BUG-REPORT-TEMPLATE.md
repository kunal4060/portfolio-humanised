# Bug report template

I use this format so another person can reproduce the issue without having to guess what I did.

- **Reference:** BUG-001
- **Summary:** One sentence describing the problem
- **Where it happened:** Page, build/version, browser and device
- **Priority:** Critical / High / Medium / Low
- **Before starting:** Account, data or setup needed
- **Steps:** Numbered steps that reproduce the issue
- **Expected:** What I thought should happen
- **Actual:** What happened instead
- **Evidence:** Screenshot, short recording, console or network details
- **Can it be repeated?:** Always / Sometimes / Once
- **Status:** New / Investigating / Fixed / Ready to retest / Closed
- **Retest:** Result, build and date

## Example structure (not a confirmed defect)

- **Reference:** BUG-EXAMPLE-01
- **Summary:** Form accepts an email address without a valid domain
- **Where it happened:** Lead Desk local demo, Chromium desktop
- **Priority:** Medium
- **Before starting:** Dashboard is open and Add a lead form is visible
- **Steps:** Enter a contact name, enter an invalid email value, then select Save lead
- **Expected:** The form explains the email needs correcting and does not add a row
- **Actual:** Record the observed result after reproducing it
- **Evidence:** Attach a screenshot or Playwright trace
- **Status:** Example only — verify against the running build before logging as a real bug
