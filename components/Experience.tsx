import React from "react";
import { SITE_CONFIG } from "@/lib/site";

type ExperienceEntry = {
  company: string;
  role: string;
  period: string;
  description: string;
  link: { href: string; label: string };
};

const experiences: ExperienceEntry[] = [
  {
    company: "Programmatic.it",
    role: "Founder • AI & Automation Engineer",
    period: "October 2025 – Present",
    description:
      "Building an AI consultancy focused on agentic automation for businesses. Design and implement custom multi-agent systems (LangGraph/AutoGPT-style) with persistent memory, tool orchestration, and error recovery—moving beyond basic API chaining and low-code flows. Ship end-to-end pipelines that turn messy operational data into reliable, production-grade automations.",
    link: { href: "https://www.programmaticit.com/", label: "Visit Programmatic" },
  },
  {
    company: "Imperial Mobile",
    role: "Founder • Full-Stack Operator",
    period: "October 2021 – March 2024",
    description:
      "Bootstrapped and ran a profitable mobile detailing business to ~$10k/month in revenue while owning the entire digital stack—booking, customer messaging, and marketing site. Designed and iterated the website UX, implemented SEO-driven landing pages, and used analytics to optimize conversion from visits to bookings.",
    link: {
      href: "https://imperial-mobile.vercel.app/",
      label: "Visit ImperialMobile",
    },
  },
  {
    company: "VetteClothing",
    role: "Founder • Full-Stack Engineer",
    period: "2024 – Present",
    description:
      "Built a fully custom full-stack e-commerce platform (Next.js/Node.js/PostgreSQL) instead of relying on Shopify or templates. Implemented a proprietary inventory management system, secure JWT-based auth, and an integrated RAG-powered styling assistant that queries vector embeddings of the catalog to deliver context-aware outfit recommendations and upsells.",
    link: {
      href: "https://www.vetteclothing.com/",
      label: "Visit VetteClothing",
    },
  },
  {
    company: "TechLiberate",
    role: "Software Engineer (Part-Time)",
    period: "March 2025 – Present · alexandru@techliberate.com",
    description:
      "Contribute to a production codebase with a focus on front-end UX and integrations. Ship features across the stack, refactor legacy components into modern patterns, and perform performance and accessibility passes on existing pages to improve Lighthouse scores and user engagement.",
    link: { href: "https://techliberate.com/", label: "Visit TechLiberate" },
  },
  {
    company: "Machine Learning & AI",
    role: "Applied ML & Open Source",
    period: "May 2023 – Present",
    description:
      "Explore deep learning, agents, and MLOps through self-directed projects and open source contributions. Work on systems ranging from time series forecasting and retrieval-augmented generation to computer vision, documenting experiments publicly on GitHub to build a transparent track record.",
    link: {
      href: SITE_CONFIG.socials.github,
      label: "github.com/AlexCojescu",
    },
  },
];

function TimelineItem({
  entry,
  showConnector,
}: {
  entry: ExperienceEntry;
  showConnector: boolean;
}) {
  return (
    <li className="flex items-stretch gap-x-4 sm:gap-x-8">
      <div className="flex w-8 shrink-0 flex-col items-center sm:w-12">
        <div className="h-7 shrink-0" aria-hidden="true" />
        <div
          className="relative z-10 h-5 w-5 shrink-0 rounded-full border-2 border-white bg-teal-500"
          aria-hidden="true"
        />
        {showConnector ? (
          <div className="relative min-h-0 w-1.5 flex-1 sm:w-2">
            <div
              className="absolute inset-x-0 -top-2.5 bottom-[-1.95rem] bg-white"
              aria-hidden="true"
            />
          </div>
        ) : null}
      </div>

      <div className={`min-w-0 flex-1 ${showConnector ? "pb-10 sm:pb-12" : ""}`}>
        <p className="text-base font-bold leading-7 text-teal-400 sm:text-lg">
          {entry.company}
        </p>
        <h3 className="text-lg font-bold text-white sm:text-xl">{entry.role}</h3>
        <p className="text-sm text-zinc-400">{entry.period}</p>
        <p className="mt-2 text-sm leading-relaxed text-zinc-300 sm:text-base">
          {entry.description}{" "}
          <a
            href={entry.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-400 underline decoration-sky-400/70 underline-offset-4 transition-colors hover:text-sky-300 hover:decoration-sky-300"
          >
            {entry.link.label}
          </a>
        </p>
      </div>
    </li>
  );
}

const Experience = () => {
  return (
    <section
      aria-labelledby="experience-heading"
      className="bg-black px-4 py-16 sm:px-6 md:py-20"
    >
      <div className="mb-10 flex justify-center md:mb-12">
        <h2
          id="experience-heading"
          className="relative inline-block pb-3 text-3xl font-bold text-white sm:text-4xl"
        >
          Skills &amp; Experience
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-1 w-full bg-white"
          />
        </h2>
      </div>

      <ol className="mx-auto max-w-4xl list-none">
        {experiences.map((entry, index) => (
          <TimelineItem
            key={entry.company}
            entry={entry}
            showConnector={index < experiences.length - 1}
          />
        ))}
      </ol>
    </section>
  );
};

export default Experience;
