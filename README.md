# Sylva Auris Terrarium Configurator

A standalone, single-page configurator built with Next.js, React, TypeScript and Tailwind CSS. The experience uses the Sylva Auris full-screen photographic selection stages and sends customer enquiries through Resend.

## Local development

```bash
npm install
npm run dev
```

## Deployment

Deploy this project as its own Next.js application and point `configure.sylvaauris.in` to that deployment. The app has no redirects to the main Sylva Auris site. Set `NEXT_PUBLIC_SITE_URL` to the configurator's canonical URL for canonical and sitemap metadata.

## Enquiry email

The `/api/enquiry` route sends to `contact@sylvaauris.in` with the subject `New Terrarium Customisation Enquiry | Sylva Auris`. Copy `.env.example` to `.env.local` and set:

- `NEXT_PUBLIC_SITE_URL`: public configurator URL.
- `EMAIL_API_KEY`: server-side Resend API key.
- `ENQUIRY_FROM_EMAIL`: verified sender address in Resend.

If the email credentials are missing or Resend rejects a request, the form displays an error and does not claim success.

## Checks

```bash
npx tsc --noEmit
npm run lint
npm run build
```
