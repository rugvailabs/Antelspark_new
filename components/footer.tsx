import { ArrowUp } from "lucide-react";

const NAV_COLUMNS = [
  {
    heading: "Capabilities",
    links: [
      { label: "Website Development", href: "/services/website-development" },
      { label: "Software & Application Development", href: "/services/custom-software-development" },
      { label: "AI & Intelligent Automation", href: "/solutions" },
      { label: "Technology Consulting", href: "/#capabilities" },
      { label: "Technology & Expertise", href: "/technology" },
      { label: "Forward Deployment Engineering", href: "/services/forward-deployment-engineering" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Selected Work", href: "/work" },
      { label: "Industries", href: "/#industries" },
      { label: "Perspectives", href: "/insights" },
      { label: "Freelance With Us", href: "/freelancers" },
    ],
  },
  {
    heading: "Contact",
    links: [
      { label: "Get in Touch", href: "/contact" },
      { label: "hello@antelspark.com", href: "mailto:hello@antelspark.com" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-wi-steel/40 bg-wi-graphite px-6 pb-8 pt-16 text-wi-stone-paper sm:px-10">
      <div className="relative mx-auto max-w-[1320px]">
        <div className="flex flex-col gap-14 sm:flex-row sm:justify-between">
          <div className="flex max-w-[34ch] flex-col gap-5">
            <span className="flex items-center gap-3 font-wi-mono text-[13px] font-medium uppercase tracking-[0.18em]">
              <img
                src="/brand/logo-mark.png"
                alt="Antelspark logo"
                className="h-10 w-auto"
              />
              Antelspark
            </span>
            <p className="font-wi-body text-[14px] leading-relaxed text-wi-stone-paper/60">
              Technology and digital solutions, from first idea to launch and
              growth — strategy, engineering, and operation under one
              accountable team.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 sm:gap-16">
            {NAV_COLUMNS.map((column) => (
              <div key={column.heading} className="flex flex-col gap-3">
                <span className="font-wi-mono text-[10px] uppercase tracking-[0.16em] text-wi-steel-line/60">
                  {column.heading}
                </span>
                <ul className="flex flex-col gap-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="font-wi-body text-[13.5px] text-wi-stone-paper/70 transition-colors hover:text-wi-orange"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start gap-4 border-t border-wi-steel/30 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-wi-mono text-[10.5px] uppercase tracking-[0.1em] text-wi-steel-line/50">
            © 2026 Antelspark. All rights reserved.
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-1.5 font-wi-mono text-[10.5px] uppercase tracking-[0.12em] text-wi-steel-line/60 transition-colors hover:text-wi-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wi-orange"
          >
            Back to top
            <ArrowUp
              size={12}
              strokeWidth={2}
              className="transition-transform duration-200 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        {/* ghost wordmark — the final frame */}
        <p
          aria-hidden="true"
          className="pointer-events-none mt-10 -mb-6 select-none text-center font-wi-display text-[clamp(4rem,13.5vw,12rem)] font-extrabold uppercase leading-[0.8] text-wi-stone-paper/[0.045]"
        >
          Antelspark
        </p>
      </div>
    </footer>
  );
}
