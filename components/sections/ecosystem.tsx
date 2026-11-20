type Row = {
  label: string;
  items: string[];
  duration: string;
  direction: "left" | "right";
};

const ROWS: Row[] = [
  {
    label: "Models & AI",
    items: ["OpenAI", "Anthropic", "Google Gemini", "Meta Llama", "Mistral", "Cohere"],
    duration: "36s",
    direction: "left",
  },
  {
    label: "Cloud & Infra",
    items: ["AWS", "Azure", "Google Cloud", "Kubernetes", "Docker", "Terraform"],
    duration: "42s",
    direction: "right",
  },
  {
    label: "Data & Frameworks",
    items: ["PostgreSQL", "Snowflake", "LangChain", "PyTorch", "Next.js", "Python"],
    duration: "38s",
    direction: "left",
  },
];

function MarqueeRow({ row }: { row: Row }) {
  const animationClass =
    row.direction === "left"
      ? "animate-[marquee-left_var(--d)_linear_infinite]"
      : "animate-[marquee-right_var(--d)_linear_infinite]";
  const list = [...row.items, ...row.items];

  return (
    <div className="flex items-center gap-6 border-t border-wi-steel/30 py-6 sm:gap-10 sm:py-7">
      <span className="w-[8rem] shrink-0 font-wi-mono text-[10px] uppercase tracking-[0.16em] text-wi-steel-line/70 sm:w-[10rem]">
        {row.label}
      </span>
      <div className="group relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div
          className={`flex w-max shrink-0 items-center gap-8 whitespace-nowrap ${animationClass} group-hover:[animation-play-state:paused]`}
          style={{ "--d": row.duration } as React.CSSProperties}
        >
          {list.map((item, i) => (
            <span key={`${item}-${i}`} className="flex items-center gap-8">
              <span className="font-wi-display text-xl font-bold uppercase text-wi-stone/70 sm:text-2xl">
                {item}
              </span>
              <span className="inline-block h-1.5 w-1.5 rotate-45 bg-wi-orange/70" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Ecosystem() {
  return (
    <section
      id="ecosystem"
      className="wi-noise relative overflow-hidden bg-wi-graphite py-28 text-wi-stone-paper sm:py-36"
    >

      <div className="relative mx-auto max-w-[1320px] px-6 sm:px-10">
        <p className="mb-5 flex items-center gap-2.5 font-wi-mono text-[11px] uppercase tracking-[0.2em] text-wi-sand">
          <span className="inline-block h-1.5 w-1.5 bg-wi-orange" />
          Technology Ecosystem
        </p>
        <h2 className="max-w-[18ch] font-wi-display text-[clamp(2.2rem,4.6vw,4rem)] font-extrabold uppercase leading-[0.92]">
          Built with what's actually production-ready.
        </h2>
        <p className="mt-5 max-w-[52ch] font-wi-body text-[15px] leading-relaxed text-wi-stone-paper/65">
          No single-vendor lock-in — the model, cloud, and data stack is chosen
          for the problem, not the other way around.
        </p>
      </div>

      {/* tilted band — full-bleed, breaks the horizontal rhythm */}
      <div className="relative mt-16 rotate-[-1.5deg] scale-[1.03] sm:mt-20">
        <div className="px-6 sm:px-10">
          {ROWS.map((row) => (
            <MarqueeRow key={row.label} row={row} />
          ))}
          <div className="border-t border-wi-steel/30" />
        </div>
      </div>
    </section>
  );
}
