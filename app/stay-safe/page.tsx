import Art from "@/components/Art";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Stay safe from loan fraud",
  description: "How to spot a fake loan offer, and where to report fraud.",
};

const never = [
  "Ask for an OTP, PIN or password over a call, SMS or WhatsApp.",
  "Ask you to pay any fee, deposit or 'processing charge' to get a loan approved.",
  "Ask you to send money to a personal bank account or UPI ID.",
  "Ask for access to your contacts, photos or gallery.",
];

const signs = [
  "A loan 'approved' before you've applied or shared any documents.",
  "Pressure to decide in minutes, or offers that expire 'today only'.",
  "No lender name, or a lender you can't find on RBI's lists.",
  "An app that asks for far more permissions than a loan needs.",
  "An agent who won't give a business name, address or official email.",
];

export default function StaySafe() {
  return (
    <div className="wrap page narrow">
      <section className="pagehead">
        <p className="eyebrow">Fraud awareness</p>
        <h1>Stay safe. <b>Borrow with your eyes open.</b></h1>
        <p className="lead">
          Fake loan apps and fake agents target people who need money fast. A few simple checks protect you, whoever you
          borrow from.
        </p>
      </section>

      <section className="artrow"><Art name="never" /><div>
      <h2>Kibo Money will never</h2>
      <ul>{never.map((n) => <li key={n}>{n}</li>)}</ul>
      <p>
        Kibo Partners (our DSAs) aren&apos;t allowed to charge you any fee either. Loans are always paid by the lender straight
        into your own bank account.
      </p>
      </div></section>

      <section className="artrow"><Art name="safe" /><div>
      <h2>Warning signs of a fake loan offer</h2>
      <ul>{signs.map((s) => <li key={s}>{s}</li>)}</ul>
      <p>
        Read more: <Link href="/blog/spot-a-fake-loan-app">How to spot a fake loan app, and what a real one must show you</Link>.
      </p>
      </div></section>

      <section className="artrow"><Art name="kfs" /><div>
      <h2>Check before you share anything</h2>
      <ul>
        <li>You can check whether a company is regulated on RBI&apos;s Sachet portal (sachet.rbi.org.in).</li>
        <li>Regulated lenders must give you a key fact statement with the APR before you sign. No KFS, no loan.</li>
        <li>Before we take any applications, we will publish the name and RBI registration details of every lender on Kibo Money.</li>
      </ul>
      </div></section>

      <section className="artrow"><Art name="help" /><div>
      <h2>If something feels wrong</h2>
      <ul>
        <li><b>Lost money to fraud?</b> Call the national cyber crime helpline 1930 straight away, or report at cybercrime.gov.in.</li>
        <li><b>Someone claiming to be Kibo Money?</b> Write to <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a> and our <Link href="/grievance">grievance desk</Link> will look into it.</li>
        <li><b>Unresolved complaint against a regulated lender?</b> You can escalate to the RBI Ombudsman at cms.rbi.org.in.</li>
      </ul>
      </div></section>

    </div>
  );
}
