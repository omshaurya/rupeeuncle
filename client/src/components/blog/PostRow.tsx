import { Link } from "react-router-dom";
import Photo from "../ui/Photo";
import type { BlogListItem } from "../../types/blog";

/** One post in a list. The photo shows from tablet width up. */
export default function PostRow({ post, heading: Heading = "h3", grouped = false }: { post: BlogListItem; heading?: "h2" | "h3"; /** Already listed under its topic. */ grouped?: boolean }) {
  // The home loan guide uses the social sharing card, which isn't a photo.
  const photo = post.featuredImage?.url !== "/social.png" && post.featuredImage?.url;
  return (
    <li data-reveal className="border-b border-rule">
      <Link to={`/blog/${post.slug}`} className={`group grid gap-x-8 gap-y-2 py-6 ${photo ? "sm:grid-cols-[1fr_12rem]" : ""}`}>
        <span className="block">
          <Heading className="max-w-2xl text-xl font-bold leading-snug decoration-2 underline-offset-4 group-hover:underline sm:text-2xl">{post.title}</Heading>
          <span className="mt-2 block max-w-2xl text-muted">{post.excerpt}</span>
          {!grouped && <span className="mt-3 block text-sm text-muted">{post.category.name}, {post.readingTimeMinutes} min read</span>}
        </span>
        {photo && (
          <Photo
            src={photo}
            alt=""
            loading="lazy"
            width={192}
            height={128}
            className="hidden aspect-[3/2] w-full rounded object-cover sm:block"
          />
        )}
      </Link>
    </li>
  );
}
