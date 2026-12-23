import type { BlogAuthor } from "../../types/blog";
import { UncleMark } from "../brand/Logo";

export default function AuthorBox({ author }: { author: BlogAuthor }) {
  return (
    <div className="flex max-w-[68ch] items-start gap-4 rounded bg-tint p-5">
      {author.avatar
        ? <img src={author.avatar} alt="" className="size-12 shrink-0 rounded-full object-cover" />
        : <UncleMark className="size-12 shrink-0" />}
      <div>
        <p className="font-bold">{author.name}</p>
        {author.bio && <p className="mt-1 leading-snug text-muted">{author.bio}</p>}
      </div>
    </div>
  );
}
