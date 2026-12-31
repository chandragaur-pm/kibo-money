// Blog posts for kibomoney.in. Each post is a list of blocks: a paragraph (string),
// a heading ({ h }) or a bullet list ({ ul }). Social posts on LinkedIn and X link here.
export type Block = string | { h: string } | { ul: string[] };
export type Post = { slug: string; title: string; date: string; summary: string; tag: string; body: Block[] };

export const POSTS: Post[] = [
  {
    slug: "your-first-loan-is-a-beginning",
    title: "Your first loan is a beginning, not a one-off",
    date: "2026-12-31",
    tag: "Credit access",
    summary: "Lenders increasingly see a first loan as the start of a relationship. How repaying one small loan well can unlock better rates and bigger limits later, and how to make it count.",
    body: [
      "Most people treat a loan as a single transaction: you need money, you borrow, you repay, done. Lenders increasingly see it differently. For them, your first loan is the start of a relationship, and how you handle it decides what they offer you next.",
      { h: "Why the first loan is the hardest" },
      "With no credit history, a lender has very little to go on. That's why first-time borrowers often get smaller amounts, higher rates or a flat no. It isn't a judgement on you. It's a lack of data.",
      { h: "What changes after you repay well" },
      {
        ul: [
          "You now have a credit history that any lender can see on your bureau report.",
          "Your score starts to reflect how you actually behave, not just the absence of a record.",
          "Lenders who have seen you repay on time are more willing to offer a second loan, often at a better rate or with a higher limit.",
        ],
      },
      { h: "Bureau scores aren't the whole story" },
      "More lenders now look beyond the score too: your bank statements, how steady your income is, how long you've been in your job or business, and, with your consent, other data that shows whether you can repay today. That's good news if your story doesn't fit a standard form.",
      { h: "How to make your first loan count" },
      {
        ul: [
          "Borrow only what you need, at an EMI that fits comfortably. A smaller loan repaid on time beats a bigger one you struggle with.",
          "Set up auto-debit so you never miss a due date by accident.",
          "Don't apply to many lenders at once. Each full application can trigger a credit check.",
          "Check the real cost, including fees and GST, before you sign. Our real loan cost calculator shows it in a minute.",
        ],
      },
      "Every story deserves credit, and the first chapter matters most.",
    ],
  },
  {
    slug: "kibo-money-is-here",
    title: "Kibo Money is here: what's open today, and what's next",
    date: "2026-12-31",
    tag: "Our story",
    summary: "We're opening the doors in stages. Here's what you can use on kibomoney.in today, what's coming, and the promises that won't change.",
    body: [
      "Today we're switching on kibomoney.in. Kibo means hope in Japanese, and that is the whole idea: credit for people whose story doesn't fit a standard form, such as first-time borrowers, thin credit files, gig and self-employed income.",
      { h: "What's open today" },
      {
        ul: [
          "The real loan cost calculator. Compare flat and reducing rates, fixed and floating, and see what \"no-cost\" EMI really costs once GST and fees are added.",
          "Plain-English guides on credit, EMIs and staying safe from fake loan apps.",
          "Kibo Partners onboarding for DSAs and channel partners. Register now and we verify your business ahead of launch.",
          "The waitlist. Leave your email and we'll write once, the day loan applications open.",
        ],
      },
      { h: "What's next" },
      "Loan applications open when our first RBI-regulated lending partners go live. Every lender will be listed on our lending partners page with its registration details before we take a single application.",
      { h: "What won't change" },
      {
        ul: [
          "You never pay us a fee. Lenders pay us when a loan is disbursed.",
          "Lenders are listed by lowest starting rate, never by what they pay us.",
          "Only the lenders you switch on see your details.",
          "We never promise approval. The lender makes every decision.",
        ],
      },
      "If you've ever been told no because of a missing score rather than a missing ability to repay, this is for you. Every story deserves credit.",
    ],
  },
  {
    slug: "flat-rate-vs-reducing-rate",
    title: "A 10% flat rate is really about 18%: flat vs reducing interest, explained",
    date: "2026-12-31",
    tag: "Loan basics",
    summary: "Two loans can both say \"10%\" and cost very different amounts. How flat and reducing rates work, with real numbers, and the one question to ask every lender.",
    body: [
      "When a lender quotes you an interest rate, the number alone doesn't tell you what the loan costs. You also need to know how the interest is calculated.",
      { h: "Flat rate: interest on the full amount, every month" },
      "On a flat rate, interest is charged on the original loan amount for the whole tenure, even though you repay part of it every month. Take ₹1,00,000 at 10% flat for 3 years: the interest is ₹30,000, and the EMI is ₹1,30,000 ÷ 36 = about ₹3,611.",
      { h: "Reducing rate: interest only on what you still owe" },
      "On a reducing (or reducing-balance) rate, each month's interest is charged only on the amount still outstanding. The same ₹1,00,000 at 10% reducing for 3 years has an EMI of about ₹3,227 and total interest of about ₹16,160, roughly half.",
      { h: "Converting one to the other" },
      "That 10% flat loan, expressed as a reducing rate, is about 17.9% a year. Same headline number, very different cost. This is why a flat rate is often quoted on consumer durable, two-wheeler and some personal loans: it looks smaller.",
      { h: "The one question to ask" },
      "Ask: \"What is the annual percentage rate (APR), including all fees?\" Regulated lenders must show the APR in the key fact statement before you sign. If a lender can't or won't tell you, walk away.",
      "Try your own numbers in our real loan cost calculator. It converts flat to reducing, adds fees and GST, and shows the APR.",
    ],
  },
  {
    slug: "is-no-cost-emi-really-free",
    title: "Is \"no-cost EMI\" really free?",
    date: "2026-12-31",
    tag: "Loan basics",
    summary: "The interest is usually given back as a discount, but GST on that interest and a processing fee are not. What a ₹30,000 phone on no-cost EMI actually costs.",
    body: [
      "\"No-cost EMI\" is everywhere at checkout. It usually isn't a zero-interest loan. The card issuer or lender still charges interest; the seller gives you an upfront discount equal to that interest, so the EMIs add up to the sticker price.",
      { h: "What you still pay" },
      {
        ul: [
          "GST at 18% on the interest component, because interest on card EMIs is a taxable financial service.",
          "A processing fee, often ₹99 to ₹299, plus 18% GST on it.",
          "Sometimes, the discount you lose: the same product may be cheaper with a full upfront payment.",
        ],
      },
      { h: "A worked example" },
      "A ₹30,000 phone on a 6-month no-cost EMI where the bank charges 15% interest: the interest is about ₹1,330, given back as a discount. But GST on that interest is about ₹240, and a ₹199 processing fee becomes about ₹235 with GST. You pay roughly ₹475 more than the sticker price.",
      { h: "When it's still worth it" },
      "If you'd otherwise dip into an emergency fund or pay with a high-interest credit card balance, a few hundred rupees may be a fair price for spreading the cost. Just make the choice with the real number in front of you.",
      "Our real loan cost calculator has a no-cost EMI tab: enter the price, tenure, rate and fee, and it shows exactly what you pay.",
    ],
  },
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

/** Reading time in minutes at about 200 words a minute. */
export const readMins = (p: Post) => {
  const text = p.body.map((b) => (typeof b === "string" ? b : Object.values(b).flat().join(" "))).join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
};
