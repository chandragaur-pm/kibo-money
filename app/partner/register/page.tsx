import { redirect } from "next/navigation";

// Old address: keep links working.
export default async function OldRegister({ searchParams }: { searchParams: Promise<{ ref?: string }> }) {
  const ref = (await searchParams).ref;
  redirect(ref ? `/partners/join?ref=${encodeURIComponent(ref)}` : "/partners/join");
}
