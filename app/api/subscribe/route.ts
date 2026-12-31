import { z } from "zod";
import { fail, ok, rateLimit, readJson, clientIp } from "@/lib/http";
import { emailSchema, subscribe } from "@/lib/subscribe";

const schema = z.object({ email: emailSchema, source: z.string().trim().max(60).optional(), website: z.string().max(200).optional() });

export async function POST(req: Request) {
  const ip = clientIp(req);
  if (!rateLimit(`sub:${ip}`, 10, 60 * 60 * 1000)) return fail("Too many attempts. Try again later.", 429);
  const p = schema.safeParse(await readJson(req));
  if (!p.success) return fail(p.error.issues[0].message);
  if (p.data.website) return ok({ subscribed: true }, 201); // bot filled the hidden field
  await subscribe(p.data.email, p.data.source || null, ip);
  // Same answer for new and existing emails, so the form can't be used to check who subscribed.
  return ok({ subscribed: true }, 201);
}
