import { Link } from "react-router-dom";
import { TOPICS } from "../../data/blogPosts/topics";
import { guides } from "../../data/blogPosts/samplePosts";
import TopicArt from "../blog/TopicArt";

// Counted from the lists, so the homepage doesn’t have to download the whole blog index.
const COUNT = guides.length + TOPICS.reduce((sum, topic) => sum + topic.notes.length, 0);

/** Every blog topic, each with a drawing that acts out its main idea. */
export default function TopicWall() {
  return (
    <section className="wrap pt-20 sm:pt-28" aria-labelledby="topics-title">
      <h2 id="topics-title" className="max-w-3xl text-3xl font-extrabold sm:text-5xl">From “what is money?” to options and mergers</h2>
      <p className="mt-4 max-w-xl text-lg text-muted">{COUNT} guides in plain words, with comparisons from daily life, and worked numbers in rupees.</p>
      <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
        {TOPICS.map(({ slug, name, blurb, colour }) => (
          <li key={slug} data-cat={colour} data-reveal className="flex">
            <Link to={"/blog/topic/" + slug} className="group flex w-full flex-col justify-between rounded bg-cat p-4 text-on-cat sm:p-6">
              <TopicArt topic={slug} />
              <span className="mt-4 block">
                <span className="block text-lg font-extrabold leading-tight tracking-[-0.02em] decoration-2 underline-offset-4 group-hover:underline sm:text-2xl">{name}</span>
                <span className="mt-1 hidden leading-snug sm:block">{blurb}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
