# Kibo Money — Every story deserves credit

**Live:** [kibomoney.in](https://kibomoney.in) · pre-launch (waitlist and DSA onboarding open; loan applications open once the first RBI-regulated lending partner is live)

Kibo means hope in Japanese. Kibo Money is a lending marketplace and lending service provider (LSP) for people banks pass by: first-time borrowers, thin credit files, and gig, self-employed and small-business income. Borrowers come direct; DSAs and channel partners bring their offline customers. Both are matched to lenders, and the borrower decides which lenders see their details.

Built by [Chandra Gaur](https://www.linkedin.com/in/chandragaur-pm/), a lending product manager (Lendingkart, Airtel Financial Services, LeadSquared), as a working product, not a mock-up.

![Kibo Money home page](docs/screens/home.jpg)

**[See every page, with its address and a picture →](docs/PAGES.md)**

**About the company:** [Vision, mission and objectives](docs/VISION.md) | [What is ahead in 2027](docs/ROADMAP-2027.md) | [How we think](docs/HOW-WE-THINK.md)

## The problem

- **Borrowers:** "no credit history" gets treated as "bad credit". People apply blindly to app after app, collect credit checks and rejections, re-send the same documents, and wait with no update. Hidden costs (flat rates, "no-cost" EMI) and fake loan apps make it worse.
- **DSAs:** the same file re-entered on five lender portals, status chased on WhatsApp and Excel, payouts that arrive late or don't match, and lenders getting stricter about consent on sourced cases.

## What's built

| For | Feature |
|---|---|
| Borrowers | Email-only waitlist · real loan cost calculator (flat vs reducing, fixed/floating/hybrid, "no-cost" EMI with GST, APR, year-by-year schedule, CSV download) · credit score guide · plain-English blog |
| Borrowers (at launch) | Apply once with OTP verification → see matching lenders ranked by lowest starting rate → switch on lenders one by one (per-lender consent with exact text and timestamp) → withdraw anytime from "Your Kibo log" |
| DSAs and partners | Self-registration with admin verification · invite links · lead submission with an SMS consent link to the customer · case tracking to disbursal · payout calculated per case |
| Lenders | Portal showing only customers who chose them · case status updates |
| Admin | Partner approval, lender management, waitlist and newsletter subscribers with CSV export |
| Trust | [How we rank lenders](https://kibomoney.in/how-we-rank) (published ranking rules; commission never affects order) · [Stay safe from fraud](https://kibomoney.in/stay-safe) · grievance page · privacy and consent policy |

<p>
  <img src="docs/screens/loan-cost.jpg" width="49%" alt="Real loan cost calculator">
  <img src="docs/screens/partners.jpg" width="49%" alt="Kibo Partners page for DSAs">
</p>
<p>
  <img src="docs/screens/how-we-rank.jpg" width="49%" alt="How we rank lenders">
  <img src="docs/screens/credit-score.jpg" width="49%" alt="Credit score guide">
</p>
<p align="center"><img src="docs/screens/mobile-home.jpg" width="260" alt="Mobile home page"></p>

## Product decisions

- **Unbiased display by design.** RBI's Digital Lending Directions expect a multi-lender LSP to show matching offers fairly. Matching checks work type, age, income and loan size; ordering is lowest starting rate only. Commission (`payout_bps`) is stored for payouts and never read by the ranking code ([`lib`](lib)).
- **Consent per lender, not a data pool.** A DSA can't share a customer's data on their behalf: the customer verifies by OTP and switches on each lender themselves. Every consent stores its exact text, version and time.
- **No money touches Kibo.** Loans go from lender to borrower; Kibo is paid by lenders on disbursal. Borrowers and partners' customers never pay a fee.
- **Honest pre-launch mode.** Until a lender is live, `/apply` redirects to the waitlist and the API refuses applications. Company fields left empty are hidden rather than shown as placeholders.

## Stack

Next.js (App Router, TypeScript) · PostgreSQL (`pg`) · cookie sessions (`jose`) · `bcryptjs` · `zod` · Vercel (hosting, analytics) · Zoho Mail. Migrations in [`db/migrations`](db/migrations) run on every deploy via `scripts/migrate.mjs`.

## Run locally

```bash
npm install
export DATABASE_URL=postgres://user:pass@localhost/kibo SESSION_SECRET=$(openssl rand -hex 32)
DEMO_MODE=1 OTP_DEV_ECHO=1 node scripts/migrate.mjs   # DEMO_MODE=1 loads fictional demo lenders and partner
DEMO_MODE=1 OTP_DEV_ECHO=1 npm run dev               # http://localhost:3000
```

`DEMO_MODE=1` shows a demo banner, fictional lenders and on-screen OTPs. Never set it in production.

## Roadmap

1. PIN-code serviceability check before any OTP or personal details
2. Admin-editable lender eligibility rules (FOIR, employer category, product) with an optional consented bank-statement check
3. Soft-pull pre-qualification, then hard submission to the top one or two lenders only
4. Partner payout reconciliation against lender statements
5. India-region data hosting, DLT-registered SMS, DPDP-ready consent notice
6. Android and iOS apps once the first lender signs

## Disclaimer

Kibo Money is not a lender. Loans will be offered, approved and disbursed only by RBI-regulated lenders listed on the site.
