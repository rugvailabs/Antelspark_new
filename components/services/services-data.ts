export type ServiceStep = { index: string; title: string; desc: string };
export type ServiceFAQ = { q: string; a: string };

export type ServicePageData = {
  slug: string;
  category:
    | "Development"
    | "AI & Technology"
    | "Digital & Design"
    | "Business Solutions"
    | "Enterprise & Managed Services";
  title: string;
  shortDesc: string;
  overview: string;
  whatsIncluded: string[];
  approach: ServiceStep[];
  deliverables: string[];
  faqs: ServiceFAQ[];
};

const STAGES = ["Discover", "Design", "Build", "Operate"] as const;

function steps(desc: [string, string, string, string]): ServiceStep[] {
  return STAGES.map((title, i) => ({ index: title, title, desc: desc[i] }));
}

export const ALL_SERVICES: ServicePageData[] = [
  // ───────────────────── Development ─────────────────────
  {
    slug: "custom-software-development",
    category: "Development",
    title: "Custom Software Development",
    shortDesc: "Bespoke platforms and internal tools",
    overview:
      "Off-the-shelf software bends your process to fit its own. We build the opposite — bespoke platforms and internal tools shaped around how your business actually operates, engineered to be extended long after launch, not replaced the first time you outgrow it.",
    whatsIncluded: [
      "Custom web platforms and internal tools",
      "API design and systems integration",
      "Workflow and process automation inside the platform",
      "Role-based access, admin tooling, and reporting",
      "Technical architecture documentation",
    ],
    approach: steps([
      "We map the workflows, data, and constraints your current tools can't handle — the reason you're building bespoke in the first place.",
      "Architecture and technical approach get decided together with your team, so the platform is buildable, not just diagrammed.",
      "Shipped in increments you can see running against real data, not a single reveal at the end of the engagement.",
      "Monitoring, iteration, and support once it's live — custom software is only as good as what happens after launch.",
    ]),
    deliverables: [
      "Production-ready platform, deployed and documented",
      "Source code and infrastructure under your ownership",
      "Architecture and API documentation",
      "Handover walkthrough with your team",
    ],
    faqs: [
      { q: "Do we own the source code and infrastructure afterward?", a: "Yes — source code and infrastructure ownership transfer to you as part of the handover." },
      { q: "Can you build on top of an existing platform instead of starting fresh?", a: "Yes — the Discover stage establishes whether extending what you have or building fresh is the right call." },
      { q: "What if our requirements change mid-build?", a: "Work ships in increments specifically so changes can be absorbed as you see the system running, rather than waiting for a single reveal." },
    ],
  },
  {
    slug: "website-development",
    category: "Development",
    title: "Website Development",
    shortDesc: "Fast, search-friendly sites that convert",
    overview:
      "Fast, modern, search-ready websites and storefronts that convert visitors into customers — built to scale as your traffic does, not rebuilt the first time it spikes.",
    whatsIncluded: [
      "Marketing sites, landing pages, and content-managed websites",
      "Technical SEO foundations — performance, structure, metadata",
      "CMS or headless integration your team can self-serve",
      "Responsive design across devices",
      "Analytics and conversion tracking setup",
    ],
    approach: steps([
      "We map your audience, content, and the conversion moments the current site is losing before a single page gets designed.",
      "Information architecture, UX, and visual design get decided together, so the site is fast by construction, not optimised after the fact.",
      "Built page by page, reviewable as it goes, on a component-based codebase your team can keep extending.",
      "Performance monitoring, content support, and iteration once the site is live and taking real traffic.",
    ]),
    deliverables: [
      "Live, deployed website with CMS access",
      "Performance and SEO baseline report",
      "Component-based codebase ready to extend",
      "Documentation for content updates",
    ],
    faqs: [
      { q: "Will I be able to update content myself after launch?", a: "Yes — CMS or headless integration is built so your team can self-serve content updates without needing a developer." },
      { q: "Do you handle hosting and domain setup too?", a: "Deployment is part of the deliverable; hosting and domain decisions are made together based on your needs." },
      { q: "Is SEO included, or a separate service?", a: "Technical SEO foundations are included in Website Development; ongoing campaigns sit under Digital Marketing & SEO." },
    ],
  },
  {
    slug: "ecommerce-development",
    category: "Development",
    title: "E-commerce Development",
    shortDesc: "Storefronts engineered for conversion",
    overview:
      "Storefronts engineered for conversion — product catalogues, checkout, and payments built to handle real traffic and real transactions without the friction that costs you sales.",
    whatsIncluded: [
      "Product catalogue, search, and merchandising",
      "Checkout and payment gateway integration",
      "Inventory, order, and fulfilment workflows",
      "Performance optimisation for high-traffic periods",
      "Admin tooling for your commerce team",
    ],
    approach: steps([
      "We map your catalogue, fulfilment process, and where checkout is currently losing orders before any build begins.",
      "Storefront architecture, payment flow, and merchandising logic get decided together with your commerce team.",
      "Built and tested against real payment methods and devices in increments, not revealed whole at the end.",
      "Monitoring through peak traffic periods, with iteration on checkout and catalogue once the store is live.",
    ]),
    deliverables: [
      "Live storefront integrated with payments and inventory",
      "Checkout flow tested across devices and payment methods",
      "Admin and fulfilment documentation",
      "Performance benchmark report",
    ],
    faqs: [
      { q: "Which payment providers do you support?", a: "Integration is built around whichever payment gateway fits your market and existing merchant setup." },
      { q: "Can this handle a traffic spike like a sale event?", a: "Performance optimisation for high-traffic periods is part of the approach, tested before peak events rather than discovered during them." },
      { q: "Do you migrate our existing product catalogue?", a: "Yes — catalogue migration is scoped as part of the Discover stage alongside your current fulfilment process." },
    ],
  },
  {
    slug: "mobile-app-development",
    category: "Development",
    title: "Mobile App Development",
    shortDesc: "iOS & Android, prototype to release",
    overview:
      "iOS and Android applications taken from first prototype to store release — built natively or cross-platform depending on what your users and your roadmap actually need.",
    whatsIncluded: [
      "Native (iOS/Android) or cross-platform app development",
      "UI/UX design for mobile interaction patterns",
      "Backend APIs and third-party integrations",
      "App Store and Google Play submission",
      "Push notifications, offline support, and analytics",
    ],
    approach: steps([
      "We map the user journey, platform constraints, and the backend it needs to talk to before any screen is designed.",
      "Interaction design and technical architecture get decided together, native-first where it matters, shared where it doesn't.",
      "Built in testable increments on real devices, with a CI/CD pipeline ready for submission from day one.",
      "Crash monitoring, store-review support, and iteration once the app is in users' hands.",
    ]),
    deliverables: [
      "Published or release-ready app on target store(s)",
      "Source code and CI/CD pipeline",
      "API and integration documentation",
      "Post-launch monitoring setup",
    ],
    faqs: [
      { q: "Native or cross-platform — which do you recommend?", a: "It depends on your users and roadmap; that decision gets made together during Design rather than defaulted to one approach." },
      { q: "Do you handle App Store and Google Play submission?", a: "Yes — submission to both stores is part of the deliverable, along with the CI/CD pipeline to support future releases." },
      { q: "What happens if Apple or Google reject the app?", a: "Store-review support continues through Operate, so resubmission and fixes are handled as part of the engagement, not a new project." },
    ],
  },

  // ───────────────────── AI & Technology ─────────────────────
  {
    slug: "ai-machine-learning",
    category: "AI & Technology",
    title: "AI & Machine Learning",
    shortDesc: "LLM apps and ML that ship to production",
    overview:
      "Models and LLM-powered applications built to run in production, not stay a notebook demo — grounded in your data, integrated with your systems, and maintained once they're live.",
    whatsIncluded: [
      "LLM application development (chat, retrieval, agents)",
      "Custom model fine-tuning and evaluation",
      "Model selection and infrastructure architecture",
      "Integration with your existing data and APIs",
      "Monitoring, evaluation, and ongoing iteration",
    ],
    approach: steps([
      "We map the decision or workflow the model needs to support, and what data is actually available to ground it.",
      "Model, architecture, and evaluation approach get decided together, so the system is testable before it's built.",
      "Shipped against real data in increments, with evaluation built in from the first version.",
      "Monitoring, drift checks, and iteration once it's live — a model is only as good as what happens after deployment.",
    ]),
    deliverables: [
      "Production-deployed model or LLM application",
      "Evaluation suite and performance baseline",
      "Integration and API documentation",
      "Monitoring and iteration setup",
    ],
    faqs: [
      { q: "Do you train models from scratch, or work with existing ones?", a: "Both — most engagements fine-tune or orchestrate existing foundation models against your data; training from scratch is reserved for cases that genuinely need it." },
      { q: "How do you make sure the model doesn't hallucinate on our data?", a: "Through grounding and evaluation — responses are traced back to your documents or systems, and tested against a built evaluation suite before launch." },
      { q: "What happens if the model's accuracy drifts after launch?", a: "Monitoring and drift checks are part of the Operate stage, so iteration happens as real usage data comes in, not just at launch." },
    ],
  },
  {
    slug: "ai-automation",
    category: "AI & Technology",
    title: "AI Automation",
    shortDesc: "Agents and workflows that remove busywork",
    overview:
      "Agents and automated workflows that handle real multi-step work inside your systems — built to call your actual tools and route anything uncertain to a human, not just suggest an answer.",
    whatsIncluded: [
      "Agent and workflow design for multi-step tasks",
      "Integration with your CRMs, databases, and internal APIs",
      "Human-in-the-loop review for uncertain outcomes",
      "Automation of existing manual processes",
      "Ongoing monitoring of agent performance",
    ],
    approach: steps([
      "We map the task end to end — where it starts, what systems it touches, and where a human currently has to step in.",
      "The automation's steps, tool access, and escalation points get decided together with your team.",
      "Shipped stage by stage against real tasks, with human review in place from day one.",
      "Performance monitoring and iteration once it's live, tightening automation as confidence grows.",
    ]),
    deliverables: [
      "Deployed agent or automated workflow",
      "Tool/API integration documentation",
      "Human-review and escalation setup",
      "Performance monitoring dashboard",
    ],
    faqs: [
      { q: "Will the agent take action on its own, or just suggest one?", a: "It depends on the task — confident, well-tested outcomes can ship automatically, while anything uncertain routes to a human before it goes out." },
      { q: "Can it work with the tools we already use?", a: "Yes — agents are built to call your actual CRMs, databases, and internal APIs rather than operate in isolation." },
      { q: "What if the task changes over time?", a: "The workflow is iterated post-launch as the task or your systems evolve — it isn't a one-time build." },
    ],
  },
  {
    slug: "data-engineering-analytics",
    category: "AI & Technology",
    title: "Data Engineering & Analytics",
    shortDesc: "Pipelines, warehouses and dashboards",
    overview:
      "The pipelines, warehouses, and dashboards that turn scattered data into something your team can actually query and trust — built for your sources, not a generic BI template.",
    whatsIncluded: [
      "ETL/ELT pipeline development with tools such as Apache Airflow, dbt, and Spark",
      "Cloud data warehousing on Snowflake, BigQuery, and Redshift",
      "Warehouse and data model architecture",
      "Dashboard and reporting development",
      "Data quality and validation checks",
      "Integration with existing data sources and tools",
    ],
    approach: steps([
      "We map where your data actually lives, how clean it is, and what decisions the warehouse needs to support.",
      "Pipeline architecture and data models get decided together, built for the queries your team will actually run.",
      "Pipelines and dashboards shipped incrementally against real data, validated as they go.",
      "Monitoring for pipeline failures and data quality, with iteration as new sources come online.",
    ]),
    deliverables: [
      "Deployed data pipelines and warehouse",
      "Dashboards and reports for your team",
      "Data quality and validation documentation",
      "Architecture and pipeline documentation",
    ],
    faqs: [
      { q: "Do we need to migrate off our current database first?", a: "No — pipelines are built to work with your existing sources; migration is only recommended when it's genuinely the right call." },
      { q: "Who maintains the pipelines after launch?", a: "Monitoring and iteration continue after launch, with documentation so your team can maintain it directly if you prefer." },
      { q: "Can this integrate with the BI tool we already use?", a: "Yes — the warehouse and data models are built to feed whatever reporting tool your team already works in." },
    ],
  },
  {
    slug: "cloud-devops",
    category: "AI & Technology",
    title: "Cloud & DevOps",
    shortDesc: "Infrastructure that stays fast and online",
    overview:
      "Infrastructure, CI/CD, and operational tooling that keeps your systems fast and online — built so deployments are routine, not an event.",
    whatsIncluded: [
      "Infrastructure architecture and provisioning across AWS, Azure, and Google Cloud",
      "Containerisation and orchestration with Docker and Kubernetes",
      "Infrastructure as Code using Terraform and CloudFormation",
      "CI/CD pipeline setup and automation with GitHub Actions, Jenkins, and Azure DevOps",
      "Monitoring, alerting, and incident response tooling",
      "Cost optimisation and scaling strategy",
      "Security and access configuration",
    ],
    approach: steps([
      "We audit the current infrastructure and deployment process to find what's actually slowing releases down or putting uptime at risk.",
      "Architecture and tooling choices get decided together, built for your team's actual operating model.",
      "Infrastructure and pipelines migrated or stood up in stages, validated against real traffic as they go.",
      "Monitoring, alerting, and ongoing tuning once it's live — infrastructure keeps earning its keep after the migration.",
    ]),
    deliverables: [
      "Provisioned and documented cloud infrastructure",
      "CI/CD pipeline ready for your team to use",
      "Monitoring and alerting setup",
      "Architecture and runbook documentation",
    ],
    faqs: [
      { q: "Do you work with our existing cloud provider?", a: "Yes — the stack is chosen for the problem, not a single vendor; we work within whatever provider you're already on where it makes sense." },
      { q: "Will this cause downtime during migration?", a: "Infrastructure changes are staged and validated against real traffic specifically to avoid that — any cutover is planned around your acceptable downtime window." },
      { q: "What happens if something breaks at 2am?", a: "Monitoring and alerting are part of the deliverable, and ongoing Technology Maintenance support is available beyond initial launch." },
    ],
  },

  // ───────────────────── Digital & Design ─────────────────────
  {
    slug: "digital-marketing-seo",
    category: "Digital & Design",
    title: "Digital Marketing & SEO",
    shortDesc: "Technical SEO and campaigns that compound",
    overview:
      "Technical SEO and campaigns that compound over time — built to bring the right people to what your team has already built, not just chase short-term traffic.",
    whatsIncluded: [
      "Technical SEO audits and fixes",
      "On-page and content optimisation",
      "Paid and organic campaign strategy",
      "Analytics and conversion tracking setup",
      "Ongoing performance reporting",
    ],
    approach: steps([
      "We audit current performance, technical health, and where the real opportunity for growth is.",
      "Strategy and priorities get decided together, so effort goes where it will actually move the number that matters.",
      "Technical fixes and campaigns shipped in stages, measured against baseline as they go.",
      "Ongoing optimisation and reporting — SEO and campaigns compound, they don't finish at launch.",
    ]),
    deliverables: [
      "Technical SEO audit and fix log",
      "Live campaigns with tracking in place",
      "Performance reporting dashboard",
      "Content and optimisation documentation",
    ],
    faqs: [
      { q: "How long until we see results?", a: "SEO compounds over time rather than overnight — it depends on starting position and competition, which is exactly what the initial audit establishes." },
      { q: "Do you handle paid campaigns as well as organic?", a: "Yes — strategy covers both, decided together based on where your actual opportunity is." },
      { q: "Will we get access to the reporting, or just a summary?", a: "You get the dashboard directly, plus ongoing reporting as campaigns run." },
    ],
  },
  {
    slug: "ui-ux-design",
    category: "Digital & Design",
    title: "UI/UX Design",
    shortDesc: "Research-led product design",
    overview:
      "Interface and interaction design grounded in how your actual users behave — not a template restyled, but research-led design decisions your engineering team can build from.",
    whatsIncluded: [
      "User research and usability testing",
      "Information architecture and user flows",
      "UI design systems and component libraries",
      "Interactive prototyping",
      "Design handoff and engineering collaboration",
    ],
    approach: steps([
      "We research how your actual users behave and where the current experience is costing you conversions or trust.",
      "Flows, architecture, and visual direction get decided together, validated with prototypes before engineering starts.",
      "Design systems and screens delivered incrementally, in close collaboration with whoever is building it.",
      "Iteration based on real usage once it's live — a design system evolves with the product.",
    ]),
    deliverables: [
      "Design system and component library",
      "User flows and interactive prototypes",
      "Research findings and usability test results",
      "Developer-ready design files and documentation",
    ],
    faqs: [
      { q: "Do you design for a team that isn't Antelspark to build?", a: "Yes — design handoff and documentation are built for any engineering team, not just ours." },
      { q: "Is user research always included, or optional?", a: "It's part of the Discover stage by default, scoped to what the project actually needs — from a few interviews to structured usability testing." },
      { q: "Can you work from our existing brand guidelines?", a: "Yes — design decisions are made within whatever identity constraints you already have, or alongside new branding work if needed." },
    ],
  },
  {
    slug: "branding-identity",
    category: "Digital & Design",
    title: "Branding & Identity",
    shortDesc: "Identities that feel inevitable",
    overview:
      "Visual and verbal identity work — built to feel inevitable rather than trend-chasing, and built to actually hold up across a website, product, and every other surface it needs to live on.",
    whatsIncluded: [
      "Brand strategy and positioning",
      "Logo, visual identity, and design system",
      "Messaging and verbal identity",
      "Brand guidelines documentation",
      "Application across digital and physical touchpoints",
    ],
    approach: steps([
      "We map what you actually stand for and who you're speaking to, before any visual direction gets explored.",
      "Strategy, visual direction, and messaging get decided together, tested against real use cases, not just a mood board.",
      "Identity system built out across the touchpoints that matter most first, then extended.",
      "Guidelines and support as the identity gets applied across new surfaces over time.",
    ]),
    deliverables: [
      "Complete visual identity and logo system",
      "Brand guidelines documentation",
      "Messaging and positioning framework",
      "Applied templates across key touchpoints",
    ],
    faqs: [
      { q: "Do we need a full rebrand, or can you refresh what we have?", a: "Either — the Discover stage establishes whether the existing identity has equity worth keeping or genuinely needs to change." },
      { q: "How many logo concepts do we get to choose from?", a: "Direction is narrowed through strategy work first, so you're choosing between informed options, not a wall of unrelated concepts." },
      { q: "Does this include the website, or just the identity system?", a: "Branding & Identity covers the identity itself; applying it to a new website sits under Website Development, and the two are often run together." },
    ],
  },
  {
    slug: "social-media-marketing",
    category: "Digital & Design",
    title: "Social Media Marketing",
    shortDesc: "Presence, content and paid social",
    overview:
      "Presence, content, and paid social built around what your actual audience responds to — run as an ongoing practice, not a one-off content calendar.",
    whatsIncluded: [
      "Platform and content strategy",
      "Content creation and scheduling",
      "Paid social campaign management",
      "Community management",
      "Performance reporting",
    ],
    approach: steps([
      "We audit current presence and where your actual audience spends their attention.",
      "Platform priorities and content direction get decided together, built around your actual brand voice.",
      "Content and campaigns shipped on a running schedule, not a single batch.",
      "Ongoing reporting and iteration as what resonates becomes clear.",
    ]),
    deliverables: [
      "Content calendar and platform strategy",
      "Live scheduled content and campaigns",
      "Performance reporting dashboard",
      "Brand voice and content guidelines",
    ],
    faqs: [
      { q: "Which platforms do you cover?", a: "Whichever your actual audience is on — platform priority comes out of the Discover stage, not a default list." },
      { q: "Do you create the content, or just manage scheduling?", a: "Both — content creation and scheduling are part of the engagement, built around your brand voice." },
      { q: "Is paid social included, or a separate service?", a: "Paid social campaign management is included where it's part of the agreed strategy." },
    ],
  },

  // ───────────────────── Business Solutions ─────────────────────
  {
    slug: "enterprise-solutions",
    category: "Business Solutions",
    title: "Enterprise Solutions",
    shortDesc: "Modernisation across complex estates",
    overview:
      "Modernisation across complex, existing technology estates — the integrations, architecture, and migration work that holds up at enterprise scale.",
    whatsIncluded: [
      "Legacy system modernisation and migration",
      "Systems integration across departments",
      "Enterprise architecture planning",
      "Change management support",
      "Phased rollout and risk mitigation",
    ],
    approach: steps([
      "We map the existing estate, its dependencies, and where modernisation actually reduces risk versus adds it.",
      "Target architecture and migration sequencing get decided together with your internal stakeholders.",
      "Modernisation delivered in phases against a working system, not a single cutover.",
      "Monitoring and support through and after rollout, since enterprise systems carry real operational risk.",
    ]),
    deliverables: [
      "Modernised, integrated systems in production",
      "Architecture and migration documentation",
      "Phased rollout plan and risk log",
      "Handover and operational documentation",
    ],
    faqs: [
      { q: "Does this require a full system replacement?", a: "Not usually — modernisation is scoped around what's actually causing risk or cost, which is often integration and architecture work rather than full replacement." },
      { q: "How do you handle this without disrupting daily operations?", a: "Work is delivered in phases against the live system specifically to manage that risk, not as a single high-risk cutover." },
      { q: "Do you work alongside our internal IT team, or replace them?", a: "Alongside — change management and handover documentation are built so your internal team stays in control of the estate." },
    ],
  },
  {
    slug: "it-consulting",
    category: "Business Solutions",
    title: "IT Consulting",
    shortDesc: "Audits, roadmaps and honest advice",
    overview:
      "Honest advice on the technology decisions that are expensive to get wrong — audits, roadmaps, and a second opinion when you need one, without a vendor's incentive to oversell.",
    whatsIncluded: [
      "Technology and infrastructure audits",
      "Strategic roadmap development",
      "Vendor and tooling evaluation",
      "Architecture review and recommendations",
      "Independent second opinions on existing projects",
    ],
    approach: steps([
      "We audit the current state honestly, including what's working, before recommending anything.",
      "Roadmap priorities get decided together, sequenced around what's actually expensive to get wrong.",
      "Recommendations handed over with enough detail for your team or ours to execute.",
      "Available for follow-up as priorities shift or new decisions come up.",
    ]),
    deliverables: [
      "Technology audit report",
      "Prioritised strategic roadmap",
      "Vendor/tooling evaluation summary",
      "Architecture review findings",
    ],
    faqs: [
      { q: "Do you only recommend solutions Antelspark can build?", a: "No — consulting advice is independent of whether we end up building the recommendation; the goal is the right call for you." },
      { q: "Can you review a project another vendor already built?", a: "Yes — independent second opinions on existing projects or architecture are part of this service." },
      { q: "Is this a one-time audit, or ongoing?", a: "Either — a single audit and roadmap, or ongoing advisory as priorities shift, scoped to what you need." },
    ],
  },
  {
    slug: "technology-maintenance",
    category: "Business Solutions",
    title: "Technology Maintenance",
    shortDesc: "Long-term stewardship of your systems",
    overview:
      "Long-term stewardship of the systems you're already running — whoever built them — so they keep working as dependencies age and requirements shift.",
    whatsIncluded: [
      "Ongoing monitoring and uptime management",
      "Security patches and dependency updates",
      "Bug fixes and small enhancements",
      "Performance tuning over time",
      "Regular health reporting",
    ],
    approach: steps([
      "We audit the existing system's health, dependencies, and the areas most likely to cause problems.",
      "A maintenance plan gets agreed around your system's actual risk profile, not a generic checklist.",
      "Initial fixes and updates applied first, then maintenance runs on an ongoing cadence.",
      "Continuous monitoring, patching, and reporting for as long as the system is in use.",
    ]),
    deliverables: [
      "System health audit",
      "Agreed maintenance plan and cadence",
      "Ongoing patch and update log",
      "Regular health reporting",
    ],
    faqs: [
      { q: "Do you only maintain systems Antelspark originally built?", a: "No — maintenance covers systems built by any team, after an initial health audit to understand what we're taking on." },
      { q: "What counts as a 'small enhancement' versus a new project?", a: "That's agreed upfront in the maintenance plan; larger requests are scoped separately rather than squeezed into maintenance." },
      { q: "How quickly do you respond to a critical issue?", a: "Response expectations are set in the maintenance agreement itself, since they depend on the system's actual risk profile." },
    ],
  },
  {
    slug: "technical-support",
    category: "Business Solutions",
    title: "Technical Support",
    shortDesc: "Responsive help when things break",
    overview:
      "Responsive help when something breaks — a real person who understands your system, not a ticket queue that starts from zero every time.",
    whatsIncluded: [
      "Issue triage and troubleshooting",
      "Bug fixes and incident resolution",
      "User and admin support",
      "Documentation of recurring issues",
      "Escalation path for critical problems",
    ],
    approach: steps([
      "We get familiar with your system and existing support history before issues come in, not after.",
      "A support process and escalation path get agreed around how your team actually works.",
      "Support channels and documentation set up so issues get logged and tracked, not lost.",
      "Ongoing triage, fixes, and reporting for as long as the agreement runs.",
    ]),
    deliverables: [
      "Agreed support process and escalation path",
      "Issue tracking and resolution log",
      "Recurring-issue documentation",
      "Regular support summary reporting",
    ],
    faqs: [
      { q: "Is this only for systems you built, or anyone's?", a: "Any system, after we get familiar with it — the Discover stage exists specifically to avoid starting from zero on every ticket." },
      { q: "What's covered versus what counts as new work?", a: "That line is agreed upfront in the support process, so there's no ambiguity when a request comes in." },
      { q: "Can this scale up if we need more coverage later?", a: "Yes — the support process is agreed around your team's current needs and can be adjusted as they change." },
    ],
  },
  {
    slug: "forward-deployment-engineering",
    category: "Business Solutions",
    title: "Forward Deployment Engineering",
    shortDesc: "Embedded engineering for customer-specific solutions",
    overview:
      "Embedded engineering that builds, integrates, and runs the customer-specific solution your business actually needs — from first integration through production deployment and the troubleshooting that keeps it running.",
    whatsIncluded: [
      "Customer-specific solution engineering",
      "Enterprise systems integration",
      "API design and development",
      "AI implementation within existing workflows",
      "Deployment and release engineering",
      "Production troubleshooting and root cause analysis",
      "Ongoing performance optimisation",
    ],
    approach: steps([
      "We map your specific systems, workflows, and the constraints a generic solution can't handle.",
      "Integration points, APIs, and AI components get architected together with your team, built for your environment specifically.",
      "The solution is built and integrated in stages, deployed against real systems rather than a staging sandbox alone.",
      "Production troubleshooting, root cause analysis, and optimisation continue once it's live and carrying real load.",
    ]),
    deliverables: [
      "Deployed, customer-specific solution in production",
      "Integration and API documentation",
      "AI implementation and configuration documentation",
      "Troubleshooting and optimisation log",
    ],
    faqs: [
      { q: "How is this different from Custom Software Development?", a: "Forward Deployment Engineering is embedded, integration-first work inside your existing systems and workflows — closer to your environment — rather than a standalone platform build." },
      { q: "Do you handle the AI components yourselves, or just the surrounding integration?", a: "Both — AI implementation is scoped alongside the integrations and APIs it needs to run against your actual systems." },
      { q: "What happens after deployment?", a: "Production troubleshooting and optimisation continue post-launch — the engagement doesn't stop at go-live." },
    ],
  },

  // ───────────────────── Enterprise & Managed Services ─────────────────────
  {
    slug: "bi-reporting-platform-services",
    category: "Enterprise & Managed Services",
    title: "BI & Reporting Platform Services",
    shortDesc: "Reliable BI platforms, optimised reporting",
    overview:
      "Business Intelligence platform administration, production support, and optimisation that keep enterprise reporting environments reliable, secure, and high-performing — across IBM Cognos Analytics, Tableau Server, and Microsoft SSRS/SSIS.",
    whatsIncluded: [
      "IBM Cognos Analytics administration",
      "Tableau Server administration",
      "Microsoft SSRS & SSIS support",
      "SQL and reporting performance optimisation",
      "Platform upgrades, patching, and maintenance",
      "Development, test, and production environment management",
      "Security, authentication, and access management",
      "Production troubleshooting and root cause analysis",
      "Backup, recovery, and disaster recovery support",
      "Release management and deployment validation",
    ],
    approach: steps([
      "We assess the current BI estate — platform versions, report volumes, and the administration gaps putting reliability or performance at risk.",
      "Administration standards, security models, and environment strategy get defined around how your reporting platform is actually used.",
      "Upgrades, patching, and migrations are executed in controlled stages, validated against production workloads before cutover.",
      "Ongoing administration, monitoring, troubleshooting, and performance tuning keep the platform reliable as report volumes and users grow.",
    ]),
    deliverables: [
      "Administered, production-ready BI platform",
      "Upgrade, patching, and migration runbooks",
      "Security and access configuration documentation",
      "Backup, recovery, and DR plan",
    ],
    faqs: [
      { q: "Which BI platforms do you support?", a: "IBM Cognos Analytics, Tableau Server, and Microsoft SSRS/SSIS are our core platforms — administration and support are scoped to whichever your organisation already runs." },
      { q: "Can you take over support for a platform someone else administers?", a: "Yes — the Discover stage assesses the existing environment first, so support can take over without starting from zero." },
      { q: "Do you handle version upgrades and migrations?", a: "Yes — platform upgrades, patching, and migrations are planned and validated in stages against production workloads before cutover." },
    ],
  },
  {
    slug: "managed-it-services",
    category: "Enterprise & Managed Services",
    title: "Managed IT Services",
    shortDesc: "Day-to-day IT operations, managed end to end",
    overview:
      "Ongoing management of the IT operations your business runs on — infrastructure, endpoints, and support — so systems stay available and issues get resolved before they become downtime.",
    whatsIncluded: [
      "Server and network administration",
      "Endpoint and device management",
      "Helpdesk and end-user support",
      "Patch management and system updates",
      "Backup and disaster recovery management",
      "IT asset and vendor coordination",
      "Monitoring and incident response",
    ],
    approach: steps([
      "We audit the current IT estate — infrastructure, endpoints, and support processes — to find where risk and inefficiency actually sit.",
      "A managed services plan is agreed around your environment's real operating needs, not a generic package.",
      "Monitoring, patching, and support processes are set up and initial fixes applied before ongoing management begins.",
      "Day-to-day administration, helpdesk support, and incident response run on an agreed cadence for as long as the engagement continues.",
    ]),
    deliverables: [
      "IT environment health audit",
      "Agreed managed services plan and SLAs",
      "Monitoring and patch management setup",
      "Regular IT health reporting",
    ],
    faqs: [
      { q: "Do you manage on-premises infrastructure, cloud, or both?", a: "Both — the scope is set during Discover around whatever mix of on-premises and cloud infrastructure you're actually running." },
      { q: "What's covered under the helpdesk?", a: "End-user and admin support for the systems in scope, agreed upfront in the managed services plan so there's no ambiguity when a ticket comes in." },
      { q: "Can this scale as our team grows?", a: "Yes — the plan is agreed around your current environment and adjusted as headcount or infrastructure needs change." },
    ],
  },
  {
    slug: "enterprise-integration",
    category: "Enterprise & Managed Services",
    title: "Enterprise Integration",
    shortDesc: "Systems, APIs, and data connected reliably",
    overview:
      "The APIs, middleware, and data flows that connect your enterprise systems — so information moves reliably between platforms instead of living in disconnected silos.",
    whatsIncluded: [
      "API design, development, and management",
      "Middleware and enterprise service bus (ESB) integration",
      "ETL/ELT data integration between systems",
      "EDI and B2B data exchange",
      "Message queue and event-driven integration (Kafka, RabbitMQ)",
      "Identity and SSO integration across platforms",
      "Legacy system and third-party application integration",
    ],
    approach: steps([
      "We map the systems that need to talk to each other, the data they exchange, and where current integrations are fragile or manual.",
      "Integration architecture, data flows, and the middleware or API approach get decided together around your actual systems.",
      "Integrations are built and tested against real data in stages, validated before anything goes live.",
      "Monitoring and support keep integrations running as systems, volumes, and partners change over time.",
    ]),
    deliverables: [
      "Deployed, documented integrations between target systems",
      "API and data flow documentation",
      "Error handling and monitoring setup",
      "Integration runbook for your team",
    ],
    faqs: [
      { q: "Can you integrate systems from different vendors?", a: "Yes — integration work is built around whatever systems you're actually running, regardless of vendor." },
      { q: "Do you work with our existing middleware, or require new tooling?", a: "Wherever possible, integrations are built on your existing middleware; new tooling is only introduced when it's genuinely the right call." },
      { q: "How do you handle a partner or system that goes down?", a: "Error handling and monitoring are part of the deliverable, so failures are caught and resolved rather than silently dropping data." },
    ],
  },
  {
    slug: "resource-augmentation",
    category: "Enterprise & Managed Services",
    title: "Resource Augmentation",
    shortDesc: "Skilled teams embedded into your roadmap",
    overview:
      "Skilled engineers, analysts, and specialists embedded directly into your team and roadmap — scaled up or down as delivery demands change, without the overhead of a full hiring cycle.",
    whatsIncluded: [
      "Dedicated developers, QA, and data specialists",
      "Cloud, DevOps, and BI platform specialists",
      "Short-term and long-term engagement models",
      "Direct integration into your existing teams and tools",
      "Flexible scaling up or down as project demand changes",
    ],
    approach: steps([
      "We map the skills gap, the systems involved, and how your team already works, so augmentation fits in rather than disrupts.",
      "Role scope, engagement length, and working model get agreed together before anyone is placed on your team.",
      "Specialists are onboarded into your tools, processes, and codebase, ramping against real work from week one.",
      "Ongoing performance check-ins and flexibility to scale the engagement up or down as your roadmap shifts.",
    ]),
    deliverables: [
      "Onboarded specialist(s) embedded in your team",
      "Agreed engagement scope and working model",
      "Regular progress and performance check-ins",
      "Flexible scaling plan as needs change",
    ],
    faqs: [
      { q: "Do augmented team members work inside our tools and processes, or ours?", a: "Yours — the point of augmentation is to fit into your existing team, tools, and processes, not run a parallel workflow." },
      { q: "Can we scale the engagement up or down?", a: "Yes — scaling with your roadmap is part of the model, agreed upfront so it's not a renegotiation every time." },
      { q: "What roles can you augment?", a: "Development, QA, data, cloud/DevOps, and BI platform roles are the core areas; scope is agreed around the specific skills gap you have." },
    ],
  },
];

export const BUILT_SLUGS = new Set(ALL_SERVICES.map((s) => s.slug));
