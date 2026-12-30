// End-to-end test against a running server. Needs: seeded demo data (npm run seed:demo),
// OTP_DEV_ECHO=1, and BASE_URL (default http://localhost:3000). Run: npm run test:e2e
const BASE = process.env.BASE_URL || "http://localhost:3000";
const PW = process.env.DEMO_PASSWORD || "demo-pass-12345";
const ADMIN = { email: process.env.ADMIN_EMAIL || "admin@example.com", password: process.env.ADMIN_PASSWORD };

let passed = 0, failed = 0;
function check(name, cond, extra = "") {
  if (cond) { passed++; console.log("  ok  ", name); }
  else { failed++; console.log("  FAIL", name, extra); }
}

class Client {
  jar = "";
  async req(method, path, body) {
    const r = await fetch(BASE + path, {
      method,
      headers: { "Content-Type": "application/json", ...(this.jar ? { cookie: this.jar } : {}) },
      body: body ? JSON.stringify(body) : undefined,
      redirect: "manual",
    });
    const sc = r.headers.getSetCookie?.() || [];
    if (sc.length) this.jar = sc.map((c) => c.split(";")[0]).join("; ");
    let data = {};
    try { data = await r.json(); } catch {}
    return { status: r.status, data };
  }
  get = (p) => this.req("GET", p);
  post = (p, b) => this.req("POST", p, b ?? {});
  async login(email, password) {
    const r = await this.post("/api/auth/login", { email, password });
    return r;
  }
}

const uniq = Math.floor(Math.random() * 9e8) + 1e8;
const phone = (n) => "9" + String(uniq + n).padStart(9, "0").slice(-9);
const lead = (o = {}) => ({
  full_name: "Test Customer", phone: phone(0), dob: "1990-05-10", city: "Bengaluru", pincode: "560001",
  employment_type: "salaried", monthly_income: 60000, loan_amount: 200000, consent: true, ...o,
});

console.log("Customer flow");
const cust = new Client();
let r = await cust.post("/api/apply", { ...lead(), consent: false });
check("apply without consent is rejected", r.status === 400);
r = await cust.post("/api/apply", { ...lead({ phone: "1234567890" }) });
check("invalid phone is rejected", r.status === 400);
r = await cust.post("/api/apply", lead({ phone: phone(1) }));
check("apply creates lead and returns token + dev otp", r.status === 200 && r.data.token && r.data.devOtp, JSON.stringify(r.data));
const token = r.data.token, otp = r.data.devOtp;

r = await cust.get(`/api/l/${token}`);
check("before OTP: no offers or lender names leaked", r.status === 200 && r.data.eligible === undefined);
check("phone is masked on customer page", r.data.phone?.includes("XXXXX"));
r = await cust.post(`/api/l/${token}/share`, { lender_ids: [1], consent: true });
check("cannot share before verifying phone", r.status === 403);
r = await cust.post(`/api/l/${token}/verify`, { code: otp === "000000" ? "111111" : "000000" });
check("wrong OTP rejected", r.status === 400);
r = await cust.post(`/api/l/${token}/verify`, { code: otp });
check("correct OTP verifies", r.status === 200 && r.data.verified);

r = await cust.get(`/api/l/${token}`);
const names = (r.data.eligible || []).map((e) => e.lender_name);
check("salaried 60k/200k matches all 3 demo lenders", names.length === 3, names.join(","));
check("offers ordered by starting rate", r.data.eligible?.[0]?.rate_min <= r.data.eligible?.[1]?.rate_min);
check("offers do not expose payout", !JSON.stringify(r.data).includes("payout"));
const alpha = r.data.eligible.find((e) => e.lender_name.includes("Alpha")).lender_id;
const beta = r.data.eligible.find((e) => e.lender_name.includes("Beta")).lender_id;

r = await cust.post(`/api/l/${token}/share`, { lender_ids: [alpha] });
check("share without consent flag rejected", r.status === 400);
r = await cust.post(`/api/l/${token}/share`, { lender_ids: [999999], consent: true });
check("share with unknown/ineligible lender rejected", r.status === 400);
r = await cust.post(`/api/l/${token}/share`, { lender_ids: [alpha], consent: true });
check("share with Alpha only", r.status === 200 && r.data.shared === 1);

