# Vasper Energy — website

B2B solar equipment sourcing and distribution site built with Next.js 15 (App Router), React 19, TypeScript and Tailwind CSS v4.

## Requirements

- Node.js 20 or newer (Next.js 15 needs at least 18.18)
- npm 10 or newer

Check your versions:

```bash
node -v
npm -v
```

## Run the project locally

1. Clone the repository and move into it:

   ```bash
   git clone https://github.com/nipun-io/solar_supply.git
   cd solar_supply
   ```

2. Install dependencies from the lockfile:

   ```bash
   npm ci
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open <http://localhost:3000> in your browser. Pages hot-reload as you edit files under `app/`, `components/` and `lib/`.

To stop the server, press `Ctrl+C` in the terminal.

## Production build

```bash
npm run build
npm run start
```

`npm run build` writes the optimised build to `.next/`, and `npm run start` serves it on <http://localhost:3000>.

## Checks

```bash
npm run typecheck   # TypeScript, no emit
```

## Environment variables

The site runs with no configuration. The enquiry form (`/contact`) posts to `/api/enquiry`, which validates the submission and then forwards it only if a destination is set:

| Variable | Required | Purpose |
| --- | --- | --- |
| `ENQUIRY_WEBHOOK_URL` | No | Endpoint that receives enquiry JSON (form service, CRM, automation). Without it the API validates and returns `delivered: false`, and nothing is stored. |

Put local values in `.env.local` (already git-ignored):

```bash
ENQUIRY_WEBHOOK_URL=https://example.com/webhook
```

Restart `npm run dev` after changing environment variables.

## Project structure

| Path | Contents |
| --- | --- |
| `app/` | Routes, layout, metadata, sitemap, robots, Open Graph image, enquiry API |
| `components/` | Header (fixed navigation island), footer, shared UI and home page sections |
| `lib/content.ts` | Product categories, copy, FAQs and market data |
| `lib/site.ts` | Business contact details used across the site |
| `app/globals.css` | Design tokens, gradients, buttons and motion rules |

## Contact details

Phone, email and address live in `lib/site.ts`. Change them there rather than in individual pages.

## Deployment

Any host that supports Next.js works (Vercel, Node server, container). Build with `npm run build` and serve with `npm run start`.
