import crypto from "node:crypto";
import { z } from "zod";
import { q } from "@/lib/db";
import { fail, ok, rateLimit, readJson, clientIp } from "@/lib/http";
import { phoneSchema } from "@/lib/validation";
import { emailSchema } from "@/lib/subscribe";
import { COMPLAINT_TOPICS } from "@/lib/complaints";

const schema = z.object({
  topic: z.enum(COMPLAINT_TOPICS),
  name: z.string().trim().min(2, "Enter your name").max(80),
  email: emailSchema,
  phone: phoneSchema.optional().or(z.literal("")),
  message: z.string().trim().min(10, "Tell us a little more about what happened").max(2000),
  website: z.string().max(200).optional(), // honeypot
});

// Letters and digits that can't be confused when read out over the phone.
const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const newRef = () => "KM-" + Array.from({ length: 8 }, () => ALPHABET[crypto.randomInt(ALPHABET.length)]).join("");

export async function POST(req: Request) {
  if (!rateLimit(`grv:${clientIp(req)}`, 5, 60 * 60 * 1000)) return fail("Too many attempts. Please email us instead.", 429);
  const p = schema.safeParse(await readJson(req));
  if (!p.success) return fail(p.error.issues[0].message);
  const d = p.data;
  const ref = newRef();
  if (d.website) return ok({ ref }, 201); // bot filled the hidden field
  await q("insert into complaints (ref, topic, name, email, phone, message) values ($1,$2,$3,$4,$5,$6)", [ref, d.topic, d.name, d.email, d.phone || null, d.message]);
  return ok({ ref }, 201);
}
