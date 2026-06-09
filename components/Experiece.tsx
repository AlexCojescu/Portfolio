"use client";

import React, { useEffect, useState } from "react";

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
    link: { href: "https://programmatic.it.com", label: "Visit Programmatic" },
  },
  {
    company: "Imperial Mobile",
    role: "Founder • Full-Stack Operator",
    period: "October 2021 – March 2024",
    description:
      "Bootstrapped and ran a profitable mobile detailing business to ~$10k/month in revenue while owning the entire digital stack—booking, customer messaging, and marketing site. Designed and iterated the website UX, implemented SEO-driven landing pages, and used analytics to optimize conversion from visits to bookings.",
    link: { href: "https://imperialmobile.org", label: "Visit ImperialMobile" },
  },
  {
    company: "VetteClothing",
    role: "Founder • Full-Stack Engineer",
    period: "Year – Year (update as needed)",
    description:
      "Built a fully custom full-stack e-commerce platform (Next.js/Node.js/PostgreSQL) instead of relying on Shopify or templates. Implemented a proprietary inventory management system, secure JWT-based auth, and an integrated RAG-powered styling assistant that queries vector embeddings of the catalog to deliver context-aware outfit recommendations and upsells.",
    link: { href: "https://vetteclothing.com", label: "Visit VetteClothing" },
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
    link: { href: "https://github.com/alexcojsecu", label: "github.com/alexcojsecu" },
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
    <div className="flex items-stretch gap-x-8">
      <div className="flex w-12 shrink-0 flex-col items-center">
        {/* Matches company heading height so the bullet aligns with the role title */}
        <div className="h-7 shrink-0" aria-hidden />
        <div
          className="relative z-10 h-5 w-5 shrink-0 rounded-full border-2 border-white bg-teal-500"
          aria-hidden
        />
        {showConnector && (
          <div className="relative w-2 min-h-0 flex-1">
            <div
              className="absolute inset-x-0 -top-2.5 bottom-[-1.95rem] bg-white"
              aria-hidden
            />
          </div>
        )}
      </div>

      <div className={`min-w-0 flex-1 ${showConnector ? "pb-12" : ""}`}>
        <h2 className="text-lg font-bold leading-7 text-teal-400">
          {entry.company}
        </h2>
        <h3 className="text-xl font-bold text-white">{entry.role}</h3>
        <p className="text-sm text-zinc-400">{entry.period}</p>
        <p className="mt-2 text-zinc-300">
          {entry.description}{" "}
          <a
            href={entry.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            {entry.link.label}
          </a>
        </p>
      </div>
    </div>
  );
}

const Experience = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section className="bg-black py-20 px-6">
      <div className="flex justify-center mb-12">
        <h1 className="text-4xl font-bold text-white relative inline-block">
          Skills & Experience
          <span
            className={`absolute left-0 bottom-0 h-1 bg-white -mb-2 transition-all ease-in-out ${
              isLoaded ? "w-full" : "w-0"
            }`}
            style={{ transitionDuration: "2000ms" }}
          />
        </h1>
      </div>

      <div className="max-w-4xl mx-auto">
        {experiences.map((entry, index) => (
          <TimelineItem
            key={entry.company}
            entry={entry}
            showConnector={index < experiences.length - 1}
          />
        ))}
      </div>
    </section>
  );
};

export default Experience;
