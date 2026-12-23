import type { BlogPost } from "../../types/blog";

export const homeLoanPost: BlogPost = {
  slug: "30-lakh-home-loan-emi-10-15-20-years",
  title: "₹30 lakh home loan EMI for 10, 15 and 20 years",
  excerpt: "At 8.5%, extending a ₹30 lakh loan from 15 to 20 years cuts the EMI by ₹3,507. See what those five years add to the interest bill.",
  category: { slug: "loans", name: "Loans and credit" },
  tags: ["home loan", "EMI", "loan tenure", "30 lakh"],
  author: { name: "RupeeUncle" },
  publishedAt: "2026-12-20T00:00:00+05:30",
  readingTimeMinutes: 2,
  featuredImage: { url: "/social.png", alt: "RupeeUncle financial calculators" },
  content: `
<p>For a ₹30 lakh loan at a constant annual interest rate of 8.5%, the estimated monthly payment is <strong>₹26,035 over 20 years</strong>. Shorten the term to 15 years and the payment rises to ₹29,542. The shorter term saves about ₹9.31 lakh in total interest.</p>
<h2 id="compare">Compare three repayment schedules</h2>
<p>Each link opens the home loan calculator with the same amount and interest rate. Change the rate to match a quote and compare the total interest as well as the EMI.</p>
<ul>
<li><a href="/calculators/home-loan-calculator#inputs=loanAmount=3000000&amp;annualInterestRate=8.5&amp;loanTenureYears=10">10 years</a> — ₹37,196 a month, with ₹14,63,485 in total interest.</li>
<li><a href="/calculators/home-loan-calculator#inputs=loanAmount=3000000&amp;annualInterestRate=8.5&amp;loanTenureYears=15">15 years</a> — ₹29,542 a month, with ₹23,17,594 in total interest.</li>
<li><a href="/calculators/home-loan-calculator#inputs=loanAmount=3000000&amp;annualInterestRate=8.5&amp;loanTenureYears=20">20 years</a> — ₹26,035 a month, with ₹32,48,327 in total interest.</li>
</ul>
<h2 id="first-payment">Where does the first EMI go?</h2>
<p>In all three examples, the first month's interest is ₹30,00,000 × 8.5% ÷ 12, or ₹21,250. That leaves roughly ₹4,785 of the 20-year EMI to reduce the loan balance. On the 10-year schedule, ₹15,946 goes towards principal in the same month.</p>
<p>That difference carries into the next month. The shorter schedule starts month two with a smaller outstanding balance, so less interest accrues at the same rate.</p>
<h2 id="assumptions">What could change the figures?</h2>
<p>These estimates use monthly payments on a reducing balance. They assume the first payment falls one month after disbursement and exclude processing fees, insurance, rate changes and extra payments. Interest totals use unrounded payments, so multiplying the displayed EMI by the number of months can give a slightly different total.</p>
<p>To model an extra payment during the loan, try the <a href="/calculators/loan-prepayment-calculator">loan prepayment calculator</a>.</p>`,
  tableOfContents: [
    { id: "compare", text: "Compare repayment schedules", level: 2 },
    { id: "first-payment", text: "Where the first EMI goes", level: 2 },
    { id: "assumptions", text: "Assumptions", level: 2 },
  ],
  faqs: [],
  relatedPosts: [],
  relatedCalculators: [
    { name: "Home Loan EMI Calculator", slug: "home-loan-calculator", shortDescription: "Compare loan amounts, interest rates and tenures." },
    { name: "EMI Calculator", slug: "emi-calculator", shortDescription: "Calculate a monthly payment and total interest." },
    { name: "Loan Prepayment Calculator", slug: "loan-prepayment-calculator", shortDescription: "Estimate how an extra payment changes your loan." },
  ],
};
