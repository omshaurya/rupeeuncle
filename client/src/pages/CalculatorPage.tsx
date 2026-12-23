import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { sampleCalculatorConfigs } from "../data/calculatorConfigs/sampleConfigs";
import { posts } from "../data/blogPosts/posts";
import JsonLd, { BreadcrumbData } from "../components/JsonLd";
import { SITE, useSeo } from "../hooks/useSeo";
import CalculatorRunner from "../components/calculators/CalculatorRunner";
import FaqAccordion from "../components/calculators/FaqAccordion";
import PageBand from "../components/ui/PageBand";
import RelatedCalculators from "../components/blog/RelatedCalculators";
import RelatedPosts from "../components/blog/RelatedPosts";

const searchTitles: Record<string, string> = {
  "sip-calculator": "SIP Calculator for Monthly Mutual Fund Returns",
  "emi-calculator": "EMI Calculator for Home, Car and Personal Loans",
  "fd-calculator": "FD Calculator for Fixed Deposit Interest and Maturity",
  "rd-calculator": "RD Calculator for Recurring Deposit Maturity",
  "ppf-calculator": "PPF Calculator for Interest and Maturity Amount",
  "income-tax-calculator-new-regime": "Income Tax Calculator FY 2026-27 (New Regime)",
  "lumpsum-calculator": "Lumpsum Calculator for Mutual Fund Returns",
  "fire-calculator": "FIRE Calculator for Early Retirement in India",
  "home-loan-calculator": "Home Loan EMI Calculator with Repayment Schedule",
  "hra-exemption-calculator": "HRA Exemption Calculator FY 2026-27",
  "tds-calculator": "TDS on Salary Calculator FY 2026-27",
  "nps-calculator": "NPS Calculator for Pension and Lump Sum",
  "epf-calculator": "EPF Calculator for PF Balance at Retirement",
  "gst-calculator": "GST Calculator to Add or Remove GST",
  "nsc-calculator": "NSC Calculator for Interest and Maturity Value",
  "scss-calculator": "Senior Citizens Savings Scheme (SCSS) Calculator",
  "sukanya-samriddhi-yojana-calculator": "Sukanya Samriddhi Yojana (SSY) Calculator",
  "kvp-calculator": "Kisan Vikas Patra (KVP) Calculator",
  "post-office-mis-calculator": "Post Office Monthly Income Scheme (MIS) Calculator",
  "swp-calculator": "SWP Calculator for Monthly Mutual Fund Withdrawals",
  "xirr-calculator": "XIRR Calculator for Irregular Investments",
  "cagr-calculator": "CAGR Calculator for Annualised Investment Returns",
};

export default function CalculatorPage() {
  const { slug } = useParams<{ slug: string }>();
  const config = slug && Object.prototype.hasOwnProperty.call(sampleCalculatorConfigs, slug) ? sampleCalculatorConfigs[slug] : null;

  useSeo({
    title: config ? searchTitles[config.slug] ?? config.name : "Calculator not found",
    noindex: !config,
    // Short ones leave room in search results, so say what else is on the page.
    description: !config ? "Free financial calculator"
      : config.shortDescription.length < 90 ? config.shortDescription + " Free, with the formula, a worked example and a PDF report."
      : config.shortDescription,
    canonicalPath: `/calculators/${slug}`,
  });

  // Related calculators: same category, excluding this one — capped at 3
  const relatedCalculators = useMemo(() => {
    if (!config?.category) return [];
    return Object.values(sampleCalculatorConfigs)
      .filter((c) => c.slug !== config.slug && c.category?.slug === config.category?.slug)
      .slice(0, 3)
      .map((c) => ({ slug: c.slug, name: c.name, shortDescription: c.shortDescription, icon: c.icon }));
  }, [config]);

  const relatedPosts = posts.filter(post =>
    post.relatedCalculators.some(calc => calc.slug === slug)
  ).slice(0, 3);

  if (!config) {
    return (
      <div className="wrap py-20">
        <h1 className="text-4xl font-extrabold">Calculator not found</h1>
        <p className="mt-3 text-lg text-muted">There isn’t a calculator at this address. It may have moved.</p>
        <Link to="/calculators" className="btn-primary mt-6">Browse all calculators</Link>
      </div>
    );
  }

  const { category } = config;
  return (
    <div data-cat={category?.slug}>
      <JsonLd data={{
        "@type": "WebApplication", name: config.name, description: config.shortDescription,
        url: SITE + "/calculators/" + config.slug, applicationCategory: "FinanceApplication",
        operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
      }} />
      <BreadcrumbData items={[
        ["Calculators", "/calculators"],
        ...(category ? [[category.name, "/calculators/category/" + category.slug] as [string, string]] : []),
        [config.name, "/calculators/" + config.slug],
      ]} />
      <PageBand
        title={config.name}
        intro={config.shortDescription}
        category={category?.slug}
        trail={[
          { label: "Home", to: "/" },
          { label: "Calculators", to: "/calculators" },
          ...(category ? [{ label: category.name, to: "/calculators/category/" + category.slug }] : []),
        ]}
      />

      <div className="wrap pt-8 sm:pt-10">
        {["incomeTaxNew", "tdsOnSalary"].includes(config.formulaKey) && (
          <p className="mb-8 max-w-3xl rounded bg-brand-soft p-4">
            This estimate covers ordinary salary income for resident individuals in FY 2026–27. The rates are the same as in FY 2025–26.
            It excludes surcharge and special-rate income.{" "}
            <a className="link" href="https://www.incometax.gov.in/iec/foportal/help/individual/return-applicable-1">Check the Income Tax Department’s rates</a>.
          </p>
        )}
        {config.formulaKey === "oldVsNewRegime" && (
          <p className="mb-8 max-w-3xl rounded bg-brand-soft p-4">
            This covers salary income of up to ₹50 lakh for resident individuals. The rates are the same in FY 2025–26 and FY 2026–27.
            It leaves out surcharge, special-rate income and employer NPS contributions.{" "}
            <a className="link" href="https://www.incometax.gov.in/iec/foportal/help/individual/return-applicable-1">Check the Income Tax Department’s rates</a>.
          </p>
        )}
        <CalculatorRunner key={config.slug} config={config} />

        <div className="mt-16 grid gap-x-16 gap-y-14 lg:grid-cols-2">
          {config.longDescription && (
            <section>
              <h2 className="mb-3 text-2xl font-bold">About this calculator</h2>
              <p className="max-w-[65ch] text-lg leading-relaxed">{config.longDescription}</p>
            </section>
          )}
          {config.faqs && config.faqs.length > 0 && <FaqAccordion faqs={config.faqs} />}
        </div>

        <div className="mt-16 space-y-16 print:hidden">
          <RelatedCalculators calculators={relatedCalculators} />
          <RelatedPosts posts={relatedPosts} />
        </div>
      </div>
    </div>
  );
}
