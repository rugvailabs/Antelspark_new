export type Solution = {
  num: string;
  slug: string;
  tag: string;
  title: string;
  desc: string;
};

export const SOLUTIONS: Solution[] = [
  {
    num: "01",
    slug: "agentic-ai",
    tag: "Conversational & Agentic AI",
    title: "Agents that finish the task, not just answer the question.",
    desc: "Assistants and autonomous agents that handle real multi-step work inside your systems — not a chatbot bolted onto a FAQ page.",
  },
  {
    num: "02",
    slug: "retrieval-knowledge",
    tag: "Retrieval & Knowledge",
    title: "Grounded in your business, not the open internet.",
    desc: "Every answer traced back to your documents, codebase, or product data — with citations your team can verify.",
  },
  {
    num: "03",
    slug: "predictive-forecasting",
    tag: "Predictive & Forecasting",
    title: "Models that plug into decisions your team already makes.",
    desc: "Demand, churn, and risk forecasts delivered where the decision happens — not in a dashboard nobody opens.",
  },
  {
    num: "04",
    slug: "document-vision",
    tag: "Document & Vision",
    title: "Extraction and verification at operations speed.",
    desc: "Invoices, claims, contracts, and inspection images — classified and checked at the volume your operations actually run.",
  },
];

/* --- minimal engineering-drawing schematics, graphite on stone --- */

const GRAPHITE = "#3a362f";
const ORANGE = "#b9502b";

export function AgenticDiagram() {
  return (
    <svg viewBox="0 0 220 150" className="h-full w-full">
      <line className="sol-draw" x1="38" y1="26" x2="38" y2="124" stroke={GRAPHITE} strokeOpacity={0.4} strokeWidth={1.5} strokeDasharray={98} />
      {[26, 72, 118].map((y, i) => (
        <g key={y} className="sol-pop">
          <circle cx="38" cy={y} r="4.5" fill={i === 2 ? ORANGE : "none"} stroke={i === 2 ? ORANGE : GRAPHITE} strokeWidth={1.5} />
          <rect x="54" y={y - 11} width={[112, 140, 86][i]} height="22" rx="3" fill={i === 2 ? ORANGE : "none"} fillOpacity={i === 2 ? 0.15 : 1} stroke={i === 2 ? ORANGE : GRAPHITE} strokeOpacity={i === 2 ? 0.7 : 0.35} strokeWidth={1.25} />
        </g>
      ))}
    </svg>
  );
}

export function RetrievalDiagram() {
  const docs = [22, 60, 98];
  return (
    <svg viewBox="0 0 220 150" className="h-full w-full">
      {docs.map((y) => (
        <rect key={y} className="sol-pop" x="20" y={y} width="42" height="30" rx="3" fill="none" stroke={GRAPHITE} strokeOpacity={0.4} strokeWidth={1.25} />
      ))}
      {docs.map((y) => (
        <line key={y} className="sol-draw" x1="62" y1={y + 15} x2="148" y2="75" stroke={ORANGE} strokeWidth={1.25} strokeDasharray={110} strokeOpacity={0.6} />
      ))}
      <circle className="sol-pop" cx="166" cy="75" r="20" fill="none" stroke={GRAPHITE} strokeWidth={1.5} />
      <circle className="sol-pop" cx="166" cy="75" r="4" fill={ORANGE} />
    </svg>
  );
}

export function ForecastDiagram() {
  return (
    <svg viewBox="0 0 220 150" className="h-full w-full">
      <polyline className="sol-draw" points="18,116 54,90 90,100 126,58 158,64" fill="none" stroke={GRAPHITE} strokeWidth={1.75} strokeDasharray={220} />
      <polyline points="158,64 202,34" fill="none" stroke={ORANGE} strokeOpacity={0.7} strokeDasharray="4 5" strokeWidth={1.5} />
      {[[18, 116], [54, 90], [90, 100], [126, 58], [158, 64]].map(([cx, cy]) => (
        <circle key={`${cx}`} className="sol-pop" cx={cx} cy={cy} r="3.5" fill={GRAPHITE} />
      ))}
      <circle className="sol-pop" cx="202" cy="34" r="4.5" fill={ORANGE} />
    </svg>
  );
}

export function VisionDiagram() {
  return (
    <svg viewBox="0 0 220 150" className="h-full w-full">
      <rect x="38" y="16" width="144" height="118" rx="5" fill="none" stroke={GRAPHITE} strokeOpacity={0.3} strokeWidth={1.25} />
      {[
        [52, 30, 58, 10],
        [52, 50, 100, 8],
        [52, 74, 50, 32],
        [114, 74, 42, 32],
        [52, 114, 66, 8],
      ].map(([x, y, w, h], i) => (
        <rect key={i} className="sol-pop" x={x} y={y} width={w} height={h} rx="2" fill="none" stroke={i === 2 ? ORANGE : GRAPHITE} strokeOpacity={i === 2 ? 0.9 : 0.5} strokeWidth={1.4} />
      ))}
    </svg>
  );
}

export const DIAGRAMS = [AgenticDiagram, RetrievalDiagram, ForecastDiagram, VisionDiagram];
