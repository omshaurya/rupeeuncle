interface Props {
  html: string;
}

/** Renders a guide. Its HTML is written in this repository, never by visitors. */
export default function ArticleBody({ html }: Props) {
  return (
    <div
      className="prose-article max-w-none text-ink"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