console.log("Lender visibility and status updates");
const la = new Client(), lb = new Client();
check("lender alpha logs in", (await la.login("lender.alpha@example.com", PW)).status === 200);
check("lender beta logs in", (await lb.login("lender.beta@example.com", PW)).status === 200);
const { query } = await import("pg").then(async (m) => {
  const c = new m.default.Client({ connectionString: process.env.DATABASE_URL });
  await c.connect();
  return { query: (t, p) => c.query(t, p).then((x) => x.rows), end: () => c.end() };
}).catch(() => ({ query: null }));
let caseId = null;
if (query) {
  const rows = await query(
    "select c.id, c.lender_id from cases c join leads l on l.id=c.lead_id where l.token=$1", [token]);
  check("exactly one case created, for Alpha", rows.length === 1 && Number(rows[0].lender_id) === alpha);
  caseId = rows[0]?.id;
  const betaRows = await query("select 1 from cases where lender_id=$1 and lead_id=(select id from leads where token=$2)", [beta, token]);
  check("Beta has no case (never consented)", betaRows.length === 0);
}
r = await lb.post(`/api/lender/cases/${caseId}`, { status: "in_review" });
check("Beta cannot update Alpha's case", r.status === 404);
r = await la.post(`/api/lender/cases/${caseId}`, { status: "disbursed", disbursed_amount: 100000 });
check("cannot disburse before approval", r.status === 400);
r = await la.post(`/api/lender/cases/${caseId}`, { status: "approved", approved_amount: 150000 });
check("Alpha approves", r.status === 200);
r = await la.post(`/api/lender/cases/${caseId}`, { status: "disbursed", disbursed_amount: 160000 });
check("disbursal above approval rejected", r.status === 400);
r = await la.post(`/api/lender/cases/${caseId}`, { status: "disbursed", disbursed_amount: 150000 });
check("Alpha disburses", r.status === 200);
if (query) {
  const [c] = await query("select lender_payout, partner_payout from cases where id=$1", [caseId]);
  check("lender payout = 1.5% of 150000 = 2250", Number(c.lender_payout) === 2250, JSON.stringify(c));
  check("direct lead has no partner payout", c.partner_payout === null);
}
r = await la.post(`/api/lender/cases/${caseId}`, { status: "rejected" });
check("disbursed case is locked", r.status === 409);

console.log("Consent withdrawal");
const c2 = new Client();
r = await c2.post("/api/apply", lead({ phone: phone(2) }));
const t2 = r.data.token;
await c2.post(`/api/l/${t2}/verify`, { code: r.data.devOtp });
await c2.post(`/api/l/${t2}/share`, { lender_ids: [alpha, beta], consent: true });
let rows = query ? await query("select c.id, c.lender_id from cases c join leads l on l.id=c.lead_id where l.token=$1", [t2]) : [];
const alphaCase = rows.find((x) => Number(x.lender_id) === alpha)?.id;
r = await c2.post(`/api/l/${t2}/revoke`, { lender_id: alpha });
check("customer withdraws consent for Alpha", r.status === 200);
r = await la.post(`/api/lender/cases/${alphaCase}`, { status: "in_review" });
check("Alpha can no longer act on the withdrawn case", r.status === 404 || r.status === 409, String(r.status));
r = await lb.post(`/api/lender/cases/${rows.find((x) => Number(x.lender_id) === beta)?.id}`, { status: "in_review" });
check("Beta unaffected", r.status === 200);
r = await c2.post(`/api/l/${t2}/revoke`, {});
check("customer withdraws everything", r.status === 200);
r = await c2.post(`/api/l/${t2}/otp`, {});
check("withdrawn lead cannot be reactivated", r.status === 410);

console.log("Matching rules");
const c3 = new Client();
r = await c3.post("/api/apply", lead({ phone: phone(3), employment_type: "self_employed", monthly_income: 20000, loan_amount: 100000 }));
await c3.post(`/api/l/${r.data.token}/verify`, { code: r.data.devOtp });
r = await c3.get(`/api/l/${r.data.token}`);
check("self-employed 20k matches only Beta", r.data.eligible?.length === 1 && r.data.eligible[0].lender_name.includes("Beta"), JSON.stringify(r.data.eligible?.map((e) => e.lender_name)));
check("ineligible lenders listed with reasons", r.data.ineligible?.length === 2);
check("indicative amount capped by income multiple (20k x 6 = 120k, asked 100k)", r.data.eligible?.[0]?.indicative_amount === 100000);

console.log("OTP lockout");
const c4 = new Client();
r = await c4.post("/api/apply", lead({ phone: phone(4) }));
const t4 = r.data.token, good = r.data.devOtp;
for (let i = 0; i < 5; i++) await c4.post(`/api/l/${t4}/verify`, { code: good === "123456" ? "654321" : "123456" });
r = await c4.post(`/api/l/${t4}/verify`, { code: good });
check("correct code refused after 5 wrong attempts", r.status === 429);

