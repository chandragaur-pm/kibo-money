import { q, tx, audit } from "@/lib/db";
import { fail, ok, readJson, clientIp } from "@/lib/http";
import { leadByToken } from "@/lib/leads";
import { matchLenders, LenderRow } from "@/lib/matching";
import { lenderConsentText, POLICY_VERSION } from "@/lib/consent";

export async function POST(req: Request, ctx: { params: Promise<{ token: string }> }) {
  const { token } = await ctx.params;
  const lead = await leadByToken(token);
  if (!lead) return fail("Link not found", 404);
  if (!lead.phone_verified_at) return fail("Verify your phone number first", 403);
  if (lead.status === "withdrawn") return fail("This request was withdrawn", 410);

  const body = await readJson<{ lender_ids?: unknown; consent?: unknown }>(req);
  if (body?.consent !== true) return fail("You must agree to share your details with the lenders you chose");
  const ids = Array.isArray(body.lender_ids) ? body.lender_ids.map(Number).filter(Number.isInteger) : [];
  if (!ids.length || ids.length > 10) return fail("Choose at least one lender");

  const lenders = await q<LenderRow>("select * from lenders where active = true");
  const { eligible } = matchLenders(lead, lenders);
  const allowed = new Map(eligible.map((e) => [e.lender_id, e]));
  const chosen = [...new Set(ids)];
  if (chosen.some((id) => !allowed.has(id))) return fail("One of the chosen lenders is not available for you");

  const ip = clientIp(req);
  const ua = req.headers.get("user-agent")?.slice(0, 300) || null;
  await tx(async (c) => {
    for (const id of chosen) {
      const name = allowed.get(id)!.lender_name;
      await c.query(
        `insert into consents (lead_id, lender_id, purpose, policy_version, text_snapshot, ip, user_agent)
         values ($1,$2,'lender_sharing',$3,$4,$5,$6)`,
        [lead.id, id, POLICY_VERSION, lenderConsentText(name), ip, ua]
      );
      await c.query(
        `insert into cases (lead_id, lender_id) values ($1,$2)
         on conflict (lead_id, lender_id) do update
           set status = case when cases.status = 'withdrawn' then 'submitted' else cases.status end,
               updated_at = now()`,
        [lead.id, id]
      );
    }
    await c.query("update leads set status = 'shared' where id = $1", [lead.id]);
  });
  await audit(null, "lead.shared", "lead", lead.id, { lenders: chosen });
  return ok({ shared: chosen.length });
}
