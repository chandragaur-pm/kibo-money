// Consent wording is versioned and stored verbatim with every consent record,
// so you can prove exactly what the customer agreed to. Have counsel review
// before going live; bump POLICY_VERSION whenever any text changes.

export const POLICY_VERSION = "2026-11-v4";

export const PLATFORM_CONSENT_TEXT =
  "I agree that Kibo Money may collect and use the details I have provided to check my eligibility " +
  "and show me loan offers from partner lenders, and to contact me about this request. " +
  "My details will not be shared with any lender until I choose that lender on the next screen. " +
  "I can withdraw this consent at any time using the link sent to me.";

export const lenderConsentText = (lenderName: string) =>
  `I agree to Kibo Money sharing my name, phone number, date of birth, city, employment and income details, ` +
  `and loan request with ${lenderName} so that it can assess my application and contact me. ` +
  `I understand ${lenderName} is responsible for its own loan decision, pricing and terms, ` +
  `and that I can withdraw this consent at any time.`;