console.log("Partner flow");
const pa = new Client();
const pemail = `p${uniq}@example.com`;
const partnerForm = (o = {}) => ({
  name: "Priya DSA", business_name: "Priya Finserv", partner_type: "dsa", constitution: "proprietorship",
  pan: "abcpd1234f", gstin: "", address: "12, MG Road, Shivajinagar", city: "Pune", pincode: "411005",
  cities_served: "Pune, Pimpri-Chinchwad", products: ["personal_loan", "business_loan"], monthly_volume: "Under ₹25 lakh",
  years_experience: 4, bank_account_name: "Priya Finserv", bank_account_no: "123456789012", bank_account_no_confirm: "123456789012",
  bank_ifsc: "hdfc0001234", agree: true, phone: phone(5), email: pemail, password: "partner-pass-123", ...o,
});
r = await pa.post("/api/partner/register", partnerForm({ pan: "ABC1234" }));
check("invalid PAN rejected", r.status === 400 && /PAN/.test(r.data.error), JSON.stringify(r.data));
r = await pa.post("/api/partner/register", partnerForm({ bank_account_no_confirm: "123456789000" }));
check("mismatched account numbers rejected", r.status === 400 && /match/.test(r.data.error), JSON.stringify(r.data));
r = await pa.post("/api/partner/register", partnerForm({ constitution: "company" }));
check("company with personal PAN rejected", r.status === 400 && /business PAN/.test(r.data.error), JSON.stringify(r.data));
r = await pa.post("/api/partner/register", partnerForm({ agree: false }));
check("agreement must be accepted", r.status === 400);
r = await pa.post("/api/partner/register", partnerForm({ products: [] }));
check("at least one product required", r.status === 400);
r = await pa.post("/api/partner/register", partnerForm());
check("partner registers with full details and gets an invite code", r.status === 201 && /^KB[A-Z2-9]{6}$/.test(r.data.ref_code || ""), JSON.stringify(r.data));
const priyaRef = r.data.ref_code;
if (query) {
  const [pr] = await query("select pan, bank_ifsc, products, agreement_version, verified_bank from partners p join users u on u.id=p.user_id where u.email=$1", [pemail]);
  check("PAN and IFSC stored uppercase, agreement version recorded, bank unverified", pr.pan === "ABCPD1234F" && pr.bank_ifsc === "HDFC0001234" && pr.agreement_version && pr.verified_bank === false && pr.products.length === 2, JSON.stringify(pr));
}
r = await pa.post("/api/partner/register", partnerForm({ password: "short" }));
check("weak password rejected", r.status === 400);
r = await pa.post("/api/partner/register", partnerForm());
check("duplicate email rejected", r.status === 409);
check("partner logs in", (await pa.login(pemail, "partner-pass-123")).status === 200);
r = await pa.post("/api/partner/leads", { ...lead({ phone: phone(6) }), customer_informed: true });
check("pending partner cannot submit leads", r.status === 403);
r = await pa.post("/api/admin/lenders", {});
check("partner cannot use admin API", r.status === 401);

