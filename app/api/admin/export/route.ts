import { q } from "@/lib/db";
import { requireApi } from "@/lib/auth";

const csv = (rows: Record<string, unknown>[]) => {
  if (!rows.length) return "";
  const cols = Object.keys(rows[0]);
  const esc = (v: unknown) => {
    const s = v === null || v === undefined ? "" : v instanceof Date ? v.toISOString() : String(v);
    // Public form text: a leading ' stops spreadsheets running it as a formula.
    const safe = /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
    return /[",\n\r]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
  };
  return [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n");
};

export async function GET(req: Request) {
  if (!(await requireApi("admin"))) return new Response("Not signed in", { status: 401 });
  const type = new URL(req.url).searchParams.get("type");
  const rows =
    type === "subscribers"
      ? await q("select email, status, source, created_at, unsubscribed_at from subscribers order by id")
      : type === "waitlist"
      ? await q("select kind, email, name, phone, city, organisation, org_type, note, details->>'designation' as role, details->>'site' as website, details->>'rbi_reg' as rbi_reg, details->>'products' as products, details->>'states' as states, details->>'integration' as integration, source, created_at from waitlist order by id")
      : null;
  if (!rows) return new Response("Unknown export", { status: 400 });
  return new Response(csv(rows as Record<string, unknown>[]), {
    headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="kibo-${type}.csv"` },
  });
}
