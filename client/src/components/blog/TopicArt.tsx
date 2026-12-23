import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

const at = (ms: number, extra?: CSSProperties) => ({ animationDelay: ms + "ms", ...extra });
const Coin = ({ x, y, r = 13, sign = "₹", className, style }: { x: number; y: number; r?: number; sign?: string; className?: string; style?: CSSProperties }) => (
  <g className={className} style={style}>
    <circle cx={x} cy={y} r={r} fill="var(--art-b)" stroke="var(--art-a)" strokeWidth="3" />
    <text x={x} y={y + r * 0.42} textAnchor="middle" fontSize={r * 1.2} fontWeight="800" fill="var(--art-ink)">{sign}</text>
  </g>
);

/** Slice number i of six, drawn as part of a circle around (100, 72). */
function slice(i: number) {
  const point = (n: number) => {
    const a = (n / 6) * Math.PI * 2 - Math.PI / 2;
    return `${(100 + 52 * Math.cos(a)).toFixed(1)} ${(72 + 52 * Math.sin(a)).toFixed(1)}`;
  };
  return `M100 72L${point(i)}A52 52 0 0 1 ${point(i + 1)}Z`;
}

// Each drawing acts out the topic's main idea once: a slice of ownership, a loan stepping down, and so on.
export const DRAWINGS: Record<string, ReactNode> = {
  "money-basics": <>
    <Coin x={100} y={112} r={18} className="art-pop" />
    <path d="M100 94C100 74 98 60 100 34" pathLength={1} className="art-draw" style={at(250)} />
    <path d="M100 70C78 70 66 58 64 42C86 42 98 52 100 70Z" fill="var(--art-c)" className="art-pop" style={at(800, { transformOrigin: "100px 70px" })} />
    <path d="M100 52C120 52 134 40 136 22C114 22 102 34 100 52Z" fill="var(--art-b)" className="art-pop" style={at(1050, { transformOrigin: "100px 52px" })} />
  </>,
  banking: <>
    <path d="M46 56L100 26L154 56Z" fill="var(--art-c)" stroke="var(--art-a)" strokeWidth="3" strokeLinejoin="round" />
    {[60, 92, 124].map((x, i) => <rect key={x} x={x} y="62" width="16" height="44" fill="var(--art-b)" stroke="var(--art-a)" strokeWidth="3" className="art-grow" style={at(i * 140, { transformOrigin: "0 106px" })} />)}
    <path d="M46 114H154" className="art-line" />
    <g className="art-drop" style={at(600)}><Coin x={26} y={104} r={12} /></g>
    <g className="art-drop" style={at(850)}><Coin x={174} y={104} r={12} /></g>
  </>,
  economy: <>
    {[[36, 24], [66, 38], [96, 30], [126, 54], [156, 72]].map(([x, h], i) => <rect key={x} x={x - 11} y={124 - h} width="22" height={h} fill="var(--art-b)" stroke="var(--art-a)" strokeWidth="3" className="art-grow" style={at(i * 110, { transformOrigin: "0 124px" })} />)}
    <path d="M30 82L64 62L96 72L128 44L164 24" pathLength={1} className="art-draw" style={at(600)} />
    <circle cx="164" cy="24" r="9" fill="var(--art-c)" stroke="var(--art-a)" strokeWidth="3" className="art-pop" style={at(1300, { transformOrigin: "164px 24px" })} />
  </>,
  tips: <>
    <rect x="54" y="18" width="92" height="108" rx="3" fill="var(--art-b)" stroke="var(--art-a)" strokeWidth="3" />
    {[42, 72, 102].map((y, i) => <g key={y}>
      <path d={`M68 ${y}L75 ${y + 7}L88 ${y - 9}`} pathLength={1} className="art-draw" style={at(i * 380, { stroke: "var(--art-c)" })} />
      <path d={`M100 ${y}H${132 - i * 6}`} pathLength={1} className="art-draw art-ink" style={at(i * 380 + 150)} />
    </g>)}
  </>,
  books: <>
    {[[44, 100, 112, "var(--art-b)"], [56, 76, 96, "var(--art-c)"], [48, 52, 100, "var(--art-b)"]].map(([x, y, w, fill], i) => <g key={y} className="art-drop" style={at(i * 220)}>
      <rect x={x} y={y} width={w} height="24" rx="2" fill={fill as string} stroke="var(--art-a)" strokeWidth="3" />
      <path d={`M${Number(x) + 14} ${y}v24`} className="art-line" strokeWidth="3" />
    </g>)}
    <path d="M100 48C88 36 72 34 58 38V14C72 10 88 12 100 24C112 12 128 10 142 14V38C128 34 112 36 100 48Z" fill="var(--art-b)" stroke="var(--art-a)" strokeWidth="3" strokeLinejoin="round" className="art-pop" style={at(800, { transformOrigin: "100px 48px" })} />
    <path d="M100 24V48" className="art-line" />
  </>,
  stocks: <>
    {[1, 2, 3, 4, 5].map(i => <path key={i} d={slice(i)} fill="var(--art-b)" stroke="var(--art-a)" strokeWidth="3" strokeLinejoin="round" className="art-pop" style={at(i * 80, { transformOrigin: "100px 72px" })} />)}
    <g className="art-slice" style={at(700)}><path d={slice(0)} fill="var(--art-c)" stroke="var(--art-a)" strokeWidth="3" strokeLinejoin="round" /></g>
  </>,
  funds: <>
    {[[72, 0], [100, 220], [128, 440]].map(([x, delay], i) => <Coin key={x} x={x} y={i === 1 ? 62 : 70} className="art-drop" style={at(delay)} />)}
    <path d="M48 76H152L140 124H60Z" fill="var(--art-c)" stroke="var(--art-a)" strokeWidth="3" strokeLinejoin="round" />
    <path d="M56 92H144M60 108H140M80 78L84 122M120 78L116 122" stroke="var(--art-a)" strokeWidth="2" opacity="0.5" />
  </>,
  bonds: <>
    <rect x="46" y="22" width="108" height="96" rx="3" fill="var(--art-b)" stroke="var(--art-a)" strokeWidth="3" />
    {[44, 58, 72].map((y, i) => <path key={y} d={`M62 ${y}H${i === 2 ? 108 : 138}`} pathLength={1} className="art-draw art-ink" style={at(i * 220)} />)}
    <circle cx="126" cy="96" r="14" fill="var(--art-c)" className="art-stamp" style={at(800, { transformOrigin: "126px 96px" })} />
    <path d="M62 100Q72 88 80 100T98 98" pathLength={1} className="art-draw art-ink" style={at(600)} />
  </>,
  loans: <>
    {[88, 70, 52, 34, 16].map((h, i) => <rect key={h} x={32 + i * 28} y={122 - h} width="24" height={h} fill={i === 4 ? "var(--art-c)" : "var(--art-b)"} stroke="var(--art-a)" strokeWidth="3" className="art-grow" style={at(i * 110, { transformOrigin: `0 122px` })} />)}
    <g className="art-steps" style={at(700)}><Coin x={156} y={93} r={11} /></g>
  </>,
  insurance: <>
    {[34, 62, 90, 118, 146, 170].map((x, i) => <path key={x} d={`M${x} ${14 + (i % 3) * 7}v11`} className="art-rain art-line" style={at(300 + (i % 4) * 160)} />)}
    <g className="art-open" style={{ transformOrigin: "100px 78px" }}>
      <path d="M40 78A60 44 0 0 1 160 78Q150 68 140 78Q130 68 120 78Q110 68 100 78Q90 68 80 78Q70 68 60 78Q50 68 40 78Z" fill="var(--art-b)" stroke="var(--art-a)" strokeWidth="3" strokeLinejoin="round" />
      <path d="M80 78C82 52 90 40 100 34C110 40 118 52 120 78Q110 68 100 78Q90 68 80 78Z" fill="var(--art-c)" stroke="var(--art-a)" strokeWidth="3" strokeLinejoin="round" />
    </g>
    <path d="M100 74V114Q100 124 91 124T82 115" className="art-line" />
  </>,
  "real-estate": <>
    {[0, 1, 2, 3].map(i => <g key={i} className="art-floor" style={at(i * 200)}>
      <rect x="62" y={98 - i * 25} width="76" height="25" fill="var(--art-b)" stroke="var(--art-a)" strokeWidth="3" />
      {[74, 95, 116].map((x, k) => <rect key={x} x={x} y={105 - i * 25} width="11" height="11" fill={(i + k) % 3 ? "var(--art-ink)" : "var(--art-c)"} />)}
    </g>)}
    <path d="M34 124H166" className="art-line" />
  </>,
  commodities: <>
    {[[42, 92, 0], [82, 92, 120], [122, 92, 240], [62, 62, 420], [102, 62, 540], [82, 32, 760]].map(([x, y, delay], i) => <path key={i} d={`M${x + 7} ${y}h22l8 28h-38z`} fill={i === 5 ? "var(--art-c)" : "var(--art-b)"} stroke="var(--art-a)" strokeWidth="3" strokeLinejoin="round" className="art-drop" style={at(delay)} />)}
  </>,
  forex: <>
    <path d="M62 38Q100 10 138 38M138 104Q100 132 62 104" pathLength={1} className="art-draw" />
    <g className="art-swap-a"><Coin x={62} y={71} r={24} /></g>
    <g className="art-swap-b"><Coin x={138} y={71} r={24} sign="$" /></g>
  </>,
  trading: <>
    {[[40, 78, 30, 1], [64, 62, 34, 1], [88, 70, 26, 0], [112, 46, 36, 1], [136, 56, 24, 0], [160, 28, 40, 1]].map(([x, y, h, up], i) => <g key={x} className="art-grow" style={at(i * 130, { transformOrigin: `${x}px ${y + h}px` })}>
      <path d={`M${x} ${y - 10}V${y + h + 10}`} className="art-line" />
      <rect x={x - 8} y={y} width="16" height={h} fill={up ? "var(--art-b)" : "var(--art-c)"} stroke="var(--art-a)" strokeWidth="3" />
    </g>)}
  </>,
  "investment-banking": <>
    <g className="art-join-a"><path d="M40 40H92V60A11 11 0 0 1 92 82V102H40Z" fill="var(--art-b)" stroke="var(--art-a)" strokeWidth="3" strokeLinejoin="round" /></g>
    <g className="art-join-b"><path d="M160 40H92V60A11 11 0 0 1 92 82V102H160Z" fill="var(--art-c)" stroke="var(--art-a)" strokeWidth="3" strokeLinejoin="round" /></g>
  </>,
  tax: <>
    {[[36, 92, 12], [80, 68, 20], [124, 44, 26]].map(([x, y, fill], i) => <g key={x}>
      <path d={`M${x - 4} ${y + 34}h48V126h-48z`} fill="var(--art-a)" opacity="0.22" />
      <path d={`M${x + 3} ${y + 32}l-${(fill / 10).toFixed(1)} -${fill}h${(34 + fill / 5).toFixed(1)}l-${(fill / 10).toFixed(1)} ${fill}z`} fill="var(--art-c)" className="art-grow" style={at(i * 420, { transformOrigin: `0 ${y + 32}px` })} />
      <path d={`M${x} ${y}h40l-4 32h-32z`} className="art-line" />
    </g>)}
  </>,
};

/** The topic's drawing. It plays once when it comes into view, and again when pointed at. */
export default function TopicArt({ topic, className = "" }: { topic: string; className?: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const [run, setRun] = useState(0);
  useEffect(() => {
    const element = svg.current!;
    const play = () => setRun(n => n + 1);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      play();
    }, { threshold: 0.5 });
    observer.observe(element);
    const host = element.closest("a") ?? element;
    host.addEventListener("pointerenter", play);
    return () => {
      observer.disconnect();
      host.removeEventListener("pointerenter", play);
    };
  }, [topic]);
  return (
    <svg ref={svg} viewBox="0 0 200 140" aria-hidden="true" className={"topic-art " + className}>
      <g key={run} className={run ? "art-run" : undefined}>{DRAWINGS[topic]}</g>
    </svg>
  );
}
