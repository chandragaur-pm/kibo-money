import { q } from "@/lib/db";
import { fail, ok, readJson } from "@/lib/http";
import { leadByToken } from "@/lib/leads";
import { checkOtp } from "@/lib/otp";

export async function POST(req: Request, ctx: { params: Promise<{ token: string }> }) {
  const { token } = await ctx.params;
  const lead = await leadByToken(token);
  if (!lead) return fail("Link not found", 404);
  if (lead.status === "withdrawn") return fail("This request was withdrawn", 410);

  const body = await readJson<{ code?: string }>(req);
  if (!body?.code || !/^\d{6}$/.test(body.code)) return fail("Enter the 6-digit code");

  const r = await checkOtp(lead.id, body.code);
  if (r === "locked") return fail("Too many wrong attempts. Request a new code.", 429);
  if (r === "expired") return fail("Code expired. Request a new one.", 400);
  if (r === "invalid") return fail("Incorrect code", 400);

  await q(
    `update leads set phone_verified_at = coalesce(phone_verified_at, now()),
                      status = case when status = 'new' then 'verified' else status end
      where id = $1`,
    [lead.id]
  );
  return ok({ verified: true });
}
