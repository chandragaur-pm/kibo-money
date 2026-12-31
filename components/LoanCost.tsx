"use client";
import { useMemo, useState } from "react";
import {
  loanCost, rateScenario, emiOffer, yearlySchedule,
  type Method, type Scenario, type OnChange, type EmiOffer,
} from "@/lib/loanmath";

const inr = (n: number) => (n < 0 ? "−₹" : "₹") + Math.round(Math.abs(n)).toLocaleString("en-IN");
const pct = (n: number) => n.toFixed(2) + "%";

type Tab = "cost" | "rate" | "offer";

function Num({ label, value, onChange, step = 1, min = 0, suffix, hint }: {
  label: string; value: number; onChange: (v: number) => void; step?: number; min?: number; suffix?: string; hint?: string;
}) {
  return (
    <label className="lc-field">
      <span className="lbl">{label}{suffix ? <em> ({suffix})</em> : null}</span>
      <input type="number" inputMode="decimal" min={min} step={step} value={Number.isFinite(value) ? value : ""}
        onChange={(e) => onChange(e.target.value === "" ? 0 : Number(e.target.value))} />
      {hint ? <span className="hint">{hint}</span> : null}
    </label>
  );
}

function Pills<T extends string>({ value, onChange, options, label }: {
  value: T; onChange: (v: T) => void; options: { v: T; t: string }[]; label: string;
}) {
  return (
    <div className="lc-field">
      <span className="lbl">{label}</span>
      <div className="tenures" role="radiogroup" aria-label={label}>
        {options.map((o) => (
          <button key={o.v} type="button" role="radio" aria-checked={o.v === value}
            className={o.v === value ? "on" : ""} onClick={() => onChange(o.v)}>{o.t}</button>
        ))}
      </div>
    </div>
  );
}

function Stat({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return <div className={strong ? "lc-stat strong" : "lc-stat"}><span className="lbl">{label}</span><b>{value}</b></div>;
}

function CostTab() {
  const [amount, setAmount] = useState(500000);
  const [rate, setRate] = useState(12);
  const [months, setMonths] = useState(36);
  const [method, setMethod] = useState<Method>("reducing");
  const [feePct, setFeePct] = useState(2);
  const [other, setOther] = useState(0);
  const r = useMemo(() => loanCost({ amount, rate, months, method, feePct, otherCharges: other }), [amount, rate, months, method, feePct, other]);
  const alt = useMemo(() => loanCost({ amount, rate, months, method: method === "flat" ? "reducing" : "flat", feePct, otherCharges: other }), [amount, rate, months, method, feePct, other]);
  const valid = amount > 0 && months > 0 && rate >= 0 && r.netReceived > 0;
  return (
    <>
    <div className="lc-grid">
      <div className="card lc-inputs">
        <Num label="Loan amount" suffix="₹" value={amount} step={10000} onChange={setAmount} />
        <Num label="Interest rate" suffix="% a year" value={rate} step={0.25} onChange={setRate} />
        <Num label="Tenure" suffix="months" value={months} step={6} min={1} onChange={setMonths} />
        <Pills label="How interest is worked out" value={method} onChange={setMethod}
          options={[{ v: "reducing", t: "Reducing balance" }, { v: "flat", t: "Flat rate" }]} />
        <Num label="Processing fee" suffix="% of loan" value={feePct} step={0.25} onChange={setFeePct} hint="We add 18% GST on the fee." />
        <Num label="Other upfront charges" suffix="₹" value={other} step={500} onChange={setOther} hint="Insurance, documentation, stamp duty: anything taken out of the amount you receive." />
      </div>
      <div className="meter lc-out" aria-live="polite">
        {valid ? (
          <>
            <div className="lbl">Your EMI</div>
            <div className="big">{inr(r.emi)}</div>
            <div className="lc-stats">
              <Stat label="Total interest" value={inr(r.totalInterest)} />
              <Stat label="Fee incl. GST" value={inr(r.fee)} />
              <Stat label="You receive" value={inr(r.netReceived)} />
              <Stat label="You pay back in all" value={inr(r.totalPaid)} />
            </div>
            <div className="lc-apr">
              <span className="lbl">Real yearly cost (APR)</span>
              <b>{pct(r.apr)}</b>
              <p>
                The rate you are really paying once the fee and charges are counted, worked out on the money that
                actually reaches your account. Lenders must show this as the APR on your key fact statement.
              </p>
            </div>
            {method === "flat" ? (
              <p className="lc-warn">
                A <b>{rate}% flat rate</b> costs the same as about <b>{pct(r.reducingEquivalent)}</b> on a reducing
                balance. On reducing balance at {rate}% you would pay <b>{inr(r.totalInterest - alt.totalInterest)}</b> less interest.
              </p>
            ) : (
              <p className="lc-note">
                If this were quoted as a {rate}% <b>flat</b> rate, you would pay <b>{inr(alt.totalInterest - r.totalInterest)}</b> more
                interest (EMI {inr(alt.emi)}).
              </p>
            )}
          </>
        ) : (
          <p className="lc-warn">Enter an amount, a tenure and a rate. Charges cannot be more than the loan.</p>
        )}
      </div>
    </div>
    {valid && <Schedule amount={amount} rate={rate} months={months} method={method} />}
    </>
  );
}

function Schedule({ amount, rate, months, method }: { amount: number; rate: number; months: number; method: Method }) {
  const rows = useMemo(() => yearlySchedule(amount, rate, months, method), [amount, rate, months, method]);
  const totI = rows.reduce((a, r) => a + r.interest, 0);
  const pPct = (amount / (amount + totI)) * 100;
  const csv = () => {
    const lines = ["Year,Opening balance,Principal paid,Interest paid,Closing balance",
      ...rows.map((r) => [r.year, r.opening, r.principal, r.interest, r.closing].map((v, i) => (i ? Math.round(v) : v)).join(","))];
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/csv" }));
    a.download = "kibo-repayment-schedule.csv";
    a.click();
  };
  return (
    <div className="card lc-sched">
      <div className="lc-sched-head">
        <h3>Where your money goes</h3>
        <button className="btn small ghost" onClick={csv}>Download schedule (CSV)</button>
      </div>
      <div className="lc-split" aria-label={`Principal ${pPct.toFixed(0)} percent, interest ${(100 - pPct).toFixed(0)} percent`}>
        <span className="p" style={{ width: `${pPct}%` }} />
        <span className="i" style={{ width: `${100 - pPct}%` }} />
      </div>
      <p className="muted lc-legend">
        <span className="dot p" /> Principal {inr(amount)} ({pPct.toFixed(0)}%) &nbsp; <span className="dot i" /> Interest {inr(totI)} ({(100 - pPct).toFixed(0)}%)
      </p>
      <div className="tablewrap">
        <table>
          <thead><tr><th>Year</th><th>Opening balance</th><th>Principal paid</th><th>Interest paid</th><th>Closing balance</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.year}><td>{r.year}</td><td>{inr(r.opening)}</td><td>{inr(r.principal)}</td><td>{inr(r.interest)}</td><td>{inr(r.closing)}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="muted lc-legend">
        {method === "flat"
          ? "On a flat rate, interest stays the same every year because it's charged on the original amount, even as you repay."
          : "On a reducing balance, early EMIs are mostly interest. As the balance falls, more of each EMI repays the loan itself, which is why prepaying early saves the most."}
      </p>
    </div>
  );
}

