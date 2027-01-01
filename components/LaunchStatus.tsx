import Link from "next/link";
import Art from "@/components/Art";
import { SITE } from "@/lib/site";

// Shows where each onboarding journey stands. Flip SITE.lendingLive when the first lender signs.
export default function LaunchStatus({ focus }: { focus?: "borrower" | "partner" }) {
  const live = SITE.lendingLive;
  const items = [
    {
      key: "borrower",
      who: "For borrowers",
      status: live ? "Open" : "Opening soon",
      tone: live ? "open" : "soon",
      title: "Loan applications",
      text: live
        ? "Check your eligibility and choose the lenders who see your details."
        : "Applications are not open yet. Leave your email and we will inform you when we start.",
      cta: live ? { href: "/apply", label: "Check eligibility" } : { href: "/waitlist", label: "Join the waitlist" },
    },
    {
      key: "partner",
      who: "For DSAs and channel partners",
      status: live ? "Open" : "Onboarding in progress",
      tone: live ? "open" : "progress",
      title: "Kibo Partners",
      text: live
        ? "Add leads, send consent links and track every case to payout."
        : "DSA registration is open. Register now and get verified before we launch.",
      cta: { href: "/partners/join", label: "Register as a DSA partner" },
    },
  ].sort((a, b) => (a.key === focus ? -1 : b.key === focus ? 1 : 0));

  return (
    <section className="launch-status" aria-label="Launch status">
      {items.map((i) => (
        <div className="card ls-card" key={i.key}>
          <Art name={i.key === "borrower" ? "apply" : "partner"} />
          <div className="ls-top">
            <span className="ls-who">{i.who}</span>
            <span className={`ls-badge ${i.tone}`}><span className="ls-dot" />{i.status}</span>
          </div>
          <h3>{i.title}</h3>
          <p className="muted">{i.text}</p>
          <Link className={i.key === "borrower" ? "btn" : "btn ghost"} href={i.cta.href}>{i.cta.label}</Link>
        </div>
      ))}
    </section>
  );
}
