export type Article = {
  num: string;
  tag: string;
  title: string;
  dek?: string;
};

export const FEATURED: Article = {
  num: "01",
  tag: "Technology Strategy",
  title: "Why most technology projects stall after the first release.",
  dek: "The gap between a working build and a system your team trusts isn't a tooling problem — it's an ownership problem.",
};

export const MORE: Article[] = [
  {
    num: "02",
    tag: "Web Development",
    title: "Why your website's load time is a growth problem, not an IT one.",
  },
  {
    num: "03",
    tag: "AI & Automation",
    title: "What a good automation rollout looks like, end to end.",
  },
  {
    num: "04",
    tag: "IT Consulting",
    title: "The real cost of skipping an architecture review.",
  },
];
