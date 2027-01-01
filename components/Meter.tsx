"use client";
import Link from "next/link";
import { useState } from "react";

const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

// Live EMI "meter". The rate comes from the lowest starting rate among active
// partner lenders (server-side), so the numbers on the home screen are real
// starting points, not made-up ones. Still indicative: the lender decides.
export default function Meter({ rate, live = true }: { rate: number; live?: boolean }) {
  const [amount, setAmount] = useState(300000);
  const [months, setMonths] = useState(36);
  const r = rate / 12 / 100;
  const emi = (amount * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
  const total = emi * months;
  return (
    <div className="meter">
      <div className="lbl">Loan amount</div>
      <div className="big">{inr(amount)}</div>
      <input type="range" min={25000} max={2500000} step={5000} value={amount}
        aria-label="Loan amount" onChange={(e) => setAmount(Number(e.target.value))} />
      <div className="lbl">Tenure</div>
      <div className="tenures">
        {[12, 24, 36, 48, 60].map((m) => (
          <button key={m} className={m === months ? "on" : ""} onClick={() => setMonths(m)}>{m} mo</button>
        ))}
      </div>
      <div className="three">
        <div><span className="lbl">EMI</span><b>{inr(emi)}</b></div>
        <div><span className="lbl">{live ? "Rate from" : "Interest rate"}</span><b>{rate}%</b></div>
        <div><span className="lbl">Total payment</span><b>{inr(total)}</b></div>
      </div>
      <p className="fine">
        {live
          ? "Indicative, at the lowest starting rate among partner lenders. Your offer is decided by the lender."
          : "This is only an example. Your actual interest rate, charges and approval depend on the lender."}
      </p>
      <p style={{ margin: "14px 0 0" }}>
        <Link className="btn" href={live ? `/apply?amount=${amount}` : "/waitlist"} style={{ display: "block", textAlign: "center" }}>
          {live ? "See who will lend me this" : "Notify me at launch"}
        </Link>
      </p>
    </div>
  );
}
