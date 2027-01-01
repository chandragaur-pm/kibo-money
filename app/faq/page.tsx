import Link from "next/link";

export const metadata = { title: "Loan FAQs: eligibility, credit score and your data", description: "Answers to common questions on loan rejection, applying without credit history, credit score impact, DSA charges and who can see your details." };

const faqs: [string, string][] = [
  ["Is Kibo Money a lender?", "No. Kibo Money is a lending service provider. We help you find lenders and share your details only with the ones you choose. The RBI-regulated lender makes the decision, sets the terms and disburses the loan."],
  ["Does it cost anything?", "No. We never charge borrowers. Lenders pay us when a loan is disbursed. Any fees on the loan itself are charged by the lender and shown in its key fact statement before you sign."],
  ["Will checking affect my credit score?", "No. Seeing your options on Kibo Money does not affect your score. A lender may check your credit report after you apply to it, and will inform you before doing so."],
  ["I have no credit history. Can I still apply?", "Yes, once loan applications open. Some lenders work with first-time borrowers and thin credit files. We cannot promise approval, but we will show you lenders who accept such profiles."],
  ["I have never missed an EMI. Why was my loan rejected?", "Often it's not about you. Lenders reject for reasons like your PIN code not being in their service area, your employer category, a minimum income rule, several recent loans, or simply a thin credit file. Different lenders have different rules, which is why seeing more than one lender helps."],
  ["Does applying to many lenders hurt my credit score?", "It can. Each full application may trigger a credit check, and many checks in a short time can lower your score. On Kibo Money you choose a few lenders that fit, instead of applying everywhere."],
  ["My loan agent (DSA) brought me here. Do I pay them anything?", "No. Kibo Partners are not allowed to charge you any fee. They are paid by us when a loan is disbursed. If anyone asks you for money to get a loan approved, don't pay and report it to our grievance officer."],
  ["Who can see my details?", "Only Kibo Money and the lenders you select. Other lenders do not get your details. You can see the full list anytime in Your Kibo log."],
  ["Can I change my mind?", "Yes. Switch off any lender, or withdraw everything, in one tap from your link. Withdrawing stops further sharing."],
  ["In what order are lenders shown?", "Lenders with the lowest starting interest rate are shown first. Commission does not change the order."],
  ["Will I get spam calls?", "Only the lenders you selected should contact you. If anyone else contacts you claiming to be from Kibo Money, report it to our grievance officer."],
  ["Kibo Money will never ask you for...", "Your OTP over a call, your PIN or passwords, or any payment into a personal account. Loans are disbursed by the lender straight to your bank account."],
  ["I have a complaint. What do I do?", "Raise it with our grievance officer. Complaints about a loan itself can also go to the lender that offered it."],
];

export default function Faq() {
  return (
    <div className="wrap page narrow">
      <section className="pagehead">
        <p className="eyebrow">FAQs</p>
        <h1>Frequently asked <b>questions</b></h1>
      </section>
      <div className="faq">
        {faqs.map(([qn, a]) => (
          <details key={qn} className="card">
            <summary>{qn}</summary>
            <p className="muted">{a}</p>
          </details>
        ))}
      </div>
      <p className="muted" style={{ marginTop: 18 }}>
        Not sure about a loan term? See our <Link href="/glossary">loan glossary</Link>. Need more help? <Link href="/contact">Contact us</Link> or reach our <Link href="/grievance">grievance officer</Link>.
      </p>
    </div>
  );
}
