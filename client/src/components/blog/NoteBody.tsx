import type { Note, NoteBlock, TocItem } from "../../types/blog";

const heading = "scroll-mt-24 text-2xl font-extrabold sm:text-3xl";
const sectionId = (index: number) => "part-" + (index + 1);

export function noteContents(note: Note): TocItem[] {
  return [
    ["analogy", "Think of it like this"],
    ["how-it-works", "How it works"],
    ["types", note.typesTitle ?? "Types"],
    ["example", "Example"],
    ...note.sections.map(({ title }, index) => [sectionId(index), title]),
    ["story", note.story.title],
    ["watch-out", "Watch out for"],
    ["questions", "Common questions"],
  ].map(([id, text]) => ({ id, text, level: 2 }));
}

function Block({ block, label }: { block: NoteBlock; label: string }) {
  if (typeof block === "string") return <p className="mt-4">{block}</p>;
  if ("list" in block) {
    return (
      <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-link">
        {block.list.map(item => <li key={item}>{item}</li>)}
      </ul>
    );
  }
  if ("steps" in block) {
    return (
      <ol className="mt-4 list-decimal space-y-2 pl-7 marker:font-bold marker:text-link">
        {block.steps.map(item => <li key={item}>{item}</li>)}
      </ol>
    );
  }
  const [head, ...rows] = block.table;
  return (
    // Wide tables scroll sideways inside their own box, also with the keyboard.
    <div role="region" aria-label={label + ", table"} tabIndex={0} className="mt-6 overflow-x-auto [overflow-wrap:normal]">
      <table className="w-full text-left text-base leading-snug tabular-nums">
        <thead>
          <tr className="border-b border-ink">
            {head.map((cell, column) => cell
              ? <th key={column} scope="col" className="py-2.5 pr-5 align-bottom font-bold last:pr-0">{cell}</th>
              : <td key={column} />)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index} className="border-b border-rule">
              {row.map((cell, column) => column === 0
                ? <th key={column} scope="row" className="min-w-28 py-3 pr-5 align-top font-semibold">{cell}</th>
                : <td key={column} className="min-w-24 py-3 pr-5 align-top text-muted last:pr-0">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** A guide. The order never changes: what it is, a comparison, how it works, types, numbers, depth, a story, cautions. */
export default function NoteBody({ note }: { note: Note }) {
  return (
    <div className="max-w-3xl space-y-12 text-lg leading-relaxed sm:space-y-16">
      <section>
        <h2 id="definition" className="sr-only">{note.author ? "In short" : "Definition"}</h2>
        <p className="text-2xl font-semibold leading-snug tracking-[-0.015em] sm:text-3xl">{note.definition}</p>
        {note.author && <p className="mt-4 text-muted">Book by {note.author}. This is our own summary, and no replacement for the book.</p>}
      </section>

      <section data-reveal className="rounded bg-cat p-6 text-on-cat sm:p-8">
        <h2 id="analogy" className={heading}>Think of it like this</h2>
        <p className="mt-3 text-xl leading-relaxed">{note.analogy}</p>
      </section>

      <section data-reveal>
        <h2 id="how-it-works" className={heading}>How it works</h2>
        <p className="mt-3">{note.how}</p>
      </section>

      <section>
        <h2 id="types" className={heading} data-reveal>{note.typesTitle ?? "Types"}</h2>
        <dl className="mt-4 border-t border-ink">
          {note.types.map(({ name, text }) => (
            <div key={name} data-reveal className="grid gap-x-8 gap-y-1 border-b border-rule py-4 sm:grid-cols-[13rem_1fr]">
              <dt className="font-bold leading-snug">{name}</dt>
              <dd className="leading-snug text-muted">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section data-reveal className="rounded bg-tint p-6 sm:p-8">
        <h2 id="example" className={heading}>Example</h2>
        <p className="mt-3 tabular-nums">{note.example}</p>
      </section>

      {note.sections.map(({ title, body }, index) => (
        <section key={title} data-reveal>
          <h2 id={sectionId(index)} className={heading}>{title}</h2>
          {body.map((block, at) => <Block key={at} block={block} label={title} />)}
        </section>
      ))}

      <section data-reveal className="border-y-2 border-ink py-8 sm:py-10">
        <h2 id="story" className={heading}>{note.story.title}</h2>
        {note.story.body.map(text => <p key={text} className="mt-4">{text}</p>)}
        {note.story.source && (
          <p className="mt-4 text-base text-muted">
            Source: <a href={note.story.source.url} target="_blank" rel="noopener noreferrer" className="link">{note.story.source.name}</a>
          </p>
        )}
      </section>

      <section data-reveal>
        <h2 id="watch-out" className={heading}>Watch out for</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-link">
          {note.watch.map(item => <li key={item}>{item}</li>)}
        </ul>
      </section>
    </div>
  );
}
