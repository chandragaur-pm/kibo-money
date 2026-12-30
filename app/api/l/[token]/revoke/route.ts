import { tx, audit } from "@/lib/db";
import { fail, ok, readJson } from "@/lib/http";
import { leadByToken } from "@/lib/leads";

/**
 * Withdraw consent. With lender_id: stop sharing with that lender.
 * Without: withdraw everything (platform consent too) and mark the lead withdrawn.
 * A lender that already received data handles it under its own policy; the UI says so.
 */
export async function POST(req: Request, ctx: { params: Promise<{ token: string }> }) {
  const { token } = await ctx.params;
  const lead = await leadByToken(token);
  if (!lead) return fail("Link not found", 404);
  const body = await readJson<{ lender_id?: number }>(req);
  const lenderId = body?.lender_id ? Number(body.lender_id) : null;

  await tx(async (c) => {
    if (lenderId) {
      await c.query(
        "update consents set revoked_at = now() where lead_id = $1 and lender_id = $2 and revoked_at is null",
        [lead.id, lenderId]
      );
      await c.query(
        "update cases set status = 'withdrawn', updated_at = now() where lead_id = $1 and lender_id = $2 and status <> 'disbursed'",
        [lead.id, lenderId]
      );
    } else {
      await c.query("update consents set revoked_at = now() where lead_id = $1 and revoked_at is null", [lead.id]);
      await c.query(
        "update cases set status = 'withdrawn', updated_at = now() where lead_id = $1 and status <> 'disbursed'",
        [lead.id]
      );
      await c.query("update leads set status = 'withdrawn' where id = $1", [lead.id]);
    }
  });
  await audit(null, "consent.revoked", "lead", lead.id, { lender_id: lenderId });
  return ok({ revoked: true });
}
