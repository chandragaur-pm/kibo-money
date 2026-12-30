import bcrypt from "bcryptjs";
import pg from "pg";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is not set");
const demo = process.argv.includes("--demo");

const client = new pg.Client({
  connectionString: url,
  ssl: process.env.DATABASE_SSL === "1" ? { rejectUnauthorized: false } : undefined,
});
await client.connect();

const adminEmail = process.env.ADMIN_EMAIL;
const adminPassword = process.env.ADMIN_PASSWORD;
if (!adminEmail || !adminPassword || adminPassword.length < 10) {
  throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD (10+ chars) before seeding");
}
await client.query(
  `insert into users (email, password_hash, role, name) values ($1,$2,'admin','Admin')
   on conflict (email) do nothing`,
  [adminEmail.toLowerCase(), await bcrypt.hash(adminPassword, 12)]
);
console.log("Admin ready:", adminEmail);

if (demo) {
  // Fictional lenders for testing. Replace with real, signed lenders in production.
  const demoPassword = process.env.DEMO_PASSWORD || "demo-pass-12345";
  const lenders = [
    { name: "Demo Lender Alpha (NBFC)", min_amount: 50000, max_amount: 500000, min_income: 25000, employment: ["salaried"], mult: 8, r1: 14, r2: 24, bps: 150 },
    { name: "Demo Lender Beta (NBFC)", min_amount: 25000, max_amount: 300000, min_income: 15000, employment: ["salaried", "self_employed"], mult: 6, r1: 18, r2: 32, bps: 250 },
    { name: "Demo Lender Gamma (Bank)", min_amount: 100000, max_amount: 2000000, min_income: 40000, employment: ["salaried"], mult: 12, r1: 10.5, r2: 18, bps: 100 },
  ];
  for (const l of lenders) {
    const r = await client.query(
      `insert into lenders (name, min_amount, max_amount, min_income, employment_types, income_multiplier, rate_min, rate_max, payout_bps)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9) on conflict (name) do update set name = excluded.name returning id`,
      [l.name, l.min_amount, l.max_amount, l.min_income, l.employment, l.mult, l.r1, l.r2, l.bps]
    );
    const slug = l.name.split(" ")[2].toLowerCase();
    await client.query(
      `insert into users (email, password_hash, role, name, lender_id) values ($1,$2,'lender',$3,$4)
       on conflict (email) do nothing`,
      [`lender.${slug}@example.com`, await bcrypt.hash(demoPassword, 12), l.name, r.rows[0].id]
    );
  }
  const u = await client.query(
    `insert into users (email, password_hash, role, name) values ('partner.demo@example.com',$1,'partner','Demo Partner')
     on conflict (email) do update set name = excluded.name returning id`,
    [await bcrypt.hash(demoPassword, 12)]
  );
  await client.query(
    `insert into partners (user_id, business_name, partner_type, city, phone, status)
     values ($1,'Demo Finserv','dsa','Bengaluru','9000000000','approved')
     on conflict (user_id) do nothing`,
    [u.rows[0].id]
  );
  console.log("Demo data ready. Demo logins use password:", demoPassword);
  console.log("  lender.alpha@example.com, lender.beta@example.com, lender.gamma@example.com, partner.demo@example.com");
}
await client.end();
