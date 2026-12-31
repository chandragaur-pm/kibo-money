import Link from "next/link";
import { SITE, acceptingApplications } from "@/lib/site";
import GrievanceForm from "@/components/GrievanceForm";

export const metadata = { title: "Grievance redressal", description: "Raise a complaint and get a reference number." };

export default function Grievance() {
  const g = SITE.grievance;
  return (
    <div className="wrap page narrow">
      <section className="pagehead">
        <p className="eyebrow">Grievance redressal</p>
        <h1>Something wrong? <b>Tell us.</b></h1>
        <p className="lead">You get a reference number straight away and a reply within {g.responseDays}.</p>
      </section>
      <GrievanceForm days={g.responseDays} />
      <h3>Prefer to write?</h3>
      <p>
        {g.name ? <><b>{g.name}</b>, grievance officer<br /></> : null}
        Email <a href={`mailto:${g.email}`}>{g.email}</a>
        {g.phone ? <><br />Phone <a href={`tel:${g.phone.replace(/\s/g, "")}`}>{g.phone}</a></> : null}
        {g.address ? <><br />{g.address}</> : null}
      </p>
      <h3>Is it about a loan itself?</h3>
      <p>
        Tell the lender too: it decides approval, pricing and repayment.
        {acceptingApplications && <> Lender contacts are on our <Link href="/lenders">lending partners</Link> page.</>}{" "}
        If a regulated lender hasn&apos;t resolved it in 30 days, you can go to the{" "}
        <a href="https://cms.rbi.org.in" target="_blank" rel="noopener noreferrer">RBI Ombudsman</a>.
      </p>
    </div>
  );
}
