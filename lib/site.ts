// RBI's Digital Lending Directions expect the LSP's legal entity, grievance officer and
// the regulated lenders it works with to be shown on the website before it takes
// applications.
// Company details shown across the public website. Leave a value empty ("") until it
// is real: empty values are hidden on the site, never shown as placeholders.
export const SITE = {
  // Pre-launch switch. While false, the public site invites borrowers to join the
  // waitlist instead of applying, so we never advertise loans we cannot yet place.
  // Turn it on once at least one lending partner has signed. The /apply journey
  // itself keeps working either way (for testing and partner demos).
  lendingLive: false,
  baseUrl: process.env.APP_URL || "https://kibomoney.in",
  // Public demo: shows a banner, demo logins, demo lenders and on-screen OTPs. Set DEMO_MODE=1.
  // Off in production.
  demo: process.env.DEMO_MODE === "1",
  partnerAgreementVersion: "2026-12",
  brand: "Kibo Money",
  domain: "kibomoney.in",
  tagline: "Every story deserves credit.",
  legalName: "",
  cin: "",
  address: "Gurgaon, Haryana",
  supportEmail: "hello@kibomoney.in",
  partnersEmail: "partners@kibomoney.in",
  supportPhone: "",
  xUrl: "https://x.com/kibomoney_in",
  xHandle: "@kibomoney_in",
  supportHours: "Mon-Sat, 10am-6pm IST",
  grievance: {
    name: "",
    email: "hello@kibomoney.in",
    phone: "",
    address: "",
    responseDays: "7 working days",
  },
};

/** Applications (direct and via partners) are accepted only once lending is live, or on the demo site. */
export const acceptingApplications = SITE.lendingLive || SITE.demo;