function RateTab() {
  const [amount, setAmount] = useState(1000000);
  const [months, setMonths] = useState(60);
  const [scenario, setScenario] = useState<Scenario>("floating");
  const [startRate, setStartRate] = useState(10);
  const [changeAfter, setChangeAfter] = useState(12);
  const [newRate, setNewRate] = useState(11);
  const [onChange, setOnChange] = useState<OnChange>("tenure");
  const base = useMemo(() => rateScenario({ amount, months, scenario: "fixed", startRate, changeAfter, newRate, onChange }), [amount, months, startRate, changeAfter, newRate, onChange]);
  const r = useMemo(() => rateScenario({ amount, months, scenario, startRate, changeAfter, newRate, onChange }), [amount, months, scenario, startRate, changeAfter, newRate, onChange]);
  const valid = amount > 0 && months > 0;
  const changed = scenario !== "fixed" && changeAfter > 0 && changeAfter < months;
  const diff = r.totalInterest - base.totalInterest;
  return (
    <div className="lc-grid">
      <div className="card lc-inputs">
        <Num label="Loan amount" suffix="₹" value={amount} step={50000} onChange={setAmount} />
        <Num label="Tenure" suffix="months" value={months} step={12} min={1} onChange={setMonths} />
        <Pills label="Rate type" value={scenario} onChange={setScenario}
          options={[{ v: "fixed", t: "Fixed" }, { v: "floating", t: "Floating" }, { v: "hybrid", t: "Hybrid" }]} />
        <Num label={scenario === "hybrid" ? "Fixed rate for the first period" : scenario === "floating" ? "Starting rate" : "Rate"}
          suffix="% a year" value={startRate} step={0.25} onChange={setStartRate} />
        {scenario !== "fixed" ? (
          <>
            <Num label={scenario === "hybrid" ? "Fixed period" : "Rate changes after"} suffix="months" value={changeAfter} step={6} onChange={setChangeAfter} />
            <Num label={scenario === "hybrid" ? "Floating rate after that" : "New rate"} suffix="% a year" value={newRate} step={0.25} onChange={setNewRate}
              hint="Floating rates follow a benchmark such as the repo rate, plus the lender's spread." />
            <Pills label="When the rate moves, the lender changes" value={onChange} onChange={setOnChange}
              options={[{ v: "tenure", t: "Tenure (EMI stays)" }, { v: "emi", t: "EMI (tenure stays)" }]} />
          </>
        ) : null}
      </div>
      <div className="meter lc-out" aria-live="polite">
        {valid ? (
          <>
            <div className="lbl">{changed ? "EMI at the start" : "Your EMI"}</div>
            <div className="big">{inr(r.firstEmi)}</div>
            <div className="lc-stats">
              {changed ? <Stat label={`EMI from month ${changeAfter + 1}`} value={inr(r.laterEmi)} /> : null}
              <Stat label="Months to repay" value={String(r.monthsPaid)} />
              <Stat label="Total interest" value={inr(r.totalInterest)} />
              {changed ? <Stat label={`vs fixed at ${startRate}%`} value={(diff >= 0 ? "+" : "") + inr(diff)} strong /> : null}
            </div>
            {changed ? (
              <p className={diff > 0 ? "lc-warn" : "lc-note"}>
                {onChange === "tenure" && r.monthsPaid !== months
                  ? <>Your EMI stays the same but the loan runs <b>{r.monthsPaid - months > 0 ? r.monthsPaid - months : months - r.monthsPaid} months {r.monthsPaid > months ? "longer" : "shorter"}</b>. </>
                  : null}
                {diff > 0
                  ? <>The rate change adds <b>{inr(diff)}</b> of interest compared with keeping {startRate}% for the whole loan.</>
                  : <>The rate change saves <b>{inr(-diff)}</b> of interest compared with keeping {startRate}% for the whole loan.</>}
              </p>
            ) : (
              <p className="lc-note">A fixed rate keeps your EMI the same for the whole tenure, whatever happens to market rates. Fixed rates are often set a little higher to cover that.</p>
            )}
          </>
        ) : <p className="lc-warn">Enter an amount and a tenure.</p>}
      </div>
    </div>
  );
}

