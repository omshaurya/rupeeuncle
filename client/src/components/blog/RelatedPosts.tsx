import type { BlogListItem } from "../../types/blog";
import PostRow from "./PostRow";

export default function RelatedPosts({ posts }: { posts: BlogListItem[] }) {
  if (posts.length === 0) return null;
  return (
    <section>
      <h2 className="mb-3 text-2xl font-bold">Read next</h2>
      <ul className="border-t border-ink">{posts.map(post => <PostRow key={post.slug} post={post} />)}</ul>
    </section>
  );
}
