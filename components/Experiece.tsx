"use client";

import React, { useEffect, useState } from "react";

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

      <div className="relative max-w-4xl mx-auto">
  {/* Vertical timeline line */}
  <div className="absolute left-6 top-10 bottom-[10.25rem] w-2 bg-white transition-all duration-300 md:bottom-[5.25rem] lg:bottom-[5.25rem]" />


        {/* Programmatic.it */}
        <div className="relative pl-20 mb-12">
          <h2 className="text-lg font-bold text-teal-400">Programmatic.it</h2>
          <div className="relative">
            <div className="absolute left-[-62px] top-1/2 -translate-y-1/2 w-5 h-5 bg-teal-500 border-2 border-white rounded-full z-10" />
            <h3 className="text-xl font-bold text-white">
              Founder • AI & Automation Engineer
            </h3>
          </div>
          <p className="text-sm text-zinc-400">October 2025 – Present</p>
          <p className="text-zinc-300 mt-2">
            Building an AI consultancy focused on agentic automation for
            businesses. Design and implement custom multi-agent systems
            (LangGraph/AutoGPT-style) with persistent memory, tool
            orchestration, and error recovery—moving beyond basic API chaining
            and low-code flows. Ship end-to-end pipelines that turn messy
            operational data into reliable, production-grade automations.
            <a
              href="https://programmatic.it.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline ml-1"
            >
              Visit Programmatic
            </a>
          </p>
        </div>

        {/* Imperial Mobile */}
        <div className="relative pl-20 mb-12">
          <h2 className="text-lg font-bold text-teal-400">Imperial Mobile</h2>
          <div className="relative">
            <div className="absolute left-[-62px] top-1/2 -translate-y-1/2 w-5 h-5 bg-teal-500 border-2 border-white rounded-full z-10" />
            <h3 className="text-xl font-bold text-white">
              Founder • Full-Stack Operator
            </h3>
          </div>
          <p className="text-sm text-zinc-400">October 2021 – March 2024</p>
          <p className="text-zinc-300 mt-2">
            Bootstrapped and ran a profitable mobile detailing business to
            ~$10k/month in revenue while owning the entire digital stack—
            booking, customer messaging, and marketing site. Designed and
            iterated the website UX, implemented SEO-driven landing pages, and
            used analytics to optimize conversion from visits to bookings.
            <a
              href="https://imperialmobile.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline ml-1"
            >
              Visit ImperialMobile
            </a>
          </p>
        </div>

        {/* VetteClothing */}
        <div className="relative pl-20 mb-12">
          <h2 className="text-lg font-bold text-teal-400">VetteClothing</h2>
          <div className="relative">
            <div className="absolute left-[-62px] top-1/2 -translate-y-1/2 w-5 h-5 bg-teal-500 border-2 border-white rounded-full z-10" />
            <h3 className="text-xl font-bold text-white">
              Founder • Full-Stack Engineer
            </h3>
          </div>
          <p className="text-sm text-zinc-400">Year – Year (update as needed)</p>
          <p className="text-zinc-300 mt-2">
            Built a fully custom full-stack e-commerce platform
            (Next.js/Node.js/PostgreSQL) instead of relying on Shopify or
            templates. Implemented a proprietary inventory management system,
            secure JWT-based auth, and an integrated RAG-powered styling
            assistant that queries vector embeddings of the catalog to deliver
            context-aware outfit recommendations and upsells.
            <a
              href="https://vetteclothing.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline ml-1"
            >
              Visit VetteClothing
            </a>
          </p>
        </div>

        {/* TechLiberate */}
        <div className="relative pl-20 mb-12">
          <h2 className="text-lg font-bold text-teal-400">TechLiberate</h2>
          <div className="relative">
            <div className="absolute left-[-62px] top-1/2 -translate-y-1/2 w-5 h-5 bg-teal-500 border-2 border-white rounded-full z-10" />
            <h3 className="text-xl font-bold text-white">
              Software Engineer (Part-Time)
            </h3>
          </div>
          <p className="text-sm text-zinc-400">
            March 2025 – Present · alexandru@techliberate.com
          </p>
          <p className="text-zinc-300 mt-2">
            Contribute to a production codebase with a focus on front-end UX and
            integrations. Ship features across the stack, refactor legacy
            components into modern patterns, and perform performance and
            accessibility passes on existing pages to improve Lighthouse scores
            and user engagement.
            <a
              href="https://techliberate.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline ml-1"
            >
              Visit TechLiberate
            </a>
          </p>
        </div>

        {/* Machine Learning and AI */}
        <div className="relative pl-20">
          <h2 className="text-lg font-bold text-teal-400">
            Machine Learning & AI
          </h2>
          <div className="relative">
            <div className="absolute left-[-62px] top-1/2 -translate-y-1/2 w-5 h-5 bg-teal-500 border-2 border-white rounded-full z-10" />
            <h3 className="text-xl font-bold text-white">
              Applied ML & Open Source
            </h3>
          </div>
          <p className="text-sm text-zinc-400">May 2023 – Present</p>
          <p className="text-zinc-300 mt-2">
            Explore deep learning, agents, and MLOps through self-directed
            projects and open source contributions. Work on systems ranging from
            time series forecasting and retrieval-augmented generation to
            computer vision, documenting experiments publicly on GitHub to build
            a transparent track record.
            <a
              href="https://github.com/alexcojsecu"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline ml-1"
            >
              github.com/alexcojsecu
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Experience;
