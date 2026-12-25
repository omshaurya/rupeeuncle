import { homeLoanPost } from "./homeLoan";
import type { BlogPost } from "../../types/blog";

/** Articles written in HTML. The other guides are in notes/, and posts.ts puts the two together. */

export const sipVsLumpsumPost: BlogPost = {
  title: "SIP vs Lumpsum: Which Investment Strategy Wins?",
  slug: "sip-vs-lumpsum-investment-strategy",
  excerpt:
    "A clear, numbers-based comparison of SIP and lumpsum investing — when each approach tends to work better, and how to decide for your own situation.",
  content: `
<p>Every new investor eventually runs into this question: should you invest a lump sum all at once, or spread it out through a Systematic Investment Plan (SIP)? Both are valid strategies, and the right answer depends less on which one is "better" in the abstract and more on your specific situation — how much money you have available, your risk tolerance, and what the market looks like when you're deciding.</p>

<h2 id="how-lumpsum-investing-works">How Lumpsum Investing Works</h2>
<p>A lumpsum investment means putting your entire investible amount into the market at once. If you have ₹5 lakh in savings and decide to invest it all today, that's a lumpsum investment. The principal advantage is time: your full amount starts compounding immediately, with no money sitting on the sidelines waiting to be deployed.</p>
<p>The flip side is timing risk. If you invest a large sum right before a market downturn, your entire corpus takes the hit at once. This is the central trade-off with lumpsum investing — maximum time in the market, but maximum exposure to a single entry point.</p>

<h2 id="how-sip-investing-works">How SIP Investing Works</h2>
<p>A SIP spreads your investment across regular intervals — typically monthly — rather than committing everything on one date. Instead of investing ₹5 lakh today, you might invest ₹20,000 a month for roughly two years.</p>
<p>This approach reduces timing risk through rupee-cost averaging: when markets fall, your fixed monthly amount buys more units; when markets rise, it buys fewer. Over time, this averages out your purchase price rather than betting everything on a single day's valuation.</p>

<h2 id="the-numbers">What the Numbers Actually Show</h2>
<p>Suppose you have ₹1,20,000 available on 1 January. At a hypothetical 1% monthly growth rate, a single investment grows to ₹1,35,219 after 12 months. A <a href="/calculators/sip-calculator#inputs=monthlyInvestment=10000&amp;annualReturnRate=12&amp;investmentPeriodYears=1">₹10,000 monthly SIP</a> paid at the start of each month grows to ₹1,28,093. Both examples invest the same total amount.</p>
<p>The ₹7,126 difference comes from when the money starts earning returns. The comparison assumes uninvested cash earns nothing and ignores fees and taxes. Real markets can fall, and investing from a monthly salary means the full ₹1,20,000 may never be available upfront.</p>

<h2 id="combining-both">A Practical Middle Ground</h2>
<p>Many experienced investors don't pick one exclusively. A common approach: invest a portion as a lumpsum to get meaningful capital working immediately, and run an ongoing SIP with regular income on top of that. This captures the best of both — your existing savings start compounding right away, while ongoing income builds your position gradually rather than waiting to accumulate a future lump sum.</p>
<p>You can model both scenarios directly using the calculators on this site: try the <a href="/calculators/lumpsum-calculator">Lumpsum Calculator</a> for a one-time investment, the <a href="/calculators/sip-calculator">SIP Calculator</a> for monthly contributions, or the <a href="/calculators/wealth-calculator">Wealth Calculator</a> to combine both in a single projection.</p>

<h2 id="conclusion">The Bottom Line</h2>
<p>Neither approach is universally correct. Lumpsum tends to win mathematically over long, rising markets; SIP tends to reduce regret and volatility exposure, and is often simply how people actually save. The better question isn't "which is better" — it's "what am I actually working with, and does that match how I plan to invest?"</p>
`,
  featuredImage: {
    url: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&h=630&fit=crop",
    alt: "Stock market chart showing investment growth over time",
  },
  category: { name: "Mutual funds and ETFs", slug: "funds" },
  tags: ["sip", "lumpsum", "mutual funds", "investing basics"],
  author: {
    name: "RupeeUncle Team",
    bio: "Financial content team focused on practical, numbers-driven personal finance guidance for Indian investors.",
  },
  readingTimeMinutes: 6,
  publishedAt: "2026-05-12T10:00:00.000Z",
  tableOfContents: [
    { id: "how-lumpsum-investing-works", text: "How Lumpsum Investing Works", level: 2 },
    { id: "how-sip-investing-works", text: "How SIP Investing Works", level: 2 },
    { id: "the-numbers", text: "What the Numbers Actually Show", level: 2 },
    { id: "combining-both", text: "A Practical Middle Ground", level: 2 },
    { id: "conclusion", text: "The Bottom Line", level: 2 },
  ],
  faqs: [
    {
      question: "Is SIP always safer than lumpsum?",
      answer:
        "Not necessarily safer in every sense — SIP reduces timing risk (the chance of investing everything right before a downturn), but it also means less time in the market for money invested later in the SIP schedule. 'Safer' depends on what risk you're most concerned about.",
    },
    {
      question: "Can I switch from SIP to lumpsum or vice versa?",
      answer:
        "Yes. There's no rule requiring you to stick with one approach — many investors adjust their strategy based on market conditions, available capital, and changing financial goals over time.",
    },
    {
      question: "What if I get a bonus or windfall — should I SIP it or invest as lumpsum?",
      answer:
        "This is genuinely debated even among financial advisors. A common practical compromise is to invest the windfall via a shorter SIP (e.g. spread over 3-6 months) rather than either extreme — getting most of the benefit of immediate deployment while still reducing single-point timing risk.",
    },
  ],
  relatedPosts: [],
  relatedCalculators: [
    { name: "SIP Calculator", slug: "sip-calculator", shortDescription: "Calculate SIP returns" },
    { name: "Lumpsum Calculator", slug: "lumpsum-calculator", shortDescription: "Calculate lumpsum returns" },
    { name: "Wealth Calculator", slug: "wealth-calculator", shortDescription: "Combine SIP and lumpsum" },
  ],
};

