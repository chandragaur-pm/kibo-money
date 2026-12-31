import { q, audit } from "@/lib/db";
import { fail, ok, rateLimit, readJson } from "@/lib/http";
import { requireApi } from "@/lib/auth";
import { leadFields } from "@/lib/validation";
import { createLead } from "@/lib/leads";
import { sendSms } from "@/lib/otp";
import { acceptingApplications } from "@/lib/site";

export async function POST(req: Request) {
  const s = await requireApi("partner");
  if (!s || !s.partnerId) return fail("Not signed in", 401);

  const p = await q<{ status: string }>("select status from partners where id = $1", [s.partnerId]);
  if (p[0]?.status !== "approved") return fail("Your partner account is not approved yet", 403);
  if (!acceptingApplications) return fail("Lead submission opens when our first lending partner goes live", 403);
  if (!rateLimit(`pl:${s.partnerId}`, 200, 60 * 60 * 1000)) return fail("Too many leads submitted this hour", 429);

  const body = await readJson<Record<string, unknown>>(req);
  if (!body) return fail("Invalid request");
  if (body.customer_informed !== true)
    return fail("Confirm that the customer knows their details are being submitted and will receive a consent link");
  const parsed = leadFields.safeParse(body);
  if (!parsed.success) return fail(parsed.error.issues[0].message);

  const { id, token } = await createLead(parsed.data, "partner", s.partnerId);
  const base = process.env.APP_URL || "http://localhost:3000";
  const link = `${base}/l/${token}`;
  await sendSms(
    parsed.data.phone,
    `Hi ${parsed.data.full_name.split(" ")[0]}, a partner has started a loan enquiry for you on Kibo Money. ` +
      `Verify your number and see offers here: ${link}`
  );
  await audit(s.uid, "lead.created", "lead", id, { source: "partner" });
  return ok({ id, token, link }, 201);
}
