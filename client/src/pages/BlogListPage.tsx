import { Link, useParams, useSearchParams } from "react-router-dom";
import PostRow from "../components/blog/PostRow";
import TopicArt from "../components/blog/TopicArt";
import PageBand from "../components/ui/PageBand";
import { posts } from "../data/blogPosts/posts";
import { TOPICS } from "../data/blogPosts/topics";
import { BreadcrumbData, ListData } from "../components/JsonLd";
import { useSeo } from "../hooks/useSeo";

// Search titles for topics where "… Explained" reads badly.
const SEARCH_TITLES: Record<string, string> = {
  economy: "The Indian Economy Explained", tips: "Money Tips and Checklists", books: "Finance Book Summaries",
};
// Addresses used by the earlier version of the blog.
const OLD_NAMES: Record<string, string> = { "mutual-funds": "funds", taxation: "tax", "personal-finance": "money-basics" };

export default function BlogListPage() {
  const { topic } = useParams();
  const [params] = useSearchParams();
  const old = params.get("category");
  const active = topic ?? (old && (OLD_NAMES[old] ?? old));
  const current = TOPICS.find(item => item.slug === active);

  const title = current ? current.name : "Money, explained in depth";
  const intro = current
    ? `${current.blurb} In-depth, with worked numbers in rupees and a story in each one.`
    : `${posts.length} guides, from how a bank works to shares, insurance and tax. Each has a comparison from daily life and worked numbers. Book summaries too.`;
  useSeo({
    title: current ? SEARCH_TITLES[current.slug] ?? `${current.name} Explained` : "Finance Explained: Guides, Tips and Book Summaries",
    description: current ? `${current.blurb} ${posts.filter(post => post.category.slug === current.slug).length} in-depth guides for India, with worked numbers in rupees.` : intro,
    canonicalPath: current ? "/blog/topic/" + current.slug : "/blog",
    noindex: !!active && !current,
  });

  const tab = "flex min-h-11 items-center whitespace-nowrap rounded px-4 font-semibold transition-colors";
  const on = "bg-ink text-paper";

  const path = current ? "/blog/topic/" + current.slug : "/blog";
  return (
    <>
      {(current || !active) && <>
        <ListData name={title} path={path} items={posts.filter(post => !current || post.category.slug === current.slug).map(post => [post.title, "/blog/" + post.slug])} />
        <BreadcrumbData items={[["Blog", "/blog"], ...(current ? [[current.name, path] as [string, string]] : [])]} />
      </>}
      <PageBand
        title={title}
        intro={intro}
        category={current?.colour ?? "personal-finance"}
        trail={[{ label: "Home", to: "/" }, ...(current ? [{ label: "Blog", to: "/blog" }] : [])]}
        art={current && <TopicArt topic={current.slug} />}
      />
      <div className="wrap">
        <nav aria-label="Topics" className="-mx-5 flex gap-1 overflow-x-auto px-5 py-4 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
          <Link to="/blog" aria-current={!active ? "page" : undefined} className={`${tab} ${!active ? on : "hover:bg-tint"}`}>All</Link>
          {TOPICS.map(({ slug, name }) => (
            <Link key={slug} to={"/blog/topic/" + slug} aria-current={current?.slug === slug ? "page" : undefined} className={`${tab} ${current?.slug === slug ? on : "hover:bg-tint"}`}>{name}</Link>
          ))}
        </nav>

        {active && !current && <p className="py-16 text-lg">There’s no topic called “{active}”. <Link to="/blog" className="link">See all topics</Link></p>}

        {(active ? TOPICS.filter(item => item === current) : TOPICS).map(({ slug, name, blurb, colour }) => (
          <section key={slug} className={current ? "" : "grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-4 pt-14 lg:grid-cols-[17rem_minmax(0,1fr)]"}>
            {!current && (
              <div data-cat={colour} data-reveal className="flex items-center justify-between gap-4 self-start rounded bg-cat p-5 text-on-cat lg:sticky lg:top-20 lg:block">
                <div className="min-w-0">
                  <h2 className="text-2xl font-extrabold">{name}</h2>
                  <p className="mt-1 leading-snug">{blurb}</p>
                </div>
                <TopicArt topic={slug} className="w-24 shrink-0 sm:w-36 lg:mt-4 lg:w-full" />
              </div>
            )}
            <ul className="border-t border-ink">
              {posts.filter(post => post.category.slug === slug).map(post => <PostRow key={post.slug} post={post} grouped heading={current ? "h2" : "h3"} />)}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
