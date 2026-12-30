import { q } from "@/lib/db";
import { fail, ok } from "@/lib/http";
import { leadByToken } from "@/lib/leads";
import { maskPhone } from "@/lib/validation";
import { matchLenders, LenderRow } from "@/lib/matching";
import { PLATFORM_CONSENT_TEXT, lenderConsentText } from "@/lib/consent";

export async function GET(_req: Request, ctx: { params: Promise<{ token: string }> }) {
  const { token } = await ctx.params;
  const lead = await leadByToken(token);
  if (!lead) return fail("Link not found", 404);

  const platformConsent = await q(
    "select 1 from consents where lead_id = $1 and lender_id is null and revoked_at is null limit 1",
    [lead.id]
  );

  const base = {
    name: lead.full_name,
    phone: maskPhone(lead.phone),
    status: lead.status,
    loan_amount: lead.loan_amount,
    has_platform_consent: platformConsent.length > 0,
    platform_consent_text: PLATFORM_CONSENT_TEXT,
  };
  if (!lead.phone_verified_at || lead.status === "withdrawn") return ok(base);

  const lenders = await q<LenderRow>("select * from lenders where active = true");
  const { eligible, ineligible } = matchLenders(lead, lenders);

  const shared = await q(
    `select c.lender_id, l.name as lender_name, c.status
       from cases c join lenders l on l.id = c.lender_id
      where c.lead_id = $1 and c.status <> 'withdrawn'`,
    [lead.id]
  );
  return ok({
    ...base,
    eligible: eligible.map((e) => ({ ...e, consent_text: lenderConsentText(e.lender_name) })),
    ineligible,
    shared,
  });
}
