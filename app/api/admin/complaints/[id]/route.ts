import { z } from "zod";
import { q } from "@/lib/db";
import { fail, ok, readJson } from "@/lib/http";
import { requireApi } from "@/lib/auth";

const schema = z.object({ status: z.enum(["open", "in_progress", "resolved"]) });

export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!(await requireApi("admin"))) return fail("Not signed in", 401);
  const id = Number((await ctx.params).id);
  if (!Number.isInteger(id)) return fail("Bad id");
  const p = schema.safeParse(await readJson(req));
  if (!p.success) return fail("Bad status");
  const rows = await q("update complaints set status = $1, resolved_at = case when $1 = 'resolved' then now() else null end where id = $2 returning id", [p.data.status, id]);
  return rows.length ? ok() : fail("Not found", 404);
}
