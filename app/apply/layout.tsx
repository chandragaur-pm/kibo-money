import { redirect } from "next/navigation";
import { acceptingApplications } from "@/lib/site";

export const dynamic = "force-dynamic";

// Until a lending partner is live, borrowers join the waitlist instead of applying.
export default function ApplyLayout({ children }: { children: React.ReactNode }) {
  if (!acceptingApplications) redirect("/waitlist");
  return <>{children}</>;
}
