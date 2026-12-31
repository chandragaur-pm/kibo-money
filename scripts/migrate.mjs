// Applies db/migrations/*.sql in name order, once each, and records them in
// schema_migrations. Safe to run on every deploy (Vercel runs it before build).
import fs from "node:fs";
import path from "node:path";
import pg from "pg";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is not set");
  process.exit(1);
}
const client = new pg.Client({
  connectionString: url,
  ssl: process.env.DATABASE_SSL === "1" || /sslmode=require/.test(url) ? { rejectUnauthorized: false } : undefined,
});
await client.connect();
await client.query("create table if not exists schema_migrations (name text primary key, applied_at timestamptz not null default now())");
const dir = path.join(process.cwd(), "db", "migrations");
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".sql")).sort();
const done = new Set((await client.query("select name from schema_migrations")).rows.map((r) => r.name));
const skipDemo = process.env.DEMO_MODE !== "1";
for (const f of files) {
  if (done.has(f)) continue;
  if (skipDemo && f.includes("demo_seed")) { console.log("skip (DEMO_MODE off):", f); continue; }
  const sql = fs.readFileSync(path.join(dir, f), "utf8");
  await client.query("begin");
  try {
    await client.query(sql);
    await client.query("insert into schema_migrations (name) values ($1)", [f]);
    await client.query("commit");
    console.log("applied:", f);
  } catch (e) {
    await client.query("rollback");
    console.error("failed:", f, e.message);
    process.exit(1);
  }
}
// Demo data (fictional lenders, demo partner and users) is visible only on the demo site.
// Production switches it off; nothing is deleted, so DEMO_MODE=1 brings it back.
const on = !skipDemo;
const demoLenders = ["Demo Lender Alpha (NBFC)", "Demo Lender Beta (NBFC)", "Demo Lender Gamma (Bank)"];
const demoUsers = ["partner.demo@example.com", "lender.alpha@example.com", "lender.beta@example.com", "lender.gamma@example.com"];
try {
  await client.query("update lenders set active = $1 where name = any($2) or name like 'Demo Lender%'", [on, demoLenders]);
  await client.query("update users set active = $1 where email = any($2)", [on, demoUsers]);
  await client.query("update partners set status = $1 where ref_code = 'KBDEMXP2'", [on ? "approved" : "rejected"]);
  console.log(on ? "demo data: on" : "demo data: off");
} catch (e) {
  console.log("demo data toggle skipped:", e.message);
}
await client.end();
console.log("Migrations up to date");
