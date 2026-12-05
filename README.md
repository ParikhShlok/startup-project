# Founders & Builders landing page

A single-page community site built with Next.js App Router, React, and TypeScript.

## Install and run

```bash
npm install
npm run dev
```

Open http://localhost:3000. Create a production build with `npm run build`, then run it with `npm start`.

## Application form

The client sends a JSON POST through `app/lib/application-service.ts`. Configure `NEXT_PUBLIC_N8N_APPLICATION_WEBHOOK` in `.env.local` with the n8n production webhook URL when the workflow is ready. `.env.example` is a template with no credentials or endpoint. The public variable is necessarily visible to browsers; it must contain only the webhook URL, never an API secret. Use n8n-side validation and abuse protection before accepting real submissions.

Without an endpoint, the form explains that applications are not connected and sends no data. A successful 2xx response shows the confirmation state; network and non-2xx responses show a retryable error. The form does not save application details in browser storage.

## Applicant fields

Required: full name, work email, company/project, role, what they are building, and what they want or need next. Optional: website, LinkedIn/X profile, and a separately consented newsletter opt-in.

## Before connecting n8n

- Import and configure the inactive starter workflow in [`n8n/README.md`](n8n/README.md).
- Create and secure the n8n webhook; validate, deduplicate, and rate-limit submissions server-side and protect against spam.
- Set `NEXT_PUBLIC_N8N_APPLICATION_WEBHOOK` in the deployment environment only after the storage branch is connected and tested.
- Configure the workflow to return a success HTTP status only after it accepts a submission. Set CORS for the deployed site origin if the webhook uses cross-origin browser requests.
- Review the privacy wording and supply real contact/social links before launch.
- Test against a staging/mock webhook first. Never put credentials in this frontend.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm start` — production server
