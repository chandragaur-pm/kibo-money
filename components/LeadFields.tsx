"use client";

/** Shared lead input fields, used by the customer form and the partner form. */
export default function LeadFields({ defaultAmount }: { defaultAmount?: number } = {}) {
  return (
    <>
      <label>Full name (as on PAN)</label>
      <input name="full_name" required minLength={2} autoComplete="name" />
      <div className="row">
        <div>
          <label>Mobile number</label>
          <input name="phone" required inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} placeholder="10-digit mobile" />
        </div>
        <div>
          <label>Email (optional)</label>
          <input name="email" type="email" autoComplete="email" />
        </div>
      </div>
      <div className="row">
        <div>
          <label>Date of birth</label>
          <input name="dob" type="date" required />
        </div>
        <div>
          <label>Employment type</label>
          <select name="employment_type" required defaultValue="salaried">
            <option value="salaried">Salaried</option>
            <option value="self_employed">Self-employed</option>
          </select>
        </div>
      </div>
      <div className="row">
        <div>
          <label>City</label>
          <input name="city" required />
        </div>
        <div>
          <label>Pincode</label>
          <input name="pincode" required inputMode="numeric" pattern="[0-9]{6}" maxLength={6} />
        </div>
      </div>
      <div className="row">
        <div>
          <label>Monthly income (₹)</label>
          <input name="monthly_income" type="number" required min={5000} />
        </div>
        <div>
          <label>Loan amount needed (₹)</label>
          <input name="loan_amount" type="number" required min={10000} max={5000000} defaultValue={defaultAmount} />
        </div>
      </div>
      <label>Purpose (optional)</label>
      <input name="purpose" maxLength={120} />
    </>
  );
}

export function formToObject(form: HTMLFormElement): Record<string, unknown> {
  const o: Record<string, unknown> = {};
  new FormData(form).forEach((v, k) => (o[k] = v));
  return o;
}

export async function postJson(url: string, body: unknown) {
  const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const data = await r.json().catch(() => ({}));
  return { ok: r.ok, status: r.status, data };
}
