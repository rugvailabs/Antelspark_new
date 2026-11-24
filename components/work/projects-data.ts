export type Project = {
  num: string;
  slug: string;
  name: string;
  code: string;
  tag: string;
  desc: string;
  accent: string;
  image: string;
  alt: string;
};

// Atmospheric art direction — swap for real case-study imagery when provided.
export const PROJECTS: Project[] = [
  {
    num: "01",
    slug: "prosmash",
    name: "ProSmash",
    code: "PS",
    tag: "Product Engineering",
    desc: "A custom platform built end-to-end — from product strategy through launch.",
    accent: "#b9502b",
    image: "/images/work-prosmash.jpg",
    alt: "CNC mill cutting steel with coolant spray",
  },
  {
    num: "02",
    slug: "kalanestham",
    name: "Kalanestham",
    code: "KL",
    tag: "Platform Design & Development",
    desc: "A ground-up digital platform designed and engineered for its specific audience.",
    accent: "#6e7050",
    image: "/images/work-kalanestham.jpg",
    alt: "Precision-engineered engine assembly in warm light",
  },
];
