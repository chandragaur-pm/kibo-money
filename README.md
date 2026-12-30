# Kibo Money (kibo.money) — Every story deserves credit (lending marketplace MVP)

Customers apply on the website/mweb, verify their phone by OTP, see matching lenders side by side and
choose which ones receive their details (a consent record is stored per lender). DSAs/channel partners
submit offline leads and the customer completes consent through an SMS link. Lenders see only customers
who chose them and update case status; payouts are computed on disbursal. Admin approves partners,
adds lenders and sees revenue.

Stack: Next.js (App Router, TypeScript), PostgreSQL via `pg`, cookie sessions (`jose`), `bcryptjs`, `zod`.

## Run locally
```bash
npm install
cp .env.example .env.local          # set DATABASE_URL, SESSION_SECRET (32+ chars), ADMIN_*
export $(grep -v '^#' .env.local | xargs)
npm run migrate
npm run seed:demo                   # admin + 3 FICTIONAL demo lenders + 1 demo partner
npm run dev                         # http://localhost:3000
npm run test:e2e                    # 53 checks against the running dev server
```
Demo logins (password `demo-pass-12345`): `lender.alpha@example.com`, `lender.beta@example.com`,
`lender.gamma@example.com`, `partner.demo@example.com`. Admin: your `ADMIN_EMAIL`/`ADMIN_PASSWORD`.
`OTP_DEV_ECHO=1` shows the OTP on screen in dev only; it is ignored when `NODE_ENV=production`.

## Deploy (suggested)
1. Create a managed Postgres (Neon / Supabase / RDS). Set `DATABASE_SSL=1` if required. Run `npm run migrate && npm run seed` once against it (use `seed`, not `seed:demo`).
2. Deploy the app to Vercel, Netlify (Next.js runtime) or any Node host. Environment variables: `DATABASE_URL`, `DATABASE_SSL`, `SESSION_SECRET`, `APP_URL` (your https domain). Do NOT set `OTP_DEV_ECHO`.
3. Point your domain at it. HTTPS is required (session cookies are `secure` in production).

## Before real customers use it (must do)
- **SMS OTP**: implement `sendSms` in `lib/otp.ts` with a DLT-registered provider (MSG91, Gupshup, Twilio). Until then, production OTPs are not delivered.
- **Legal**: have a fintech lawyer review the consent text (`lib/consent.ts`), privacy and grievance pages, and your LSP agreements. Replace the placeholder grievance officer.
- **Lender agreements**: add a lender only after a signed LSP agreement. Each lender must report your app/website to RBI as a digital lending app. Replace the fictional demo lenders.
- **Fees**: do not charge borrowers; revenue is lender payout only.
- **Rate limits**: `lib/http.ts` uses in-memory limits. Move to Redis/Upstash before running more than one instance.
- **Data retention & deletion**: define a retention policy and a deletion process for DPDP; consent withdrawal currently stops sharing and hides cases from lenders but does not purge rows.
- **Backups, monitoring, error tracking, security review / pentest.**

## Not built yet (next phases)
CSV bulk upload for partners, lender API/webhook integration (today lenders use the portal), credit bureau pull, document upload, payout settlement/invoicing, partner KYC/agreement e-sign, Android app (wrap this PWA first, after lender agreements exist for Play Store), cards/insurance/credit-score modules.

## Layout
- `db/migrations/` — schema and demo data, applied in order by `npm run migrate`; tables: users, partners, lenders, leads, otps, consents, cases, audit_log
- `lib/matching.ts` — eligibility rules (payout never influences order)
- `app/api/**` — route handlers; `app/**/page.tsx` — pages; `scripts/` — migrate, seed, e2e
