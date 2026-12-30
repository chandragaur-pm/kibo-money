import { q } from "@/lib/db";
import { fail, ok, rateLimit, readJson, clientIp } from "@/lib/http";
import { leadByToken } from "@/lib/leads";
import { issueOtp } from "@/lib/otp";
import { PLATFORM_CONSENT_TEXT, POLICY_VERSION } from "@/lib/consent";

export async function POST(req: Request, ctx: { params: Promise<{ token: string }> }) {
  const { token } = await ctx.params;
  const lead = await leadByToken(token);
  if (!lead) return fail("Link not found", 404);
  if (lead.status === "withdrawn") return fail("This request was withdrawn", 410);
  if (!rateLimit(`otp:${lead.id}`, 5, 60 * 60 * 1000)) return fail("Too many codes requested. Try later.", 429);

  const has = await q(
    "select 1 from consents where lead_id = $1 and lender_id is null and revoked_at is null limit 1",
    [lead.id]
  );
  if (!has.length) {
    const body = await readJson<{ consent?: boolean }>(req);
    if (body?.consent !== true) return fail("You must agree to the consent statement to continue");
    await q(
      `insert into consents (lead_id, lender_id, purpose, policy_version, text_snapshot, ip, user_agent)
       values ($1, null, 'platform_processing', $2, $3, $4, $5)`,
      [lead.id, POLICY_VERSION, PLATFORM_CONSENT_TEXT, clientIp(req), req.headers.get("user-agent")?.slice(0, 300) || null]
    );
  }
  const devOtp = await issueOtp(lead.id, lead.phone);
  return ok({ sent: true, devOtp });
}
