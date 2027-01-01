# Kibo Money: thought process and mental model

*Draft 1, 1 January 2027. Prepared for Chandra Gaur to review and edit.*

This document explains how we think about the problem and how we take decisions.

## The starting point

Chandra has worked on two sides of lending: building a DSA network, and building a digital loan journey for direct customers. Both had the same problem. How do you bring the right customer to the right lender, with the right information?

Kibo Money puts both channels on one platform.

## The basic model

```
Direct customers ----\
                      >---- Kibo Money ----> Matching lenders ----> Loan disbursed
DSAs and partners ---/      (one form,        (customer            (lender pays Kibo,
                             consent)          selects)             Kibo pays the DSA)
```

Money goes from the lender to the borrower. It never passes through Kibo Money.

## Seven ideas behind our decisions

### 1. A rejection is often a matching problem
A lender may reject a good customer because of PIN code, employer type, minimum income or a thin credit file. Another lender may accept the same customer. So we work on matching before we work on getting more leads.

### 2. Fewer applications are better
Every full loan application can lead to a credit check. Too many checks can lower the score. We want a customer to apply to one or two suitable lenders, not ten.

### 3. Show the full cost, not just the interest rate
A 10% flat rate costs about the same as 18% on a reducing balance. Customers should see EMI, fees, GST and APR together. That is why the calculator came before the loan application.

### 4. Consent belongs to the customer
A DSA can bring the customer, but cannot give consent for them. The customer verifies by OTP and selects each lender. This protects the customer, the DSA and the lender.

### 5. Commission should not decide the order
If commission changes the ranking, customers will stop trusting the list. Lenders are listed by lowest starting interest rate, and the rule is published on the website.

### 6. The DSA is a partner, not only a lead source
Many customers still need someone to explain documents and follow up. Technology should remove the DSA's repeat work, not the DSA.

### 7. Trust first, then scale
We say clearly that we are not a lender, that approval is not guaranteed and that applications are not open yet. It may slow growth in the beginning, but a loan brand without trust does not last.

## How we take a decision

Before building anything, we ask these questions in this order:

1. Is it allowed under RBI rules and our lender agreements?
2. Does it help the borrower, or only us?
3. Does it increase approved and disbursed cases, or only the number of leads?
4. Can we test it with a small group first?
5. Will we be comfortable explaining it publicly?

If the answer to 1 or 2 is no, we do not build it.

## Trade-offs we have accepted

| We chose | Over | Because |
|---|---|---|
| Waitlist before launch | Taking applications without a lender | We should not collect data we cannot use |
| DSAs and direct customers together | Only one channel | Each reaches customers the other cannot |
| Few lenders with clear rules | A long list of lender logos | A logo does not help if the customer will be rejected |
| Simple words | Promises like "instant approval" | We do not control approval |

## Questions still open

- Which loan product should come first: personal loan, business loan or gold loan?
- Should we start in one city or state, or accept cases from all over India?
- When should we connect with larger marketplaces, and when directly with lenders?
- Should offers such as cards and insurance come in 2027, or only after loans are stable?
