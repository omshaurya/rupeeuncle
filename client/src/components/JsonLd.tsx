import { SITE } from "../hooks/useSeo";

export default function JsonLd({ data }: { data: object }) {
  const html = JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: html }} />;
}

export function BreadcrumbData({ items }: { items: [string, string][] }) {
  return <JsonLd data={{
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"], ...items].map(([name, path], index) => ({
      "@type": "ListItem", position: index + 1, name, item: SITE + path,
    })),
  }} />;
}
