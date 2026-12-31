import UnsubscribeForm from "@/components/UnsubscribeForm";

export const metadata = { title: "Unsubscribe", robots: { index: false } };

export default async function Unsubscribe({ searchParams }: { searchParams: Promise<{ t?: string }> }) {
  const t = (await searchParams).t || "";
  return (
    <div className="wrap page narrow">
      <section className="pagehead">
        <p className="eyebrow">Email preferences</p>
        <h1>Unsubscribe</h1>
      </section>
      <UnsubscribeForm token={t} />
    </div>
  );
}
