import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata = { title: "Contact us", description: "Contact Kibo Money for questions on loans, DSA partnership or lending partnership. Email hello@kibomoney.in." };

export default function Contact() {
  return (
    <div className="wrap page">
      <section className="pagehead">
        <p className="eyebrow">Contact</p>
        <h1>Contact <b>us</b></h1>
        <p className="lead">We reply to every email. Please do not share your OTP, PIN or passwords with anyone, including us.</p>
      </section>
      <p>Quick help: <Link href="/faq">FAQs</Link> and <Link href="/glossary">loan glossary</Link></p>
      <div className="grid two">
        <div className="card">
          <h3>Borrowers</h3>
          <p className="muted">Questions about your application or your Kibo log.</p>
          <p><a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a>{SITE.supportPhone ? <><br />{SITE.supportPhone}</> : null}<br /><span className="muted">{SITE.supportHours}</span></p>
        </div>
        <div className="card">
          <h3>Partners</h3>
          <p className="muted">DSAs, channel partners and lenders who want to work with us.</p>
          <p><a href={`mailto:${SITE.partnersEmail}`}>{SITE.partnersEmail}</a><br /><Link href="/partners">About Kibo Partners</Link></p>
        </div>
        <div className="card">
          <h3>Complaints</h3>
          <p className="muted">Unresolved issues go to our nodal grievance officer.</p>
          <p><Link href="/grievance">Grievance redressal</Link></p>
        </div>
        <div className="card">
          <h3>Follow us on X</h3>
          <p className="muted">Loan tips, EMI guides and updates on when applications open.</p>
          <p><a href={SITE.xUrl} target="_blank" rel="noopener noreferrer">{SITE.xHandle}</a></p>
        </div>
        <div className="card">
          <h3>{SITE.cin ? "Registered office" : "Location"}</h3>
          <p className="muted">{SITE.legalName ? <>{SITE.legalName}<br /></> : null}{SITE.cin ? <>CIN {SITE.cin}<br /></> : null}{SITE.address}</p>
        </div>
      </div>
    </div>
  );
}