export const newVsOldRegimePost: BlogPost = {
  title: "New vs Old Tax Regime: How to Actually Decide for FY 2026-27",
  slug: "new-vs-old-tax-regime-fy-2025-26",
  excerpt:
    "The new tax regime is now the default — but that doesn't mean it's automatically better for you. Here's how to work out which regime actually saves you more.",
  content: `
<p>Since the new tax regime became the default option, a lot of salaried taxpayers have simply gone with it without checking whether the older regime might still save them more money. The honest answer is: it depends entirely on how many deductions you're eligible for and actually use.</p>

<h2 id="the-core-tradeoff">The Core Trade-off</h2>
<p>The new regime offers lower slab rates but strips away most deductions and exemptions — no HRA exemption, no Section 80C, no home loan interest deduction for a self-occupied property under Section 24(b), among others. The old regime keeps higher slab rates but lets you reduce your taxable income substantially if you have the right mix of investments, insurance, and housing costs.</p>
<p>Check the <a href="https://www.incometax.gov.in/iec/foportal/help/individual/return-applicable-1">Income Tax Department’s guide for salaried individuals</a> for the applicable slabs and rebates. The figures here cover ordinary salary income for resident individuals in FY 2026–27. The rates are the same as in FY 2025–26.</p>

<h2 id="who-the-new-regime-favors">Who the New Regime Tends to Favor</h2>
<p>If you don't have a home loan, don't invest heavily in tax-saving instruments like PPF or ELSS, and don't pay substantial rent that would qualify for HRA exemption, the new regime is usually the better deal. Its lower slabs and higher tax-free threshold (income up to ₹12.75 lakh is effectively tax-free for salaried individuals after the standard deduction and Section 87A rebate) often beat what the old regime would offer once you've stripped away deductions you're not actually claiming.</p>

<h2 id="who-the-old-regime-favors">Who the Old Regime Tends to Favor</h2>
<p>If you're paying a home loan (interest deduction up to ₹2 lakh under Section 24(b)), contributing the maximum ₹1.5 lakh to Section 80C instruments, paying for health insurance (Section 80D), and claiming HRA on significant rent, those deductions can add up to ₹4-5 lakh or more being knocked off your taxable income — often enough to make the old regime's higher slab rates a non-issue.</p>

<h2 id="how-to-actually-check">How to Actually Check, Rather Than Guess</h2>
<p>Rather than relying on a rule of thumb, the only reliable way to know is to calculate your actual tax under both regimes using your real numbers. Use the <a href="/calculators/income-tax-calculator-new-regime">Income Tax Calculator</a> on this site to see your new-regime liability. The <a href="/calculators/old-vs-new-tax-regime-calculator">Old vs New Tax Regime Calculator</a> then compares it with the old regime, using your own deductions. For the HRA part, start with the <a href="/calculators/hra-exemption-calculator">HRA Exemption Calculator</a>.</p>
<p>For many people the gap is small enough that it isn't worth agonizing over — but for those with a home loan and full 80C utilization, the difference can run into tens of thousands of rupees a year, which is worth the ten minutes it takes to actually check.</p>

<h2 id="can-you-switch">Can You Switch Regimes Each Year?</h2>
<p>Salaried individuals without business income can choose their preferred regime every financial year when filing their return — you're not locked in. This means it's worth re-checking your decision annually, especially after major life changes like taking a home loan, having a child, or a significant salary change.</p>
`,
  featuredImage: {
    url: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&h=630&fit=crop",
    alt: "Calculator and tax documents on a desk",
  },
  category: { name: "Tax", slug: "tax" },
  tags: ["income tax", "tax regime", "tax planning"],
  author: {
    name: "RupeeUncle Team",
    bio: "Financial content team focused on practical, numbers-driven personal finance guidance for Indian investors.",
  },
  readingTimeMinutes: 7,
  publishedAt: "2026-06-02T10:00:00.000Z",
  tableOfContents: [
    { id: "the-core-tradeoff", text: "The Core Trade-off", level: 2 },
    { id: "who-the-new-regime-favors", text: "Who the New Regime Tends to Favor", level: 2 },
    { id: "who-the-old-regime-favors", text: "Who the Old Regime Tends to Favor", level: 2 },
    { id: "how-to-actually-check", text: "How to Actually Check, Rather Than Guess", level: 2 },
    { id: "can-you-switch", text: "Can You Switch Regimes Each Year?", level: 2 },
  ],
  faqs: [
    {
      question: "Is the new tax regime compulsory now?",
      answer:
        "It's the default regime, meaning it applies automatically unless you actively choose the old regime when filing your return. Salaried individuals can switch between regimes each year; those with business income face more restrictions on switching frequency.",
    },
    {
      question: "Does the old regime still allow the standard deduction?",
      answer:
        "Yes, but at a lower amount — ₹50,000 under the old regime versus ₹75,000 under the new regime for salaried individuals.",
    },
  ],
  relatedPosts: [],
  relatedCalculators: [
    { name: "Income Tax Calculator", slug: "income-tax-calculator-new-regime", shortDescription: "Calculate tax under new regime" },
    { name: "Old vs New Tax Regime Calculator", slug: "old-vs-new-tax-regime-calculator", shortDescription: "Compare both regimes with your deductions" },
    { name: "HRA Exemption Calculator", slug: "hra-exemption-calculator", shortDescription: "Calculate HRA exemption" },
  ],
};

