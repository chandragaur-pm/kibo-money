import Link from "next/link";
import { SITE, acceptingApplications } from "@/lib/site";
import GrievanceForm from "@/components/GrievanceForm";

export const metadata = { title: "Raise a complaint", description: "Raise a complaint with Kibo Money and get a reference number. See how we handle complaints and when you can go to the RBI Ombudsman." };

export default function Grievance() {
  const g = SITE.grievance;
  return (
    <div className="wrap page narrow">
      <section className="pagehead">
        <p className="eyebrow">Grievance redressal</p>
        <h1>Raise a <b>complaint</b></h1>
        <p className="lead">Submit your complaint and get a reference number. We will reply within {g.responseDays}.</p>
      </section>
      <GrievanceForm days={g.responseDays} />
      <h3>Email us</h3>
      <p>
        {g.name ? <><b>{g.name}</b>, grievance officer<br /></> : null}
        Email <a href={`mailto:${g.email}`}>{g.email}</a>
        {g.phone ? <><br />Phone <a href={`tel:${g.phone.replace(/\s/g, "")}`}>{g.phone}</a></> : null}
        {g.address ? <><br />{g.address}</> : null}
      </p>
      <h3>Complaint about a loan</h3>
      <p>
        Tell the lender too: it decides approval, pricing and repayment.
        {acceptingApplications && <> Lender contacts are on our <Link href="/lenders">lending partners</Link> page.</>}{" "}
        If a regulated lender hasn&apos;t resolved it in 30 days, you can go to the{" "}
        <a href="https://cms.rbi.org.in" target="_blank" rel="noopener noreferrer">RBI Ombudsman</a>.
      </p>
    </div>
  );
}
