"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

type ServiceItem = { label: string; desc: string; href: string };
type ServiceGroup = { heading: string; items: ServiceItem[] };

const SERVICE_GROUPS: ServiceGroup[] = [
  {
    heading: "Development",
    items: [
      { label: "Custom Software Development", desc: "Bespoke platforms and internal tools", href: "/services/custom-software-development" },
      { label: "Website Development", desc: "Fast, search-friendly sites that convert", href: "/services/website-development" },
      { label: "E-commerce Development", desc: "Storefronts engineered for conversion", href: "/services/ecommerce-development" },
      { label: "Mobile App Development", desc: "iOS & Android, prototype to release", href: "/services/mobile-app-development" },
    ],
  },
  {
    heading: "AI & Technology",
    items: [
      { label: "AI & Machine Learning", desc: "LLM apps and ML that ship to production", href: "/services/ai-machine-learning" },
      { label: "AI Automation", desc: "Agents and workflows that remove busywork", href: "/services/ai-automation" },
      { label: "Data Engineering & Analytics", desc: "Pipelines, warehouses and dashboards", href: "/services/data-engineering-analytics" },
      { label: "Cloud & DevOps", desc: "Infrastructure that stays fast and online", href: "/services/cloud-devops" },
    ],
  },
  {
    heading: "Digital & Design",
    items: [
      { label: "Digital Marketing & SEO", desc: "Technical SEO and campaigns that compound", href: "/services/digital-marketing-seo" },
      { label: "UI/UX Design", desc: "Research-led product design", href: "/services/ui-ux-design" },
      { label: "Branding & Identity", desc: "Identities that feel inevitable", href: "/services/branding-identity" },
      { label: "Social Media Marketing", desc: "Presence, content and paid social", href: "/services/social-media-marketing" },
    ],
  },
  {
    heading: "Business Solutions",
    items: [
      { label: "Enterprise Solutions", desc: "Modernisation across complex estates", href: "/services/enterprise-solutions" },
      { label: "IT Consulting", desc: "Audits, roadmaps and honest advice", href: "/services/it-consulting" },
      { label: "Technology Maintenance", desc: "Long-term stewardship of your systems", href: "/services/technology-maintenance" },
      { label: "Technical Support", desc: "Responsive help when things break", href: "/services/technical-support" },
      { label: "Forward Deployment Engineering", desc: "Embedded engineering for customer-specific solutions", href: "/services/forward-deployment-engineering" },
    ],
  },
  {
    heading: "Enterprise & Managed",
    items: [
      { label: "BI & Reporting Platform Services", desc: "Reliable BI platforms, optimised reporting", href: "/services/bi-reporting-platform-services" },
      { label: "Managed IT Services", desc: "Day-to-day IT operations, managed end to end", href: "/services/managed-it-services" },
      { label: "Enterprise Integration", desc: "Systems, APIs, and data connected reliably", href: "/services/enterprise-integration" },
      { label: "Resource Augmentation", desc: "Skilled teams embedded into your roadmap", href: "/services/resource-augmentation" },
    ],
  },
];

