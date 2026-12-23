import { Link } from "react-router-dom";
import Logo from "../brand/Logo";

const CALC_LINKS_1 = [
  { label: "SIP Calculator", to: "/calculators/sip-calculator" },
  { label: "EMI Calculator", to: "/calculators/emi-calculator" },
  { label: "FD Calculator", to: "/calculators/fd-calculator" },
  { label: "PPF Calculator", to: "/calculators/ppf-calculator" },
  { label: "Income Tax (New)", to: "/calculators/income-tax-calculator-new-regime" },
  { label: "FIRE Calculator", to: "/calculators/fire-calculator" },
  { label: "CAGR Calculator", to: "/calculators/cagr-calculator" },
  { label: "Capital Gains", to: "/calculators/capital-gains-calculator" },
];

const CALC_LINKS_2 = [
  { label: "NPS Calculator", to: "/calculators/nps-calculator" },
  { label: "EPF Calculator", to: "/calculators/epf-calculator" },
  { label: "GST Calculator", to: "/calculators/gst-calculator" },
  { label: "Step-Up SIP", to: "/calculators/step-up-sip-calculator" },
  { label: "Net Worth", to: "/calculators/net-worth-calculator" },
  { label: "Goal Planning", to: "/calculators/goal-planning-calculator" },
  { label: "Loan Eligibility", to: "/calculators/loan-eligibility-calculator" },
  { label: "Break-Even", to: "/calculators/break-even-calculator" },
];

const LEGAL_LINKS = [
  { label: "Blog", to: "/blog" },
  { label: "About Us", to: "/about-us" },
  { label: "Contact Us", to: "/contact-us" },
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Terms & Conditions", to: "/terms-and-conditions" },
  { label: "Disclaimer", to: "/disclaimer" },
  { label: "Cookie Policy", to: "/cookie-policy" },
  { label: "Affiliate Disclosure", to: "/affiliate-disclosure" },
  { label: "DMCA Policy", to: "/dmca-policy" },
];

const COLUMNS = [
  { title: "Popular", links: CALC_LINKS_1 },
  { title: "More calculators", links: CALC_LINKS_2 },
  { title: "RupeeUncle", links: LEGAL_LINKS },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-rule bg-tint print:hidden">
      <div className="wrap grid gap-x-8 gap-y-12 py-14 sm:grid-cols-3 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div className="sm:col-span-3 lg:col-span-1">
          <Link to="/" aria-label="RupeeUncle home" className="inline-block"><Logo /></Link>
          <p className="mt-4 max-w-sm text-muted">
            Free calculators for Indian households and businesses. Your amounts stay in your browser unless you share a link.
          </p>
        </div>
        {COLUMNS.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <p className="mb-3 font-bold">{title}</p>
            <ul>
              {links.map(({ label, to }) => (
                <li key={to}>
                  <Link to={to} className="inline-block py-1.5 text-muted underline-offset-4 hover:text-ink hover:underline">{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="wrap border-t border-rule py-6 text-sm text-muted">
        © {new Date().getFullYear()} RupeeUncle. All calculators are for informational purposes only and do not constitute financial, investment, or tax advice.
      </div>
    </footer>
  );
}
