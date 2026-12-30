import { SITE } from "@/lib/site";

export const metadata = { title: "Kibo Partner agreement" };

export default function Agreement() {
  return (
    <div className="side-partner">
      <div className="wrap page narrow">
        <p className="eyebrow">Kibo Partners · version {SITE.partnerAgreementVersion}</p>
        <h1>Kibo Partner agreement</h1>
        <div className="notice">
          Draft summary for planning only. Have a lawyer prepare the binding agreement, which partners should e-sign
          during verification, before any partner goes live.
        </div>
        <h3>1. What you do</h3>
        <p>You introduce customers who want a loan and submit their basic details through Kibo Partners. You are not an agent of any lender and may not promise approval, rates or terms.</p>
        <h3>2. Customer consent</h3>
        <p>You submit only customers who have agreed to be contacted by Kibo Money. Each customer verifies their own mobile number and chooses lenders themselves. You never accept consent, OTPs or documents on a customer&apos;s behalf.</p>
        <h3>3. Conduct</h3>
        <p>No fees from customers, no misleading claims, no harassment, and no sharing of customer data outside Kibo Partners. You follow the lenders&apos; fair practices codes and applicable RBI directions.</p>
        <h3>4. Payouts</h3>
        <p>You earn a share of the fee a lender pays Kibo Money on a disbursed loan sourced by you, at the share agreed when you are approved. Payouts go only to your verified bank account, after deduction of applicable taxes.</p>
        <h3>5. Verification</h3>
        <p>We verify your PAN, GST (if any), bank account and KYC before approval, and may re-verify at any time.</p>
        <h3>6. Data</h3>
        <p>Customer data you handle is protected under our privacy policy and the DPDP Act. You delete anything you hold outside the platform once a case is submitted.</p>
        <h3>7. Ending the agreement</h3>
        <p>Either side may end it with notice. We may suspend a partner immediately for misconduct or customer complaints.</p>
      </div>
    </div>
  );
}