const NAV_LINKS = [
  { label: "Industries", href: "/#industries" },
  { label: "Technology", href: "/technology" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Freelance", href: "/freelancers" },
];

export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMegaOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, []);

  function openMega() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  }
  function scheduleCloseMega() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMegaOpen(false), 160);
  }

  const solidBar = scrolled || megaOpen;

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-x-0 top-0 z-50 ${
        solidBar
          ? "border-b border-wi-steel bg-wi-graphite/95"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div ref={wrapRef}>
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-4 sm:px-10">
          <a
            href="/#top"
            className="flex items-center gap-2.5 font-wi-mono text-[13px] font-medium uppercase tracking-[0.18em] text-wi-stone-paper"
          >
            <img src="/brand/logo-mark.png" alt="Antelspark logo" className="h-8 w-auto" />
            Antelspark
          </a>

          {/* primary nav */}
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            <button
              type="button"
              aria-expanded={megaOpen}
              aria-controls="services-mega-menu"
              onMouseEnter={openMega}
              onMouseLeave={scheduleCloseMega}
              onClick={() => setMegaOpen((v) => !v)}
              onFocus={openMega}
              className={`flex items-center gap-1.5 font-wi-mono text-[11.5px] uppercase tracking-[0.1em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wi-orange ${
                megaOpen ? "text-wi-orange" : "text-wi-sand hover:text-wi-orange"
              }`}
            >
              Services
              <ChevronDown
                size={13}
                strokeWidth={2}
                className={`transition-transform duration-200 ${megaOpen ? "rotate-180" : ""}`}
              />
            </button>
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-wi-mono text-[11.5px] uppercase tracking-[0.1em] text-wi-sand transition-colors hover:text-wi-orange"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTAs */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="/contact"
              className="rounded-[3px] border border-wi-steel px-4 py-2 font-wi-mono text-[11px] uppercase tracking-[0.08em] text-wi-stone-paper transition-colors hover:border-wi-orange hover:text-wi-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wi-orange"
            >
              Contact
            </a>
            <a
              href="/contact"
              className="group inline-flex items-center gap-1.5 rounded-[3px] bg-wi-orange px-4 py-2 font-wi-mono text-[11px] font-medium uppercase tracking-[0.08em] text-wi-graphite transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wi-orange focus-visible:ring-offset-2 focus-visible:ring-offset-wi-graphite"
            >
              Start a Project
              <ArrowUpRight
                size={13}
                strokeWidth={2}
                className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[3px] border border-wi-steel text-wi-stone-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wi-orange lg:hidden"
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>

        {/* ===== mega menu ===== */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              id="services-mega-menu"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={openMega}
              onMouseLeave={scheduleCloseMega}
              className="absolute inset-x-0 top-full hidden border-b border-wi-steel bg-wi-graphite shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] lg:block"
            >
              <div className="mx-auto grid max-w-[1440px] grid-cols-[repeat(5,1fr)_240px] gap-7 px-10 py-10">
                {SERVICE_GROUPS.map((group) => (
                  <div key={group.heading}>
                    <p className="mb-4 flex items-center gap-2 font-wi-mono text-[10px] uppercase tracking-[0.16em] text-wi-orange">
                      <span className="inline-block h-1 w-1 bg-wi-orange" />
                      {group.heading}
                    </p>
                    <ul className="flex flex-col gap-1">
                      {group.items.map((item) => (
                        <li key={item.label}>
                          <a
                            href={item.href}
                            className="group block rounded-[3px] px-2.5 py-2.5 transition-colors hover:bg-wi-stone-paper/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wi-orange"
                          >
                            <span className="block font-wi-body text-[13.5px] font-medium text-wi-stone-paper transition-colors group-hover:text-wi-orange">
                              {item.label}
                            </span>
                            <span className="mt-0.5 block font-wi-body text-[11.5px] leading-snug text-wi-steel-line/60">
                              {item.desc}
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                {/* featured rail */}
                <div className="flex flex-col justify-between border-l border-wi-steel/40 pl-8">
                  <div>
                    <p className="mb-4 flex items-center gap-2 font-wi-mono text-[10px] uppercase tracking-[0.16em] text-wi-sand">
                      <span className="inline-block h-1 w-1 bg-wi-orange" />
                      Featured
                    </p>
                    <p className="font-wi-display text-xl font-extrabold uppercase leading-tight text-wi-stone-paper">
                      See how we design &amp; engineer
                    </p>
                    <a
                      href="/work"
                      className="group mt-4 inline-flex items-center gap-1.5 font-wi-mono text-[11px] uppercase tracking-[0.1em] text-wi-sand transition-colors hover:text-wi-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wi-orange"
                    >
                      Explore our work
                      <ArrowRight size={13} strokeWidth={2} className="transition-transform duration-150 group-hover:translate-x-1" />
                    </a>
                  </div>
                  <a
                    href="/contact"
                    className="group mt-8 inline-flex items-center justify-center gap-2 rounded-[3px] bg-wi-orange px-5 py-3 font-wi-mono text-[11.5px] font-medium uppercase tracking-[0.08em] text-wi-graphite transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wi-orange focus-visible:ring-offset-2 focus-visible:ring-offset-wi-graphite"
                  >
                    Start a Project
                    <ArrowUpRight size={14} strokeWidth={2} />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ===== mobile menu ===== */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="max-h-[calc(100svh-70px)] overflow-y-auto border-t border-wi-steel bg-wi-graphite lg:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-6">
              {/* services accordion */}
              <button
                type="button"
                onClick={() => setMobileServicesOpen((v) => !v)}
                aria-expanded={mobileServicesOpen}
                className="flex items-center justify-between rounded-[3px] px-2 py-3 font-wi-display text-lg font-bold uppercase text-wi-stone-paper"
              >
                Services
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-200 ${mobileServicesOpen ? "rotate-180 text-wi-orange" : ""}`}
                />
              </button>
              <AnimatePresence initial={false}>
                {mobileServicesOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="flex flex-col gap-5 px-2 pb-4 pt-1">
                      {SERVICE_GROUPS.map((group) => (
                        <div key={group.heading}>
                          <p className="mb-2 font-wi-mono text-[9.5px] uppercase tracking-[0.16em] text-wi-orange">
                            {group.heading}
                          </p>
                          <ul className="flex flex-col">
                            {group.items.map((item) => (
                              <li key={item.label}>
                                <a
                                  href={item.href}
                                  onClick={() => setMenuOpen(false)}
                                  className="block py-2 font-wi-body text-[13.5px] text-wi-stone-paper/85"
                                >
                                  {item.label}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-[3px] px-2 py-3 font-wi-display text-lg font-bold uppercase text-wi-stone-paper transition-colors hover:text-wi-orange"
                >
                  {link.label}
                </a>
              ))}

              <div className="mt-3 flex flex-col gap-2.5">
                <a
                  href="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center justify-center rounded-[3px] border border-wi-steel px-5 py-3 font-wi-mono text-[12px] uppercase tracking-[0.08em] text-wi-stone-paper"
                >
                  Contact
                </a>
                <a
                  href="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-[3px] bg-wi-orange px-5 py-3 font-wi-mono text-[12px] font-medium uppercase tracking-[0.08em] text-wi-graphite"
                >
                  Start a Project
                  <ArrowUpRight size={14} strokeWidth={2} />
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
