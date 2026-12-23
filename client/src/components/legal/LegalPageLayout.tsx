import { ReactNode } from "react";
import PageBand from "../ui/PageBand";
import { useSeo } from "../../hooks/useSeo";

interface Props {
  title: string;
  description: string;
  canonicalPath: string;
  lastUpdated: string;
  children: ReactNode;
}

/**
 * Shared layout for legal/policy pages (Privacy, Terms, Disclaimer, Cookie Policy,
 * Affiliate Disclosure, DMCA). These pages share identical structure — title, last-
 * updated date, prose content — so this is the one place that defines it, rather than
 * duplicating the same header/SEO/typography wiring six times.
 */
export default function LegalPageLayout({ title, description, canonicalPath, lastUpdated, children }: Props) {
  useSeo({ title, description, canonicalPath });

  return (
    <>
      <PageBand title={title} category="insurance" intro={"Last updated: " + lastUpdated} />
      <div className="wrap">
        <div className="prose-article pt-6">{children}</div>
      </div>
    </>
  );
}
