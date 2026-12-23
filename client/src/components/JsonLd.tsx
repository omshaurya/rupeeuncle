import { SITE } from "../hooks/useSeo";

export default function JsonLd({ data }: { data: object }) {
  const html = JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Tells search engines that a page is a list, and what is on it. */
export function ListData({ name, path, items }: { name: string; path: string; items: [string, string][] }) {
  return <JsonLd data={{
    "@type": "CollectionPage", name, url: SITE + path, inLanguage: "en-IN",
    mainEntity: {
      "@type": "ItemList", numberOfItems: items.length,
      itemListElement: items.map(([name, path], index) => ({ "@type": "ListItem", position: index + 1, name, url: SITE + path })),
    },
  }} />;
}

export function BreadcrumbData({ items }: { items: [string, string][] }) {
  return <JsonLd data={{
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"], ...items].map(([name, path], index) => ({
      "@type": "ListItem", position: index + 1, name, item: SITE + path,
    })),
  }} />;
}
