import { z } from "zod";
import { q, tx, audit } from "@/lib/db";
import { fail, ok, readJson } from "@/lib/http";
import { requireApi } from "@/lib/auth";

const schema = z.object({
  status: z.enum(["in_review", "approved", "rejected", "disbursed"]),
  approved_amount: z.coerce.number().int().positive().max(10_000_000).optional(),
  disbursed_amount: z.coerce.number().int().positive().max(10_000_000).optional(),
  note: z.string().trim().max(300).optional(),
});

export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const s = await requireApi("lender");
  if (!s?.lenderId) return fail("Not signed in", 401);
  const { id } = await ctx.params;
  const caseId = Number(id);
  if (!Number.isInteger(caseId)) return fail("Bad id", 400);

  const parsed = schema.safeParse(await readJson(req));
  if (!parsed.success) return fail(parsed.error.issues[0].message);
  const d = parsed.data;

  const rows = await q<{
    id: number; status: string; approved_amount: number | null; lead_id: number;
    payout_bps: number; share_pct: string | null; partner_id: number | null;
  }>(
    `select c.id, c.status, c.approved_amount, c.lead_id, l.payout_bps, p.share_pct, ld.partner_id
       from cases c
       join lenders l on l.id = c.lender_id
       join leads ld on ld.id = c.lead_id
       left join partners p on p.id = ld.partner_id
      where c.id = $1 and c.lender_id = $2
        and exists (select 1 from consents k where k.lead_id = c.lead_id and k.lender_id = c.lender_id
                    and k.revoked_at is null)`,
    [caseId, s.lenderId]
  );
  const c = rows[0];
  if (!c) return fail("Case not found", 404);
  if (c.status === "withdrawn") return fail("The customer withdrew consent for this case", 409);
  if (c.status === "disbursed") return fail("This case is already disbursed", 409);

  let approved = c.approved_amount;
  let lenderPayout: number | null = null;
  let partnerPayout: number | null = null;
  let disbursed: number | null = null;

  if (d.status === "approved") {
    if (!d.approved_amount) return fail("Enter the approved amount");
    approved = d.approved_amount;
  }
  if (d.status === "disbursed") {
    if (!approved) return fail("Approve the case before disbursing");
    if (!d.disbursed_amount) return fail("Enter the disbursed amount");
    if (d.disbursed_amount > approved) return fail("Disbursed amount cannot exceed the approved amount");
    disbursed = d.disbursed_amount;
    lenderPayout = Math.round(disbursed * c.payout_bps) / 10000;
    partnerPayout = c.partner_id ? Math.round(lenderPayout * Number(c.share_pct) ) / 100 : null;
  }

  await tx(async (cl) => {
    await cl.query(
      `update cases set status = $2, approved_amount = $3, note = coalesce($4, note),
              disbursed_amount = $5, disbursed_at = case when $2 = 'disbursed' then now() else disbursed_at end,
              lender_payout = $6, partner_payout = $7, updated_at = now()
        where id = $1`,
      [caseId, d.status, approved, d.note ?? null, disbursed, lenderPayout, partnerPayout]
    );
  });
  await audit(s.uid, "case.updated", "case", caseId, { status: d.status });
  return ok({ updated: true });
}
