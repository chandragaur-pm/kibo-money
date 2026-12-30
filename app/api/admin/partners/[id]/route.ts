import { z } from "zod";
import { q, audit } from "@/lib/db";
import { fail, ok, readJson } from "@/lib/http";
import { requireApi } from "@/lib/auth";

const schema = z.object({
  action: z.enum(["approve", "reject", "verify"]),
  share_pct: z.coerce.number().min(0).max(100).optional(),
  field: z.enum(["pan", "gst", "bank"]).optional(),
  value: z.boolean().optional(),
});

export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const s = await requireApi("admin");
  if (!s) return fail("Not signed in", 401);
  const { id } = await ctx.params;
  const pid = Number(id);
  if (!Number.isInteger(pid)) return fail("Bad id");
  const p = schema.safeParse(await readJson(req));
  if (!p.success) return fail(p.error.issues[0].message);

  if (p.data.action === "verify") {
    if (!p.data.field || p.data.value === undefined) return fail("field and value are required");
    const col = { pan: "verified_pan", gst: "verified_gst", bank: "verified_bank" }[p.data.field];
    const r = await q(`update partners set ${col} = $2 where id = $1 returning id`, [pid, p.data.value]);
    if (!r.length) return fail("Partner not found", 404);
    await audit(s.uid, `partner.verify.${p.data.field}`, "partner", pid, { value: p.data.value });
    return ok({ [col]: p.data.value });
  }

  const status = p.data.action === "approve" ? "approved" : "rejected";
  const r = await q(
    "update partners set status = $2, share_pct = coalesce($3, share_pct) where id = $1 returning id",
    [pid, status, p.data.share_pct ?? null]
  );
  if (!r.length) return fail("Partner not found", 404);
  await audit(s.uid, `partner.${status}`, "partner", pid, { share_pct: p.data.share_pct });
  return ok({ status });
}
