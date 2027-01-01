import { Breadcrumbs } from "@/components/JsonLd";
import Art from "@/components/Art";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Loan fraud: how to spot fake loan offers and report them",
  description: "Check the signs of a fake loan app, call or agent before you apply. Know where to report loan fraud in India, including the 1930 helpline.",
};

const never = [
  "Ask for an OTP, PIN or password over a call, SMS or WhatsApp.",
  "Ask for any advance fee, deposit or processing charge to approve a loan.",
  "Ask you to send money to a personal bank account or UPI ID.",
  "Ask for access to your contacts, photos or gallery.",
];

const signs = [
  "Your loan is approved even before you apply or submit documents.",
  "The agent is forcing you to decide quickly or says the offer is valid only today.",
  "The bank or NBFC name is not given, or it is not in the RBI list.",
  "The app asks for access to contacts, photos or files.",
  "The agent does not share the company name, office address or official email.",
];

export default function StaySafe() {
  return (
    <div className="wrap page narrow">
      <Breadcrumbs trail={[["Loan fraud alert", "/stay-safe"]]} />
      <section className="pagehead">
        <p className="eyebrow">Loan fraud alert</p>
        <h1>How to stay safe from <b>loan fraud</b></h1>
        <p className="lead">
          Fake loan apps and agents target people who need money urgently. Please check these points before you apply for a loan anywhere.
        </p>
      </section>

      <section className="artrow"><Art name="never" /><div>
      <h2>Kibo Money will never</h2>
      <ul>{never.map((n) => <li key={n}>{n}</li>)}</ul>
      <p>
        Our DSA partners also cannot charge you any fee. The lender always transfers the loan amount directly to your bank account.
      </p>
      </div></section>

      <section className="artrow"><Art name="safe" /><div>
      <h2>How to identify a fake loan offer</h2>
      <ul>{signs.map((s) => <li key={s}>{s}</li>)}</ul>
      <p>
        Read more: <Link href="/blog/spot-a-fake-loan-app">How to spot a fake loan app, and what a real one must show you</Link>.
      </p>
      </div></section>

      <section className="artrow"><Art name="kfs" /><div>
      <h2>What to check before applying</h2>
      <ul>
        <li>You can check whether a company is regulated on RBI&apos;s Sachet portal (sachet.rbi.org.in).</li>
        <li>Regulated lenders must give you a key fact statement with the APR before you sign. Do not go ahead without it.</li>
        <li>Before we take any applications, we will publish the name and RBI registration details of every lender on Kibo Money.</li>
      </ul>
      </div></section>

      <section className="artrow"><Art name="help" /><div>
      <h2>Where to report loan fraud</h2>
      <ul>
        <li><b>Lost money to fraud?</b> Call the national cyber crime helpline 1930 straight away, or report at cybercrime.gov.in.</li>
        <li><b>Someone claiming to be Kibo Money?</b> Write to <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a> and our <Link href="/grievance">grievance desk</Link> will look into it.</li>
        <li><b>Unresolved complaint against a regulated lender?</b> You can escalate to the RBI Ombudsman at cms.rbi.org.in.</li>
      </ul>
      </div></section>

    </div>
  );
}
