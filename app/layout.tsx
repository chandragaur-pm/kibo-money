import "./globals.css";
import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { SITE, acceptingApplications } from "@/lib/site";
import EmailCapture from "@/components/EmailCapture";
import Cta from "@/components/Cta";
import { Analytics } from "@vercel/analytics/next";

const DESCRIPTION =
  "Kibo means hope. Credit for first-time borrowers, thin credit files and irregular income: see the real cost of a loan, compare lenders and share your details only with the ones you choose.";
export const metadata: Metadata = {
  metadataBase: new URL(SITE.baseUrl),
  title: { default: "Kibo Money — Every story deserves credit", template: "%s · Kibo Money" },
  description: DESCRIPTION,
  applicationName: "Kibo Money",
  openGraph: {
    type: "website",
    siteName: "Kibo Money",
    locale: "en_IN",
    title: "Kibo Money — Every story deserves credit",
    description: DESCRIPTION,
  },
  twitter: { card: "summary_large_image", title: "Kibo Money — Every story deserves credit", description: DESCRIPTION },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#1f4278" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="top">
          <div className="wrap">
            <Link href="/" className="logo-img" aria-label="Kibo Money home"><img src="/kibo-logo.svg" alt="Kibo Money" width={168} height={40} /></Link>
            <nav>
              <Link href="/how-it-works">How it works</Link>
              {acceptingApplications && <Link href="/lenders">Lenders</Link>}
              <Link href="/tools/loan-cost">Loan cost</Link>
              <Link href="/tools/credit-score">Credit score</Link>
              <Link href="/stay-safe">Stay safe</Link>
              <Link href="/blog">Blog</Link>
              <Link href="/partners">Kibo Partners</Link>
              <Link href="/login">Sign in</Link>
              {SITE.lendingLive ? (
                <Link href="/apply" className="btn small navcta">Get a loan</Link>
              ) : (
                <Link href="/waitlist" className="btn small navcta">Join waitlist</Link>
              )}
            </nav>
          </div>
        </header>
        <div className="note-strip" aria-hidden="true" />
        {SITE.demo ? (
          <div className="demo-bar">
            <div className="wrap">
              <b>Demo site.</b> Kibo Money is pre-launch: lenders shown here are fictional and no real loans are offered.{" "}
              <Link href="/demo">Try the customer and partner journeys</Link>
            </div>
          </div>
        ) : null}
        <main>{children}</main>
        <footer>
          <div className="wrap">
            <div className="foot-news">
              <div>
                <h4>The Kibo Money newsletter</h4>
                <p>Plain-English guides on loans, credit scores and what borrowing really costs.</p>
              </div>
              <EmailCapture mode="newsletter" source="footer" variant="inline" title="Get it in your inbox" />
            </div>
            <div className="footgrid">
              <div>
                <div className="logo-img"><img src="/kibo-logo.svg" alt="Kibo Money" width={150} height={36} /></div>
                <p>{SITE.tagline} Kibo means hope: we help people banks pass by find lenders who will take a fair look.</p>
              </div>
              <div>
                <h4>Borrowers</h4>
                {SITE.lendingLive ? <Link href="/apply">Check eligibility</Link> : <Link href="/waitlist">Join the waitlist</Link>}
                <Link href="/how-it-works">How it works</Link>
                {acceptingApplications && <Link href="/lenders">Our lending partners</Link>}
                <Link href="/tools/loan-cost">Real loan cost calculator</Link>
                <Link href="/tools/credit-score">Credit score guide</Link>
                <Link href="/faq">FAQs</Link>
                <Link href="/blog">Blog</Link>
              </div>
              <div>
                <h4>Company</h4>
                <Link href="/about">About Kibo</Link>
                <Link href="/partners">Kibo Partners</Link>
                <Link href="/lend">Lend with Kibo</Link>
                <Link href="/contact">Contact us</Link>
              </div>
              <div>
                <h4>Legal</h4>
                <Link href="/terms">Terms of use</Link>
                <Link href="/privacy">Privacy &amp; consent</Link>
                <Link href="/grievance">Grievance redressal</Link>
                <Link href="/how-we-rank">How we rank lenders</Link>
                <Link href="/stay-safe">Stay safe from fraud</Link>
              </div>
            </div>
            {SITE.demo ? (
              <p className="legal">
                {SITE.brand} is a pre-launch project and is not yet offering loans. This demo uses fictional lenders and
                sample data. When live, loans will be offered, approved and disbursed solely by RBI-regulated lenders, with
                Kibo Money acting as a lending service provider. We will never charge borrowers a fee or guarantee approval.
              </p>
            ) : SITE.lendingLive && SITE.legalName ? (
            <p className="legal">
              {SITE.brand} is a loan marketplace operated by {SITE.legalName}{SITE.cin ? ` (CIN ${SITE.cin})` : ""}, acting as a lending
              service provider. Loans are offered, approved and disbursed solely by the RBI-regulated lenders listed on
              our <Link href="/lenders">lending partners</Link> page; terms, pricing and approval are decided by them.
              Offers shown are indicative. We never charge borrowers a fee and never guarantee approval.
            </p>
            ) : (
            <p className="legal">
              {SITE.brand} is launching soon and is not yet taking loan applications. Loans will be offered, approved and
              disbursed solely by RBI-regulated lenders, with {SITE.brand} acting as a lending service provider. We will
              never charge borrowers a fee and never guarantee approval.
            </p>
            )}
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
