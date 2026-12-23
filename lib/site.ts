const DEFAULT_PRODUCTION_URL = "https://www.alexandrucojescu.com";

export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/+$/, "");
  }

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    return `https://${vercelProd.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }

  if (process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }

  return DEFAULT_PRODUCTION_URL;
}

export function isPreviewDeployment(): boolean {
  return process.env.VERCEL_ENV === "preview";
}

export const SITE_CONFIG = {
  name: "Alexandru Cojescu",
  shortName: "A.Cojescu",
  initials: "AC",
  defaultTitle: "Alexandru Cojescu — CS Major & AI Systems Engineer",
  titleTemplate: "%s | Alexandru Cojescu",
  description:
    "Portfolio of Alexandru Cojescu, a third-year Computer Science major at UC Merced focused on deep learning, AI strategy consulting, business operations, and full-stack engineering.",
  heroBio:
    "I'm a third-year computer science major at UC Merced with interests in deep learning, AI strategy consulting, and business operations",
  location: "Los Angeles, California",
  university: "University of California, Merced",
  email: "alexandru@techliberate.com",
  phoneDisplay: "(424) 378-9749",
  phoneHref: "tel:+14243789749",
  socials: {
    github: "https://github.com/AlexCojescu",
    linkedin: "https://www.linkedin.com/in/alexandrucojsecu/",
  },
  organizations: [
    {
      name: "Programmatic.it",
      url: "https://www.programmaticit.com/",
      role: "Founder • AI & Automation Engineer",
    },
    {
      name: "VetteClothing",
      url: "https://www.vetteclothing.com/",
      role: "Founder • Full-Stack Engineer",
    },
    {
      name: "TechLiberate",
      url: "https://techliberate.com/",
      role: "Software Engineer (Part-Time)",
    },
  ],
  skills: [
    "Deep Learning",
    "AI Strategy Consulting",
    "Business Operations",
    "Full-Stack Engineering",
    "Semantic Search",
    "Retrieval-Augmented Generation",
    "Python",
    "TypeScript",
    "JavaScript",
    "React",
    "Next.js",
    "Node.js",
    "C++",
    "C",
    "PyTorch",
    "LangChain",
    "Tailwind CSS",
    "Java",
    "R",
    "Julia",
  ],
} as const;

export const PAGE_METADATA = {
  home: {
    title: SITE_CONFIG.defaultTitle,
    description: SITE_CONFIG.description,
    canonical: "/",
  },
  about: {
    title: "About",
    description:
      "Background, UC Merced computer science education, business ventures, and AI engineering experience of Alexandru Cojescu.",
    canonical: "/about",
  },
  projects: {
    title: "Projects",
    description:
      "18 systems, ML models, multi-vendor platforms, semantic search engines, and low-level C/C++/MIPS projects built by Alexandru Cojescu.",
    canonical: "/projects",
  },
  qualifications: {
    title: "Qualifications",
    description:
      "Computer science coursework, DeepLearning.AI Stanford Machine Learning Specialization, HarvardX edX credentials, and engineering roles.",
    canonical: "/qualifications",
  },
  contact: {
    title: "Contact",
    description:
      "Get in touch with Alexandru Cojescu regarding AI engineering, deep learning research, consulting, or full-stack collaborations.",
    canonical: "/contact",
  },
} as const;
