// Blog posts for kibo.money. Each post is a list of blocks: a paragraph (string),
// a heading ({ h }) or a bullet list ({ ul }). Social posts on LinkedIn and X link here.
export type Block = string | { h: string } | { ul: string[] };
export type Post = { slug: string; title: string; date: string; summary: string; tag: string; body: Block[] };

export const POSTS: Post[] = [
  {
    slug: "why-we-named-it-kibo",
    title: "Why we named it Kibo",
    date: "2026-11-24",
    tag: "Our story",
    summary: "Kibo means hope in Japanese. Here's why that is the right word for credit, and the promise it makes us keep.",
    body: [
      "Kibō (希望) is the Japanese word for hope. When we were naming a company that helps people find credit, we kept coming back to it.",
      "Credit, at its best, is a form of hope. It lets someone buy the laptop that gets them the job, fix the shop shutter before the festive rush, or cover a hospital bill without selling the family's gold. At its worst, it is a door that stays shut because your life doesn't fit a form.",
      { h: "The people the form leaves out" },
      "A first job with no credit history. Income that arrives as UPI payments instead of a payslip. A gig, a small shop, a seasonal business. A score that dipped once, years ago, after a hard year. None of these people are bad borrowers. Many repay every obligation they have, every month. But to a scorecard built for salaried, well-documented customers, they look like risk.",
      "There are lenders who serve them well. They look at bank statements, GST returns or cash flows, not just a bureau score. The problem is finding them, and applying to many at once without your details travelling further than you meant.",
      { h: "What Kibo Money does" },
      "We bring those lenders into one place. You see which ones may take a fair look at your application, ordered by lowest starting rate and nothing else. You switch on only the lenders you choose, and only they see your details.",
      { h: "What hope doesn't mean" },
      "Hope isn't a guarantee. We are a lending service provider, not a lender, and every decision is made by a regulated bank or NBFC. We won't promise you a loan. We will promise you a fair look, honest information and control over your data. That is what our tagline means: every story deserves credit.",
    ],
  },
  {
    slug: "credit-invisible-india",
    title: "Credit-invisible: why good borrowers get turned away",
    date: "2026-11-24",
    tag: "Credit access",
    summary: "Being rejected for a loan often says more about the data a lender looked at than about you. What \"thin file\" means, and what you can do.",
    body: [
      "If you've been turned down for a loan, it's natural to assume you did something wrong. Often you didn't. You were simply hard to see.",
      { h: "Thin file, no file" },
      "Lenders lean on credit bureau reports to judge risk. If you've never had a loan or credit card, your report is empty, a \"no file\". If you've had only one or two small products, it is a \"thin file\". Either way, a lender relying only on the bureau has little to go on, and many say no by default.",
      { h: "Irregular income" },
      "Many people earn well but irregularly: freelancers, delivery partners, shop owners, consultants. Without a fixed monthly salary slip, standard checklists struggle, even when the bank account shows steady money coming in.",
      { h: "What helps" },
      {
        ul: [
          "Apply with lenders that underwrite on more than the bureau score, for example on bank statements or business data.",
          "Start small. A modest first loan repaid on time builds the history that opens bigger doors.",
          "Keep income flowing through one bank account, so it's easy to show.",
          "Check your own credit report for errors at least once a year, and get them corrected.",
          "Avoid applying to many lenders at once in a short span; it can look like credit hunger.",
        ],
      },
      "Kibo Money is built for exactly this: matching you with lenders likely to take a fair look, and letting you choose which of them see your details.",
    ],
  },
  {
    slug: "spot-a-fake-loan-app",
    title: "How to spot a fake loan app, and what a real one must show you",
    date: "2026-11-24",
    tag: "Safety",
    summary: "Illegal loan apps still trap people. Six checks that take two minutes, before you share a single document.",
    body: [
      "Digital lending has made credit faster for millions of Indians. It has also given cover to illegal apps that charge hidden fees, misuse contacts and harass borrowers. A few checks will keep you safe.",
      { h: "Six checks before you apply" },
      {
        ul: [
          "Find the lender's name. Every genuine loan comes from a bank or an RBI-registered NBFC, and the app must tell you which one. If you can't find it, stop.",
          "Look the app up in RBI's directory of digital lending apps, which lists apps deployed by regulated lenders.",
          "Ask for the Key Fact Statement. A genuine lender shows you the annual percentage rate and every fee before you sign.",
          "Never pay anything upfront to \"release\" a loan, and never pay into a personal account. A real loan is disbursed straight to your bank account.",
          "Be wary of apps that ask for your contacts, photos or files. They are not needed to judge a loan.",
          "Know the grievance officer. Every lender and lending app must name one, with contact details.",
        ],
      },
      { h: "If something has gone wrong" },
      "Stop paying any unofficial charge, keep screenshots of messages and calls, report the app, and file a complaint with the National Cyber Crime Reporting Portal (cybercrime.gov.in) or by calling 1930. For a regulated lender that doesn't resolve your complaint, you can approach the RBI Ombudsman at cms.rbi.org.in.",
      { h: "Where Kibo Money stands" },
      "We name every lending partner on our website, never charge borrowers, never ask for contacts or photos, and show you exactly what will be shared before you agree.",
    ],
  },
  {
    slug: "your-data-your-switch",
    title: "Your data, your switch: how consent works on Kibo Money",
    date: "2026-11-24",
    tag: "Privacy",
    summary: "Most marketplaces send your details to everyone. We built the opposite: nobody sees you until you switch them on.",
    body: [
      "When you apply for a loan online, you often don't know where your details end up. That is why so many people get calls from lenders they never chose.",
      { h: "One switch per lender" },
      "On Kibo Money, after you verify your mobile number, you see the lenders you may qualify for. Each has its own switch. A lender sees your details only after you switch it on and confirm. Lenders you leave off never see you.",
      { h: "You see exactly what you agree to" },
      "Before you confirm, we show the exact text of what will be shared, with whom and why. We record that text, the time and the policy version with your consent, so there is never any doubt about what you agreed to.",
      { h: "Change your mind anytime" },
      "Your link includes Your Kibo log: every lender that can see your details right now. Switch any lender off, or withdraw everything, in one tap. Withdrawing stops any further sharing.",
      { h: "What we never collect" },
      "We don't ask for your contacts, photos, files or location, and we don't ask for PAN, Aadhaar or bank passwords to show you options.",
    ],
  },
  {
    slug: "for-dsas-one-form-many-lenders",
    title: "For DSAs: one form, many lenders",
    date: "2026-11-24",
    tag: "Kibo Partners",
    summary: "How Kibo Partners helps DSAs and channel partners place more cases, keep consent clean and see every payout.",
    body: [
      "If you source loans for a living, you know the routine: one customer, several lender portals, the same details typed again and again, and little visibility once a file leaves your hands.",
      { h: "What Kibo Partners gives you" },
      {
        ul: [
          "One lead form. Enter a customer once; they see every lender they may qualify for.",
          "Clean consent. Your customer verifies by SMS and switches on lenders themselves, with every consent recorded.",
          "Live tracking. See which lender has each case and its status, through to disbursal.",
          "Clear payouts, calculated on disbursal and shown against every case.",
        ],
      },
      { h: "Why consent matters to you" },
      "Lenders are tightening how they accept sourced cases. A case with a recorded, customer-given consent for that specific lender is a cleaner case, and protects you if a customer ever disputes how their data was used.",
      { h: "Join as a founding partner" },
      "We're onboarding our first DSAs and channel partners now. Sign up on our partners page; we verify every partner before going live.",
    ],
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);
