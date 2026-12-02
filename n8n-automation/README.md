# Website enquiry check — n8n

## The situation

Imagine a small business has a contact form on its website. When someone asks for a call or more information, the form sends the details to this workflow. The first step is to make sure the enquiry has the basics before another system handles it.

## What the workflow does

1. Receives a JSON request through a webhook.
2. Trims extra spaces and standardises the email address to lowercase.
3. Checks that the contact name and email address have been supplied and that the email looks valid.
4. Sends valid enquiries down the accepted path and returns the cleaned-up details.
5. Sends incomplete enquiries down the validation path and explains what needs correcting.

This version deliberately stops at validation. It does not write to a spreadsheet/CRM or email anyone, because those choices should be based on the business's actual process and access credentials.

## Try it in n8n

Import `lead-intake-validation.json` using **Workflows → Import from File**. Open the Webhook node, start a test execution, then send one of the sample requests to the test URL.

Valid example:

```bash
curl -X POST 'YOUR_WEBHOOK_URL' \
  -H 'Content-Type: application/json' \
  --data @sample-valid-lead.json
```

Invalid example:

```bash
curl -X POST 'YOUR_WEBHOOK_URL' \
  -H 'Content-Type: application/json' \
  --data @sample-invalid-lead.json
```

## What to look for

| Try this | Expected result |
|---|---|
| Name and valid email supplied | HTTP 200 and a cleaned-up lead object |
| Name left blank | HTTP 400 with a name validation message |
| Email is malformed | HTTP 400 with an email validation message |
| Name/email contain extra spaces | Spaces are trimmed before the response |
| Company or message omitted | Request is still accepted; optional values are empty strings |

## Before using a similar flow for a real business

I would confirm the required fields, destination system, duplicate-handling rules and who needs to be notified. A live workflow should also have appropriate authentication, rate limiting, error monitoring, secure credential storage and a data-retention policy.

The sample contacts are fictional and use reserved example email domains.
