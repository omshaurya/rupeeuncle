import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useRecentCalculations } from "../hooks/useRecentCalculations";
import { inputHash } from "../utils/calculatorLinks";
import { guides } from "../data/blogPosts/samplePosts";
import SipHero from "../components/home/SipHero";
import Directory from "../components/home/Directory";
import GrowthStory from "../components/home/GrowthStory";
import TopicWall from "../components/home/TopicWall";
import PostRow from "../components/blog/PostRow";
import JsonLd from "../components/JsonLd";
import { SITE, useSeo } from "../hooks/useSeo";

export default function HomePage() {
  useSeo({
    title: "Free Financial Calculators and Guides for India",
    description:
      "Work out SIP returns, loan EMIs, FD maturity and income tax with 70 free calculators, and read plain guides on money. Made for India, with no sign-up.",
    canonicalPath: "/",
  });

  const { recent, clearRecent } = useRecentCalculations();

  return (
    <>
      <JsonLd data={{ "@type": "WebSite", name: "RupeeUncle", url: SITE + "/", inLanguage: "en-IN" }} />
      <JsonLd data={{ "@type": "Organization", name: "RupeeUncle", url: SITE + "/", logo: SITE + "/icon-512.png" }} />
      <SipHero />

      {recent.length > 0 && (
        <section className="border-b border-rule bg-tint" aria-labelledby="recent-title">
          <div className="wrap flex flex-wrap items-center gap-x-6 gap-y-1 py-4">
            <h2 id="recent-title" className="font-bold tracking-normal">Pick up where you left off</h2>
            {recent.slice(0, 4).map(item => (
              <Link key={item.calculatorSlug} to={"/calculators/" + item.calculatorSlug + inputHash(item.inputs)} className="link py-2">
                {item.calculatorName}
              </Link>
            ))}
            <button onClick={clearRecent} className="py-2 text-muted underline underline-offset-4 md:ml-auto">Clear history</button>
          </div>
        </section>
      )}

      <Directory />
      <GrowthStory />
      <TopicWall />

      <section className="wrap pt-20 sm:pt-28" aria-labelledby="guides-title">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <h2 id="guides-title" className="text-3xl font-extrabold sm:text-5xl">Worked examples, in rupees</h2>
          <Link to="/blog" className="link flex items-center gap-1.5 py-2">All posts <ArrowRight size={17} /></Link>
        </div>
        <ul className="border-t border-ink">
          {guides.slice(0, 3).map(post => <PostRow key={post.slug} post={post} />)}
        </ul>
      </section>
    </>
  );
}
