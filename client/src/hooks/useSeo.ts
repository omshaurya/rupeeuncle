import { createContext, useContext, useEffect } from "react";

export const SITE = "https://www.rupeeuncle.com";

export interface SeoProps {
  title: string;
  description: string;
  canonicalPath?: string;
  noindex?: boolean;
  /** Set on guides: the date they were published. */
  published?: string;
}

export const SeoContext = createContext<((props: SeoProps) => void) | null>(null);

/** Search results cut long descriptions off mid-word, so keep the sentences that fit. */
function fit(text: string, limit = 158) {
  if (text.length <= limit) return text;
  let kept = "";
  for (const sentence of text.split(/(?<=[.?!]) /)) {
    if (kept.length + sentence.length > limit) break;
    kept += (kept && " ") + sentence;
  }
  return kept.length >= 70 ? kept : text.slice(0, text.lastIndexOf(" ", limit - 1)).replace(/[,;:.]$/, "") + "…";
}

/** Every page has its own preview image. scripts/prerender.mjs draws them at build time. */
export const previewPath = (path: string) => path === "/" ? "/social.png" : "/preview" + path + ".png";

export function pageTags({title, description: full, canonicalPath, noindex, published}: SeoProps) {
  const url = canonicalPath && !noindex ? SITE + canonicalPath : "";
  const fullTitle = title.length > 52 ? title : title + " | RupeeUncle";
  const description = fit(full);
  const preview = SITE + previewPath(url ? canonicalPath! : "/");
  const alt = url && canonicalPath !== "/" ? `${title}, on RupeeUncle` : "RupeeUncle, free financial calculators and guides for India";
  return {
    title: fullTitle,
    url,
    meta: {
      description,
      robots: noindex ? "noindex, follow" : "index, follow, max-image-preview:large",
      "og:type": published ? "article" : "website",
      "og:title": fullTitle,
      "og:description": description,
      "og:url": url,
      "og:image": preview,
      "og:image:type": "image/png",
      "og:image:width": "1200",
      "og:image:height": "630",
      "og:image:alt": alt,
      "article:published_time": published ?? "",
      "twitter:title": fullTitle,
      "twitter:description": description,
      "twitter:image": preview,
      "twitter:image:alt": alt,
    },
  };
}

/** Open Graph names go in "property", all others in "name". */
export const isProperty = (name: string) => /^(og|article):/.test(name);

export function useSeo(props: SeoProps) {
  const collect = useContext(SeoContext);
  collect?.(props);
  const {title, description, canonicalPath, noindex, published} = props;
  useEffect(() => {
    const tags = pageTags({title, description, canonicalPath, noindex, published});
    document.title = tags.title;
    for (const [name, value] of Object.entries(tags.meta)) {
      const attr = isProperty(name) ? "property" : "name";
      const tag = document.head.querySelector(`meta[${attr}="${name}"]`) ?? document.createElement("meta");
      if (!value) {
        tag.remove();
        continue;
      }
      tag.setAttribute(attr, name);
      tag.setAttribute("content", value);
      if (!tag.isConnected) document.head.appendChild(tag);
    }
    const link = document.head.querySelector('link[rel="canonical"]') ?? document.createElement("link");
    if (!tags.url) link.remove();
    else {
      link.setAttribute("rel", "canonical");
      link.setAttribute("href", tags.url);
      if (!link.isConnected) document.head.appendChild(link);
    }
  }, [title, description, canonicalPath, noindex, published]);
}
