// Company details shown across the public website. Every value in [brackets] is a
// placeholder: replace them with the real details before launch. RBI's Digital
// Lending Directions expect the LSP's grievance officer, and the regulated lenders
// it works with, to be shown on the website.
export const SITE = {
  // Pre-launch switch. While false, the public site invites borrowers to join the
  // waitlist instead of applying, so we never advertise loans we cannot yet place.
  // Turn it on once at least one lending partner has signed. The /apply journey
  // itself keeps working either way (for testing and partner demos).
  lendingLive: false,
  baseUrl: process.env.APP_URL || "https://kibo.money",
  // Public demo: shows a banner, demo logins and on-screen OTPs. Set DEMO_MODE=1.
  demo: process.env.DEMO_MODE === "1",
  partnerAgreementVersion: "2026-11-draft1",
  brand: "Kibo Money",
  domain: "kibo.money",
  tagline: "Every story deserves credit.",
  legalName: "[Legal entity name] Private Limited",
  cin: "[CIN]",
  address: "[Registered office address], Bengaluru, Karnataka [PIN]",
  supportEmail: "kibo.money@zohomail.in",
  partnersEmail: "kibo.money@zohomail.in",
  supportPhone: "[+91 XXXXX XXXXX]",
  supportHours: "[Mon–Sat, 10am–6pm IST]",
  grievance: {
    name: "[Grievance officer name]",
    email: "kibo.money@zohomail.in",
    phone: "[+91 XXXXX XXXXX]",
    address: "[Address for written complaints]",
    responseDays: "[7 working days]",
  },
};
