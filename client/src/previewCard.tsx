import { UncleMark } from "./components/brand/Logo";
import { engraving } from "./components/brand/Engraving";
import { DRAWINGS } from "./components/blog/TopicArt";
import { sampleCalculatorConfigs } from "./data/calculatorConfigs/sampleConfigs";
import { findPost } from "./data/blogPosts/posts";
import { topicOf } from "./data/blogPosts/topics";
import { getFormula } from "./engine/formulaRegistry";
import { formatResult } from "./utils/formatters";

// The same colours as [data-cat] and .topic-art in globals.css. The image renderer can't read CSS variables.
const DARK = "#261310";
const GROUND: Record<string, string> = {
  investment: "#f9b417", loans: "#3db4d2", banking: "#b9ca35", tax: "#ee76ab",
  "personal-finance": "#aea3e6", insurance: "#b3b5aa", business: "#7a4632",
};
const STYLE = `
  .art-line, .art-draw { fill: none; stroke: var(--art-a); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
  .art-ink { stroke: var(--art-ink); }
  .art-slice { transform: translate(10px, -14px); }
`;

/** Breaks a title into lines, smaller if needed, using the renderer's own measurements. */
function setTitle(title: string, width: number, measure: (text: string, size: number) => number) {
  for (let size = 84; ; size -= 6) {
    const lines = [""];
    for (const word of title.split(" ")) {
      const longer = (lines.at(-1) + " " + word).trim();
      if (lines.at(-1) && measure(longer, size) > width) lines.push(word);
      else lines[lines.length - 1] = longer;
    }
    if (size <= 48 || (lines.length * size <= 340 && lines.every(line => measure(line, size) <= width))) return { size, lines };
  }
}

/** What each page's 1200 × 630 preview shows: a topic drawing, or a calculator's answer to its starting example. */
function subject(path: string) {
  const [, section, name, sub] = path.split("/");
  if (section === "blog" && name) {
    const topic = topicOf(name === "topic" ? sub : findPost(name)!.category.slug)!;
    return { colour: topic.colour, label: name === "topic" ? "Guides" : topic.name, topic: topic.slug };
  }
  if (section === "blog") return { colour: "personal-finance", label: "Guides", topic: "books" };
  const config = section === "calculators" ? sampleCalculatorConfigs[name] : undefined;
  if (config) {
    const output = config.outputs.find(item => item.highlight) ?? config.outputs[0];
    const { outputs } = getFormula(config.formulaKey)(Object.fromEntries(config.inputs.map(input => [input.key, input.defaultValue])));
    return {
      colour: config.category!.slug, label: config.category!.name,
      result: { label: output.label, value: formatResult(output.key, outputs[output.key], output.unit) },
    };
  }
  return { colour: section === "calculators" && sub ? sub : "investment", label: section === "calculators" ? "Free calculators" : "Free financial calculators for India" };
}

export function previewCard({ path, title, measure }: { path: string; title: string; measure: (text: string, size: number) => number }) {
  const { colour, label, topic, result } = subject(path);
  const ground = GROUND[colour];
  const ink = colour === "business" ? "#ffffff" : DARK;
  const art = {
    a: ink,
    b: colour === "business" ? "#fef0cc" : "#ffffff",
    c: colour === "business" ? "#f9b417" : colour === "tax" ? "#7a4632" : "#d81b66",
    ink: DARK,
  };
  const { size, lines } = setTitle(title, topic ? 610 : 520, measure);
  const top = 325 - ((lines.length - 1) * size * 1.06) / 2 + size * 0.34;
  const resultSize = result ? Math.min(76, 330 / measure(result.value, 1)) : 0;
  const labelSize = result ? Math.min(27, 330 / measure(result.label, 1)) : 0;

  return {
    variables: { "--art-a": art.a, "--art-b": art.b, "--art-c": art.c, "--art-ink": art.ink } as Record<string, string>,
    svg: (
      <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" fontFamily="Figtree">
        <style>{STYLE}</style>
        <rect width="1200" height="630" fill={ground} />
        {!topic && (
          <g transform="translate(560 -165) scale(2.4)" fill="none" stroke={ink} strokeWidth="0.8" opacity="0.4">
            {engraving(colour).map(d => <path key={d.slice(0, 40)} d={d} />)}
          </g>
        )}
        <svg x="64" y="52" width="64" height="64" viewBox="0 0 64 64">
          <circle cx="32" cy="32" r="32" fill={ink === DARK ? "#ffffff" : "#f9b417"} />
          <UncleMark />
        </svg>
        <text x="146" y="97" fontSize="36" fontWeight="700" fill={ink}>RupeeUncle</text>
        {lines.map((line, i) => <text key={line} x="64" y={top + i * size * 1.06} fontSize={size} fontWeight="700" letterSpacing={-size * 0.02} fill={ink}>{line}</text>)}
        <text x="64" y="570" fontSize="30" fill={ink}>{label}</text>
        {topic && <svg x="690" y="150" width="470" height="329" viewBox="0 0 200 140" overflow="visible">{DRAWINGS[topic]}</svg>}
        {result && <>
          <rect x="716" y="196" width="420" height="238" rx="8" fill="#ffffff" />
          <text x="760" y="256" fontSize={labelSize} fill={DARK}>{result.label}</text>
          <text x="760" y="344" fontSize={resultSize} fontWeight="700" letterSpacing={-resultSize * 0.02} fill="#b01256">{result.value}</text>
          <text x="760" y="396" fontSize="24" fill="#6b5a57">With our example amounts</text>
        </>}
      </svg>
    ),
  };
}
