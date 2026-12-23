export interface CategoryMeta {
  slug: string;
  icon: string;
  blurb: string;
}

/**
 * Single source of truth for calculator category display metadata (icon + blurb +
 * order). Used by both the homepage category grid and CalculatorsListPage — previously
 * this lived duplicated inside CalculatorsListPage.tsx only, which meant the homepage
 * had no way to show the same icons/blurbs without copy-pasting and risking drift.
 *
 * Category NAMES and calculator COUNTS are deliberately not stored here — those are
 * derived live from sampleConfigs.ts by whichever page needs them, so this file can
 * never silently go out of sync with the actual calculator data.
 */
export const CATEGORY_META: CategoryMeta[] = [
  { slug: "investment", icon: "trending-up", blurb: "SIPs, lumpsum investing, goals, withdrawals and returns." },
  { slug: "loans", icon: "home", blurb: "EMIs, eligibility and prepayment for each type of loan." },
  { slug: "banking", icon: "piggy-bank", blurb: "Deposits, PPF, EPF, NPS and other savings schemes." },
  { slug: "tax", icon: "receipt", blurb: "Income tax in both regimes, HRA, TDS, GST and capital gains." },
  { slug: "personal-finance", icon: "target", blurb: "Budgets, emergency funds, net worth and clearing debt." },
  { slug: "insurance", icon: "shield-check", blurb: "How much life and health cover to buy, and how to compare premiums." },
  { slug: "business", icon: "briefcase", blurb: "Break-even point, ROI, profit margins and what a business is worth." },
];