const admin = new Client();
if (ADMIN.password) {
  check("admin logs in", (await admin.login(ADMIN.email, ADMIN.password)).status === 200);
  const pid = query ? (await query("select p.id from partners p join users u on u.id=p.user_id where u.email=$1", [pemail]))[0].id : null;
  r = await admin.post(`/api/admin/partners/${pid}`, { action: "verify", field: "bank", value: true });
  check("admin marks bank verified", r.status === 200 && r.data.verified_bank === true, JSON.stringify(r.data));
  r = await admin.post(`/api/admin/partners/${pid}`, { action: "approve", share_pct: 50 });
  check("admin approves partner at 50% share", r.status === 200);
  // invite link: a second partner joins with Priya's code
  const p2 = new Client();
  const p2email = `p2${uniq}@example.com`;
  r = await p2.post("/api/partner/register", partnerForm({ name: "Ravi Connector", business_name: "Ravi Loans", email: p2email, phone: phone(9), ref: priyaRef.toLowerCase() }));
  check("second partner joins with invite code", r.status === 201, JSON.stringify(r.data));
  const [ref] = await query("select referred_by from partners p join users u on u.id=p.user_id where u.email=$1", [p2email]);
  check("invited partner is tagged to the inviter", Number(ref.referred_by) === Number(pid), JSON.stringify(ref));
  const p3email = `p3${uniq}@example.com`;
  r = await p2.post("/api/partner/register", partnerForm({ email: p3email, phone: phone(10), ref: "KBNOPE99" }));
  const [ref3] = await query("select referred_by from partners p join users u on u.id=p.user_id where u.email=$1", [p3email]);
  check("unknown invite code is ignored, not an error", r.status === 201 && ref3.referred_by === null);
  r = await pa.post(`/api/admin/partners/${pid}`, { action: "verify", field: "pan", value: true });
  check("partner cannot verify itself", r.status === 401 || r.status === 403);
}
r = await pa.post("/api/partner/leads", { ...lead({ phone: phone(6) }), customer_informed: false });
check("partner must confirm customer is informed", r.status === 400);
r = await pa.post("/api/partner/leads", { ...lead({ phone: phone(6) }), customer_informed: true });
check("approved partner submits lead and gets consent link", r.status === 201 && r.data.link?.includes("/l/"), JSON.stringify(r.data));
const pt = r.data.token;
const cp = new Client();
r = await cp.get(`/api/l/${pt}`);
check("partner lead has no platform consent yet", r.data.has_platform_consent === false);
r = await cp.post(`/api/l/${pt}/otp`, {});
check("customer must consent before OTP is sent", r.status === 400);
r = await cp.post(`/api/l/${pt}/otp`, { consent: true });
check("customer consents and gets OTP", r.status === 200 && r.data.devOtp);
await cp.post(`/api/l/${pt}/verify`, { code: r.data.devOtp });
r = await cp.post(`/api/l/${pt}/share`, { lender_ids: [beta], consent: true });
check("customer shares with Beta", r.status === 200);
if (query) {
  const [cs] = await query("select c.id from cases c join leads l on l.id=c.lead_id where l.token=$1", [pt]);
  await lb.post(`/api/lender/cases/${cs.id}`, { status: "approved", approved_amount: 100000 });
  r = await lb.post(`/api/lender/cases/${cs.id}`, { status: "disbursed", disbursed_amount: 100000 });
  check("Beta disburses partner lead", r.status === 200);
  const [pay] = await query("select lender_payout, partner_payout from cases where id=$1", [cs.id]);
  check("Beta pays 2.5% = 2500; partner gets 50% = 1250", Number(pay.lender_payout) === 2500 && Number(pay.partner_payout) === 1250, JSON.stringify(pay));
}

console.log("Waitlist");
const wl = new Client();
r = await wl.post("/api/waitlist", { kind: "borrower", name: "Meena", phone: phone(20), city: "Mysuru" });
check("borrower joins waitlist", r.status === 201 && r.data.new === true, JSON.stringify(r.data));
r = await wl.post("/api/waitlist", { kind: "borrower", name: "Meena", phone: phone(20), city: "Mysuru" });
check("joining twice gives the same answer, no duplicate", r.status === 201 && r.data.joined && r.data.new === false);
r = await wl.post("/api/waitlist", { kind: "borrower", name: "Meena", phone: "12345", city: "Mysuru" });
check("waitlist rejects a bad phone", r.status === 400);
r = await wl.post("/api/waitlist", { kind: "lender", name: "Arun", email: `lend${uniq}@nbfc.example`, organisation: "Example NBFC", org_type: "nbfc" });
check("lender registers interest", r.status === 201, JSON.stringify(r.data));
r = await wl.post("/api/waitlist", { kind: "lender", name: "Arun", email: "x@y.in", organisation: "X", org_type: "casino" });
check("unknown organisation type rejected", r.status === 400);
r = await wl.post("/api/waitlist", { kind: "admin", name: "x" });
check("unknown waitlist kind rejected", r.status === 400);

console.log("Website pages");
for (const path of ["/", "/about", "/how-it-works", "/lenders", "/partners", "/partners/join", "/partners/agreement", "/faq", "/contact", "/terms", "/privacy", "/grievance", "/blog", "/blog/why-we-named-it-kibo", "/waitlist", "/lend"]) {
  const res = await fetch(BASE + path);
  check(`page ${path} loads`, res.status === 200, String(res.status));
}
check("unknown blog post is 404", (await fetch(BASE + "/blog/nope")).status === 404);
const old = await fetch(BASE + "/partner/register?ref=KBABC234", { redirect: "manual" });
check("old register URL redirects to /partners/join with code", [307, 308].includes(old.status) && old.headers.get("location")?.includes("/partners/join?ref=KBABC234"), String(old.status));

console.log("Auth guards");
const anon = new Client();
r = await anon.post("/api/lender/cases/1", { status: "in_review" });
check("anonymous cannot update cases", r.status === 401);
r = await anon.post("/api/auth/login", { email: "nobody@example.com", password: "whatever-123" });
check("bad login rejected", r.status === 401);
r = await anon.get("/api/l/not-a-real-token");
check("bad token returns 404", r.status === 404);

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
