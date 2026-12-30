import { Pool, PoolClient } from "pg";

const g = globalThis as unknown as { __pool?: Pool };

function makePool() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  return new Pool({
    connectionString: url,
    ssl: process.env.DATABASE_SSL === "1" ? { rejectUnauthorized: false } : undefined,
    max: 10,
  });
}

export function pool(): Pool {
  if (!g.__pool) g.__pool = makePool();
  return g.__pool;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function q<T = any>(text: string, params: unknown[] = []): Promise<T[]> {
  const r = await pool().query(text, params as never[]);
  return r.rows as T[];
}

export async function tx<T>(fn: (c: PoolClient) => Promise<T>): Promise<T> {
  const c = await pool().connect();
  try {
    await c.query("begin");
    const out = await fn(c);
    await c.query("commit");
    return out;
  } catch (e) {
    await c.query("rollback");
    throw e;
  } finally {
    c.release();
  }
}

export async function audit(
  actorUserId: number | null,
  action: string,
  entity: string,
  entityId: string | number | null,
  meta: Record<string, unknown> = {}
) {
  await q(
    "insert into audit_log (actor_user_id, action, entity, entity_id, meta) values ($1,$2,$3,$4,$5)",
    [actorUserId, action, entity, entityId === null ? null : String(entityId), JSON.stringify(meta)]
  );
}
