import { z } from "zod";
import { fail, ok, readJson } from "@/lib/http";
import { unsubscribe } from "@/lib/subscribe";

export async function POST(req: Request) {
  const p = z.object({ token: z.string().min(10).max(64) }).safeParse(await readJson(req));
  if (!p.success) return fail("Invalid link");
  const done = await unsubscribe(p.data.token);
  return done ? ok({ unsubscribed: true }) : fail("This link is no longer valid", 404);
}
