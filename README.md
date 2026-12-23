# Indelible Technologies Website

The official company website for Indelible Technologies, a Malawi-based technology company that develops and operates its own software products while also delivering custom software and web solutions for clients.

**Official website:** https://indelibletechmw.web.app  
**Company tagline:** Innovate. Build. Empower.

## What the website includes

- Company overview, engineering capabilities, and custom software services
- Product portfolio and solution descriptions
- Guided homepage enquiry builder for product-specific WhatsApp enquiries
- Portfolio case studies with product-interface screenshots
- Project pricing and quote-request information
- Contact and newsletter interfaces
- Responsive navigation, metadata, sitemap, and crawler rules

## Proprietary products

Indelible Technologies develops and maintains its own software products, including:

- **MsikaFlo** — retail point-of-sale, inventory, and shop operations. Public storefront: https://msikaflo.web.app
- **Teachers Bank** — cooperative and institutional financial workflows. Website: https://teachers-bank.vercel.app/
- **SecSchoolHub** — secondary-school administration and academic workflows.
- **IndeMarket** — a multi-vendor digital marketplace. Website: https://indemarket.vercel.app/

These products are separate from this company website and have their own hosting and data environments.

## Technology

- **Framework:** Next.js App Router with static export
- **UI:** React, Tailwind CSS, Framer Motion, and Lucide icons
- **Website hosting:** Firebase Hosting
- **Firebase project:** `indelible-tech`
- **Firebase Hosting target:** `indelibletechmw`
- **Static output directory:** `out`

The company website repository and its deployment are separate from the production data and hosting of the MsikaFlo, Teachers Bank, SecSchoolHub, and IndeMarket products.

## Local development

Requirements: a compatible Node.js version, npm, and any environment configuration required by the application.

1. Clone this repository.
2. Install dependencies with `npm install`.
3. Configure local environment variables without committing credentials.
4. Start the development server with `npm run dev`.
5. Open http://localhost:3000.

Useful scripts:

- `npm run dev` — run the local development server.
- `npm run lint` — run ESLint.
- `npx next build` — create the static export in `out`, as configured in `next.config.js`.

**Database safety:** The package-level `npm run build` script currently invokes `prisma db push` before Next.js builds. That command can change the schema of whichever database is configured in the environment. Do not use it for routine static-site builds or point it at production data without a deliberate migration review. The Firebase Hosting workflow currently runs `npx next build` instead.

## Deployment

The official production destination is:

https://indelibletechmw.web.app

GitHub Actions deploys the static export to Firebase Hosting target `indelibletechmw` in Firebase project `indelible-tech` when changes are pushed to `main`.

Development should be completed and checked on a separate branch before merging to `main`. Do not deploy experimental changes directly to production.

## Configuration and security

- Keep database URLs, email credentials, service-account material, and other secrets out of source control.
- Do not disable Firebase security rules as a deployment workaround.
- Test contact, newsletter, and any backend-dependent functionality against an appropriate non-production environment.
- Review deployment checks before treating a change as live.
