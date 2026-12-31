import { q, audit } from "@/lib/db";
import { fail, ok, rateLimit, readJson, clientIp } from "@/lib/http";
import { leadFields } from "@/lib/validation";
import { createLead } from "@/lib/leads";
import { issueOtp } from "@/lib/otp";
import { PLATFORM_CONSENT_TEXT, POLICY_VERSION } from "@/lib/consent";
import { acceptingApplications } from "@/lib/site";

export async function POST(req: Request) {
  if (!acceptingApplications) return fail("Applications open soon. Join the waitlist to hear first.", 403);
  const ip = clientIp(req);
  if (!rateLimit(`apply:${ip}`, 10, 60 * 60 * 1000)) return fail("Too many attempts. Try again later.", 429);

  const body = await readJson<Record<string, unknown>>(req);
  if (!body) return fail("Invalid request");
  if (body.consent !== true) return fail("You must agree to the consent statement to continue");

  const parsed = leadFields.safeParse(body);
  if (!parsed.success) return fail(parsed.error.issues[0].message);

  if (!rateLimit(`apply-phone:${parsed.data.phone}`, 3, 24 * 60 * 60 * 1000))
    return fail("Too many requests for this number today", 429);

  const { id, token } = await createLead(parsed.data, "direct", null);
  await q(
    `insert into consents (lead_id, lender_id, purpose, policy_version, text_snapshot, ip, user_agent)
     values ($1, null, 'platform_processing', $2, $3, $4, $5)`,
    [id, POLICY_VERSION, PLATFORM_CONSENT_TEXT, ip, req.headers.get("user-agent")?.slice(0, 300) || null]
  );
  const devOtp = await issueOtp(id, parsed.data.phone);
  await audit(null, "lead.created", "lead", id, { source: "direct" });
  return ok({ token, devOtp });
}
