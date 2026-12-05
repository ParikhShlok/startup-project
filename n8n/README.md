# Start the n8n connection

This starter workflow accepts the landing-page payload and validates its shape. It contains no credentials and is **inactive**. Valid submissions receive `503` until a storage step is connected, so the form cannot tell applicants that an unrecorded application was received. Invalid payloads receive `400`.

## Import and configure

1. In n8n, open **Workflows → Import from File** and choose `founder-application-intake.workflow.json`.
2. Open **Application Webhook**. For the first check, choose the Test URL and select **Listen for Test Event**. n8n provides separate test and production URLs; the production webhook is registered when its workflow is published.
3. Set **Allowed Origins (CORS)** to the exact origin you are testing from. The starter allows `http://localhost:3000`. Before launch, replace it with your actual site origin. CORS controls browser access; it does not prevent direct requests or replace anti-abuse controls.
4. Connect the valid branch to your Applications database and map the `application` object. The field names match the frontend payload: `fullName`, `workEmail`, `company`, `website`, `profile`, `role`, `building`, `needs`, and `newsletterOptIn`.
5. Only after the application is successfully stored, configure the success response node to return a 2xx response such as `202` with `{ "accepted": true }`. Keep validation/storage failures non-2xx so the frontend shows its retryable error.
6. Test with synthetic data in the test URL. Confirm invalid fields return `400`, and valid fields are actually stored before changing the valid response from `503`.
7. Publish/activate only when persistence, duplicate handling, anti-spam protection, CORS, and response behavior are configured.

Use this non-personal sample body while testing:

```json
{
  "fullName": "Example Builder",
  "workEmail": "builder@example.invalid",
  "company": "Sample Project",
  "website": "",
  "profile": "",
  "role": "Builder",
  "building": "A sample application payload for checking the workflow.",
  "needs": "Verify the field mapping before connecting a database.",
  "newsletterOptIn": false
}
```

## Connect the website

Copy the **production** webhook URL from the Webhook node into `.env.local`:

```dotenv
NEXT_PUBLIC_N8N_APPLICATION_WEBHOOK=https://your-n8n-host.example/webhook/your-generated-path
```

The URL above is an example shape, not a working endpoint. Do not add API credentials to this public frontend variable. Restart the Next.js development server after editing `.env.local`; set the same variable in the hosting environment for production.

The browser sends JSON, which causes a CORS preflight. Keep the n8n allowed origin matched to the website. Avoid `*` for a public production workflow. Because a browser-visible webhook URL is callable by automated clients, add duplicate detection, request/rate controls, and bot protection (for example, a server-verified Turnstile token) before collecting real applications. A server-side proxy can keep the n8n URL out of browser code if you choose to add one.

## What is intentionally not wired yet

- Notion/Application database credentials and field mapping
- Duplicate-email detection and bot/rate limiting
- Receipt email and newsletter subscription processing
- Approval/rejection workflows, Discord invitations, and member referral handling

These require your n8n workspace, destination database, and service accounts. Keep those credentials inside n8n, never in the site.

## Official n8n references

- [Webhook node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/)
- [Respond to Webhook node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.respondtowebhook/)
- [Import and export workflows](https://docs.n8n.io/build/manage-workflows/export-and-import/)
