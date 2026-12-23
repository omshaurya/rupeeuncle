import { use } from "react";
import { useParams, Link } from "react-router-dom";
import { findPost, loadNote, relatedTo } from "../data/blogPosts/posts";
import { topicOf } from "../data/blogPosts/topics";
import { SITE, previewPath, useSeo } from "../hooks/useSeo";
import JsonLd, { BreadcrumbData } from "../components/JsonLd";
import { Plus } from "lucide-react";
import PageBand from "../components/ui/PageBand";
import Photo from "../components/ui/Photo";
import TableOfContents from "../components/blog/TableOfContents";
import ArticleBody from "../components/blog/ArticleBody";
import NoteBody, { noteContents } from "../components/blog/NoteBody";
import TopicArt from "../components/blog/TopicArt";
import AuthorBox from "../components/blog/AuthorBox";
import FaqAccordion from "../components/calculators/FaqAccordion";
import RelatedCalculators from "../components/blog/RelatedCalculators";
import RelatedPosts from "../components/blog/RelatedPosts";

export default function BlogPostPage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const post = findPost(slug);

  useSeo({
    // People often search for "meaning" and "example" along with the term itself.
    title: !post ? "Article not found" : /^What (is|are) .{1,18}\?$/.test(post.title) ? post.title + " Meaning, types and examples" : post.title,
    description: post?.excerpt ?? "Read in-depth guides on money for India.",
    canonicalPath: "/blog/" + slug,
    noindex: !post,
    published: post?.publishedAt,
  });

  if (!post) {
    return (
      <div className="wrap py-20">
        <h1 className="text-4xl font-extrabold">Article not found</h1>
        <p className="mt-3 text-lg text-muted">There isn’t an article at this address. It may have moved.</p>
        <Link to="/blog" className="btn-primary mt-6">Browse the blog</Link>
      </div>
    );
  }

  // Article schema markup for Google rich results, per spec requirement
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: SITE + previewPath("/blog/" + slug),
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    mainEntityOfPage: SITE + "/blog/" + slug,
    articleSection: post.category.name,
    inLanguage: "en-IN",
    author: { "@type": "Organization", name: post.author.name },
    publisher: { "@type": "Organization", name: "RupeeUncle", url: SITE + "/", logo: { "@type": "ImageObject", url: SITE + "/icon-512.png" } },
  };

  const published = new Date(post.publishedAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });
  const topic = topicOf(post.category.slug)!;
  const note = post.isNote ? use(loadNote(slug)) : null;
  const contents = note ? noteContents(note) : post.tableOfContents;
  const faqs = note ? note.faqs : post.faqs;

  return (
    <div data-cat={topic.colour}>
      <div className="read-progress" aria-hidden="true" />
      <PageBand
        title={post.title}
        intro={`${post.author.name}, ${published}. ${post.readingTimeMinutes ? post.readingTimeMinutes + " min read." : ""}`}
        category={topic.colour}
        art={<TopicArt topic={topic.slug} />}
        trail={[
          { label: "Home", to: "/" },
          { label: "Blog", to: "/blog" },
          { label: post.category.name, to: "/blog/topic/" + topic.slug },
        ]}
      />
      <div className="wrap grid gap-x-16 pt-10 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <article className="min-w-0 [overflow-wrap:anywhere]">
          {post.featuredImage?.url && post.featuredImage.url !== "/social.png" && <Photo
            src={post.featuredImage.url}
            alt={post.featuredImage.alt || post.title}
            className="mb-10 aspect-[16/9] w-full max-w-3xl rounded object-cover"
          />}

          <details className="group mb-10 max-w-3xl border-y border-ink lg:hidden">
            <summary className="flex min-h-12 list-none items-center justify-between gap-4 py-2 text-lg font-bold [&::-webkit-details-marker]:hidden">
              On this page
              <Plus size={20} className="shrink-0 transition-transform duration-200 group-open:rotate-45" />
            </summary>
            <ul className="pb-4">
              {contents.map(({ id, text }) => <li key={id}><a href={"#" + id} className="link block py-2.5 leading-snug">{text}</a></li>)}
            </ul>
          </details>

          {note ? <NoteBody note={note} /> : <ArticleBody html={post.content} />}

          <div className="mt-16 space-y-16">
            {faqs.length > 0 && <div id="questions" className="max-w-3xl scroll-mt-24"><FaqAccordion faqs={faqs} /></div>}
            <RelatedCalculators calculators={post.relatedCalculators} />
            {post.author.bio && <AuthorBox author={post.author} />}
            <RelatedPosts posts={relatedTo(post)} />
          </div>
        </article>

        <aside className="hidden lg:block">
          <TableOfContents items={contents} />
        </aside>
      </div>

      <JsonLd data={articleSchema} />
      <BreadcrumbData items={[["Blog", "/blog"], [topic.name, "/blog/topic/" + topic.slug], [post.title, "/blog/" + slug]]} />
    </div>
  );
}
