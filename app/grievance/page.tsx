import Link from "next/link";
import { SITE, acceptingApplications } from "@/lib/site";

export const metadata = { title: "Grievance redressal" };

export default function Grievance() {
  const g = SITE.grievance;
  return (
    <div className="wrap page narrow">
      <section className="pagehead">
        <p className="eyebrow">Legal</p>
        <h1>Grievance redressal</h1>
        <p className="lead">If something went wrong, tell us. We aim to resolve complaints within {g.responseDays}.</p>
      </section>
      <div className="card">
        <h3>Nodal grievance officer</h3>
        <p>
          {g.name ? <><b>{g.name}</b><br /></> : null}
          Email: <a href={`mailto:${g.email}`}>{g.email}</a>
          {g.phone ? <><br />Phone: {g.phone}</> : null}
          {g.address ? <><br />Write to: {g.address}</> : null}
        </p>
      </div>
      <h3>How to raise a complaint</h3>
      <ol>
        <li>Email the grievance officer with your registered mobile number and a short description.</li>
        <li>You get an acknowledgement with a reference number.</li>
        <li>We investigate and reply within {g.responseDays}.</li>
      </ol>
      <h3>Complaints about a loan</h3>
      <p>
        Issues with a loan itself (approval, pricing, repayment or recovery) should also be raised with the lender that
        offered it.{acceptingApplications && <> Each lender&apos;s details are on our <Link href="/lenders">lending partners</Link> page.</>}
      </p>
      <h3>If you are not satisfied</h3>
      <p>
        If your complaint against a regulated lender is not resolved within 30 days, you may approach the Reserve Bank of
        India under its Integrated Ombudsman Scheme at cms.rbi.org.in.
      </p>
    </div>
  );
}