function OfferTab() {
  const [price, setPrice] = useState(60000);
  const [months, setMonths] = useState(6);
  const [offer, setOffer] = useState<EmiOffer>("instant");
  const [bankRate, setBankRate] = useState(16);
  const [feeRs, setFeeRs] = useState(199);
  const [payFullDiscount, setPayFullDiscount] = useState(0);
  const r = useMemo(() => emiOffer({ price, months, offer, bankRate, feeRs, discountRs: 0, payFullDiscountRs: payFullDiscount }), [price, months, offer, bankRate, feeRs, payFullDiscount]);
  const valid = price > 0 && months > 0;
  return (
    <div className="lc-grid">
      <div className="card lc-inputs">
        <Num label="Price of the product" suffix="₹" value={price} step={1000} onChange={setPrice} />
        <Num label="EMI months" value={months} step={3} min={1} onChange={setMonths} />
        <Pills label="What kind of EMI offer is it?" value={offer} onChange={setOffer}
          options={[{ v: "instant", t: "No-cost: instant discount" }, { v: "cashback", t: "No-cost: cashback later" }, { v: "normal", t: "Normal EMI" }]} />
        <Num label="Card EMI interest rate" suffix="% a year" value={bankRate} step={0.5} onChange={setBankRate} hint="Usually 13–18% for credit card EMIs. Check your card's EMI page." />
        <Num label="Bank processing fee" suffix="₹" value={feeRs} step={50} onChange={setFeeRs} hint="We add 18% GST on the fee." />
        <Num label="Discount only if you pay in full" suffix="₹" value={payFullDiscount} step={500} onChange={setPayFullDiscount}
          hint="Some shops drop a discount when you choose EMI. Enter it here to compare fairly." />
      </div>
      <div className="meter lc-out" aria-live="polite">
        {valid ? (
          <>
            <div className="lbl">You really pay extra</div>
            <div className="big">{inr(r.extraCost)}</div>
            <div className="lc-stats">
              <Stat label="Monthly EMI" value={inr(r.emi)} />
              <Stat label="Interest the shop covers" value={inr(r.merchantCover)} />
              <Stat label="GST on interest" value={inr(r.gstOnInterest)} />
              <Stat label="Fee incl. GST" value={inr(r.fee)} />
              <Stat label="Total via EMI" value={inr(r.totalPaid)} />
              <Stat label="Paying in full" value={inr(r.payFullCost)} />
            </div>
            <p className={r.extraCost > 1 ? "lc-warn" : "lc-note"}>
              {offer === "normal"
                ? <>On a normal EMI you pay the bank's interest yourself, plus 18% GST on that interest.</>
                : <>On a &quot;no-cost&quot; EMI the shop absorbs the interest, but the bank still charges <b>18% GST on that interest</b> and its fee, so it is rarely completely free.{offer === "cashback" ? " With cashback, you pay the interest first and get it back later, so keep track that it arrives." : ""}</>}
            </p>
          </>
        ) : <p className="lc-warn">Enter a price and the number of months.</p>}
      </div>
    </div>
  );
}

export default function LoanCost() {
  const [tab, setTab] = useState<Tab>("cost");
  return (
    <div className="lc">
      <div className="lc-tabs" role="tablist" aria-label="Calculators">
        {([["cost", "True cost of a loan"], ["rate", "Fixed, floating or hybrid"], ["offer", "Is my no-cost EMI free?"]] as [Tab, string][]).map(([v, t]) => (
          <button key={v} role="tab" aria-selected={tab === v} className={tab === v ? "on" : ""} onClick={() => setTab(v)}>{t}</button>
        ))}
      </div>
      {tab === "cost" ? <CostTab /> : tab === "rate" ? <RateTab /> : <OfferTab />}
    </div>
  );
}
