import { StaticRouter } from "react-router-dom";
import App from "./App";
import { sampleCalculatorConfigs } from "./data/calculatorConfigs/sampleConfigs";
import { CATEGORY_META } from "./data/categoryMeta";
import { posts } from "./data/blogPosts/posts";
import { TOPICS } from "./data/blogPosts/topics";
import { SeoContext, isProperty, pageTags, type SeoProps } from "./hooks/useSeo";

export { SITE, previewPath } from "./hooks/useSeo";
export { previewCard } from "./previewCard";
export const paths = [
  "/", "/calculators", "/blog", "/about-us", "/contact-us", "/privacy-policy",
  "/terms-and-conditions", "/disclaimer", "/cookie-policy", "/affiliate-disclosure",
  "/dmca-policy",
  ...CATEGORY_META.map(({ slug }) => "/calculators/category/" + slug),
  ...Object.keys(sampleCalculatorConfigs).map(slug => "/calculators/" + slug),
  ...TOPICS.map(({ slug }) => "/blog/topic/" + slug),
  ...posts.map(({ slug }) => "/blog/" + slug),
];

export function page(path: string, collect: (props: SeoProps) => void) {
  return <StaticRouter location={path}><SeoContext.Provider value={collect}><App /></SeoContext.Provider></StaticRouter>;
}

export function head(props: SeoProps) {
  const { title, meta, url } = pageTags(props);
  return <>
    <title>{title}</title>
    {url && <link rel="canonical" href={url} />}
    {Object.entries(meta).map(([name, content]) => content && (
      isProperty(name) ? <meta key={name} property={name} content={content} />
        : <meta key={name} name={name} content={content} />
    ))}
  </>;
}