export const emergencyFundPost: BlogPost = {
  title: "How Much Emergency Fund Do You Actually Need?",
  slug: "how-much-emergency-fund-do-you-need",
  excerpt:
    "The '6 months of expenses' rule is a starting point, not a universal answer. Here's how to figure out the right number for your specific situation.",
  content: `
<p>If you've read anything about personal finance, you've heard the standard advice: keep 3-6 months of expenses in an emergency fund. It's good advice as a default, but treating it as a one-size-fits-all number misses the point of why an emergency fund exists in the first place.</p>

<h2 id="why-the-default-varies">Why the "Default" Number Varies So Much</h2>
<p>The logic behind any emergency fund target is simple: how long could you realistically go without income before you'd need this money, and how predictable is your income in the first place? A salaried employee at a stable company has a fairly predictable risk — job loss, if it happens, typically takes a few months to resolve through severance, notice periods, and the time to find new work. That's where the "6 months" figure comes from.</p>
<p>But that number was never meant to apply equally to everyone. A freelancer or business owner with genuinely unpredictable monthly income is taking on a different kind of risk entirely — not just the risk of losing income, but the risk of income simply being lower in any given month. For that kind of work, 9-12 months of expenses is a more realistic target.</p>

<h2 id="what-counts-as-expenses">What Actually Counts as "Expenses" Here</h2>
<p>A common mistake is calculating this off your <em>income</em> rather than your essential <em>expenses</em>. Your emergency fund needs to cover what you'd actually have to keep paying if income stopped — rent or EMI, groceries, utilities, insurance premiums, and any other fixed monthly commitment. Discretionary spending (dining out, subscriptions, shopping) isn't part of this calculation, since that's exactly the spending you'd cut first in an actual emergency.</p>

<h2 id="dependents-change-the-math">Dependents Change the Math</h2>
<p>If you're the sole income earner for a household with children or dependent parents, your risk tolerance for being caught short is lower — a job loss doesn't just affect you, it affects everyone relying on that income. Adding 1-2 extra months of coverage per dependent is a reasonable adjustment on top of the base recommendation for your employment type.</p>

<h2 id="where-to-keep-it">Where to Actually Keep This Money</h2>
<p>Consider how quickly you could pay a bill due today. Check withdrawal limits, settlement times and any penalties for early withdrawal. If the value of an investment can fall, the balance available in an emergency can also change.</p>

<h2 id="calculate-your-number">Calculating Your Own Number</h2>
<p>For example, ₹40,000 of essential monthly spending means ₹1,20,000 for three months or ₹2,40,000 for six. If you already have ₹60,000 set aside, the six-month target leaves a gap of ₹1,80,000. At ₹10,000 a month, that takes 18 months to close before interest.</p>
<p>Use the <a href="/calculators/emergency-fund-calculator">Emergency Fund Calculator</a> on this site — enter your actual essential monthly expenses, pick the coverage period that matches your employment type and risk tolerance, and see exactly how much you need and how long it'll take to build at your current saving rate.</p>
`,
  featuredImage: {
    url: "https://images.unsplash.com/photo-1579621970795-87facc2f976d?w=1200&h=630&fit=crop",
    alt: "Piggy bank and coins representing savings",
  },
  category: { name: "Money basics", slug: "money-basics" },
  tags: ["emergency fund", "savings", "financial planning"],
  author: {
    name: "RupeeUncle Team",
    bio: "Financial content team focused on practical, numbers-driven personal finance guidance for Indian investors.",
  },
  readingTimeMinutes: 5,
  publishedAt: "2026-04-20T10:00:00.000Z",
  tableOfContents: [
    { id: "why-the-default-varies", text: "Why the \"Default\" Number Varies So Much", level: 2 },
    { id: "what-counts-as-expenses", text: "What Actually Counts as \"Expenses\" Here", level: 2 },
    { id: "dependents-change-the-math", text: "Dependents Change the Math", level: 2 },
    { id: "where-to-keep-it", text: "Where to Actually Keep This Money", level: 2 },
    { id: "calculate-your-number", text: "Calculating Your Own Number", level: 2 },
  ],
  faqs: [
    {
      question: "Should I build my emergency fund before investing in mutual funds?",
      answer:
        "Generally yes — without an emergency fund, an unexpected expense can force you to sell investments at a bad time (or take on high-interest debt) to cover it. Most financial planners recommend establishing at least a basic emergency fund before prioritizing other investment goals.",
    },
    {
      question: "What if I have a credit card limit as a backup — do I still need cash savings?",
      answer:
        "A credit card can help in a pinch, but relying on it as your primary emergency fund means paying high interest rates (often 30%+ annually) on whatever you can't pay off immediately, which can turn a temporary setback into a longer-term debt problem.",
    },
  ],
  relatedPosts: [],
  relatedCalculators: [
    { name: "Emergency Fund Calculator", slug: "emergency-fund-calculator", shortDescription: "Calculate your emergency fund target" },
    { name: "Budget Calculator", slug: "budget-calculator", shortDescription: "50/30/20 budget rule" },
  ],
};

export const guides: BlogPost[] = [
  homeLoanPost,
  sipVsLumpsumPost,
  newVsOldRegimePost,
  emergencyFundPost,
];
