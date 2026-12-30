import Link from "next/link";
import { SITE } from "@/lib/site";

// The main borrower call to action. Before launch it points to the waitlist.
export default function Cta({ className = "btn" }: { className?: string }) {
  return SITE.lendingLive ? (
    <Link className={className} href="/apply">Check my eligibility</Link>
  ) : (
    <Link className={className} href="/waitlist">Join the waitlist</Link>
  );
}
