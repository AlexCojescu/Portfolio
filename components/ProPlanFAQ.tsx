"use client";

import React, { useState } from "react";

type CategoryId = "general" | "licensing" | "technical";

type FAQItem = {
  id: string;
  category: CategoryId;
  question: string;
  answer: string;
};

const categories: { id: CategoryId; label: string }[] = [
  { id: "general", label: "General" },
  { id: "licensing", label: "Licensing" },
  { id: "technical", label: "Technical" },
];

const faqItems: FAQItem[] = [
  // GENERAL
  {
    id: "what-is-forgeui-pro",
    category: "general",
    question: "What is Forgeui Pro?",
    answer:
      "Forgeui Pro is a premium collection of production‑ready UI blocks designed to help you ship modern, polished interfaces faster.",
  },
  {
    id: "who-is-it-for",
    category: "general",
    question: "Who is Forgeui Pro ideal for?",
    answer:
      "It’s ideal for developers, designers, and small teams who want high‑quality UI foundations without building every component from scratch.",
  },
  {
    id: "how-different-free-libraries",
    category: "general",
    question: "How is Forgeui Pro different from free UI libraries?",
    answer:
      "Unlike generic libraries, Forgeui Pro focuses on real product use‑cases, tighter visual cohesion, and polished micro‑interactions.",
  },
  {
    id: "beginners",
    category: "general",
    question: "Can beginners use Forgeui Pro?",
    answer:
      "Yes. Each block is composed with clear structure and minimal dependencies, making it approachable even if you’re early in your frontend journey.",
  },
  {
    id: "new-components",
    category: "general",
    question: "Do you add new components regularly?",
    answer:
      "New blocks and refinements are released on an ongoing basis so your design system keeps evolving over time.",
  },

  // LICENSING
  {
    id: "license-scope",
    category: "licensing",
    question: "What does the license allow?",
    answer:
      "You can use the components in unlimited personal and client projects, but you cannot resell them as a standalone library or template.",
  },
  {
    id: "team-license",
    category: "licensing",
    question: "Can my team use the same license?",
    answer:
      "Team licensing is available so multiple collaborators can work with the same components under a shared license.",
  },

  // TECHNICAL
  {
    id: "tech-stack",
    category: "technical",
    question: "Which tech stack do the components use?",
    answer:
      "The blocks are built with modern React and Tailwind primitives so you can adapt them to most Next.js codebases easily.",
  },
  {
    id: "customization",
    category: "technical",
    question: "How customizable are the components?",
    answer:
      "You can adjust spacing, colors, and interactions via utility classes or by mapping them into your existing design tokens.",
  },
];

const ProPlanFAQ: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("general");
  const [openItemId, setOpenItemId] = useState<string | null>(
    "what-is-forgeui-pro"
  );

  const filteredFaqs = faqItems.filter(
    (item) => item.category === activeCategory
  );

  const handleCategoryChange = (categoryId: CategoryId) => {
    setActiveCategory(categoryId);
    const first = faqItems.find((item) => item.category === categoryId);
    setOpenItemId(first ? first.id : null);
  };

  const toggleItem = (id: string) => {
    setOpenItemId((current) => (current === id ? null : id));
  };

  return (
    <section
      aria-labelledby="faq-heading"
      className="faq-root"
    >
      <div className="faq-inner">
        {/* Left column */}
        <div className="faq-left">
          <h2 id="faq-heading" className="faq-title">
            Frequently Asked <br className="faq-title-break" />
            Questions
          </h2>
          <p className="faq-description">
            A quick overview of the most common questions about Forgeui Pro —{" "}
            from licensing to updates and how the components integrate into your
            workflow.
          </p>

          <div className="faq-tabs" role="tablist" aria-label="FAQ categories">
            {categories.map((cat) => {
              const isActive = cat.id === activeCategory;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`faq-panel-${cat.id}`}
                  className={`faq-tab ${isActive ? "faq-tab--active" : ""}`}
                  onClick={() => handleCategoryChange(cat.id)}
                  type="button"
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <p className="faq-help-text">
            Still need help? <button className="faq-help-link">Contact us.</button>
          </p>
        </div>

        {/* Right column */}
        <div
          className="faq-right"
          id={`faq-panel-${activeCategory}`}
          role="tabpanel"
          aria-labelledby={activeCategory}
        >
          {filteredFaqs.map((item) => {
            const isOpen = item.id === openItemId;
            return (
              <article
                key={item.id}
                className={`faq-item ${isOpen ? "faq-item--open" : ""}`}
              >
                <button
                  type="button"
                  className="faq-item-header"
                  aria-expanded={isOpen}
                  aria-controls={`faq-item-panel-${item.id}`}
                  onClick={() => toggleItem(item.id)}
                >
                  <span className="faq-question">{item.question}</span>
                  <span
                    className={`faq-chevron ${
                      isOpen ? "faq-chevron--open" : ""
                    }`}
                    aria-hidden="true"
                  >
                    <span className="faq-chevron-line faq-chevron-line--left" />
                    <span className="faq-chevron-line faq-chevron-line--right" />
                  </span>
                </button>
                <div
                  id={`faq-item-panel-${item.id}`}
                  className={`faq-item-panel ${
                    isOpen ? "faq-item-panel--open" : ""
                  }`}
                  role="region"
                  aria-hidden={!isOpen}
                >
                  <p className="faq-answer">{item.answer}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* INLINE STYLES: dark theme closely matching screenshot */}
      <style jsx>{`
        :root {
          --faq-bg: #000000;
          --faq-panel-bg: #050509;
          --faq-card-bg: #050509;
          --faq-card-border: rgba(255, 255, 255, 0.06);
          --faq-card-border-strong: rgba(255, 255, 255, 0.12);
          --faq-text-main: #ffffff;
          --faq-text-muted: #9ca3af;
          --faq-tab-bg: #050509;
          --faq-tab-bg-active: #ffffff;
          --faq-tab-text: #e5e7eb;
          --faq-tab-text-active: #000000;
          --faq-radius-lg: 18px;
          --faq-radius-pill: 999px;
          --faq-transition-fast: 160ms ease-out;
          --faq-transition-normal: 220ms ease;
        }

        .faq-root {
          background-color: var(--faq-bg);
          color: var(--faq-text-main);
          padding: 4.5rem 1.5rem 5rem;
          display: flex;
          justify-content: center;
        }

        @media (min-width: 1024px) {
          .faq-root {
            padding: 6rem 2rem 6rem;
          }
        }

        .faq-inner {
          width: 100%;
          max-width: 1200px;
          display: grid;
          grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.3fr);
          gap: 3.5rem;
          align-items: flex-start;
        }

        @media (max-width: 900px) {
          .faq-inner {
            grid-template-columns: minmax(0, 1fr);
            gap: 2.5rem;
          }
        }

        .faq-left {
          max-width: 460px;
        }

        .faq-title {
          font-size: 2.3rem;
          line-height: 1.05;
          font-weight: 700;
          letter-spacing: -0.03em;
          margin-bottom: 1.5rem;
        }

        @media (min-width: 900px) {
          .faq-title {
            font-size: 2.8rem;
          }
        }

        .faq-title-break {
          display: none;
        }

        @media (min-width: 640px) {
          .faq-title-break {
            display: inline;
          }
        }

        .faq-description {
          font-size: 0.98rem;
          line-height: 1.7;
          color: var(--faq-text-muted);
          margin-bottom: 1.75rem;
        }

        .faq-tabs {
          display: inline-flex;
          padding: 0.25rem;
          border-radius: var(--faq-radius-pill);
          background-color: #050509;
          border: 1px solid rgba(255, 255, 255, 0.08);
          gap: 0.25rem;
          margin-bottom: 2rem;
        }

        .faq-tab {
          border-radius: var(--faq-radius-pill);
          padding: 0.4rem 1.2rem;
          font-size: 0.85rem;
          border: none;
          cursor: pointer;
          background-color: transparent;
          color: var(--faq-tab-text);
          transition: background-color var(--faq-transition-fast),
            color var(--faq-transition-fast), transform var(--faq-transition-fast);
          white-space: nowrap;
        }

        .faq-tab--active {
          background-color: var(--faq-tab-bg-active);
          color: var(--faq-tab-text-active);
          transform: translateY(-0.5px);
        }

        .faq-tab:focus-visible {
          outline: 2px solid #ffffff;
          outline-offset: 2px;
        }

        .faq-help-text {
          font-size: 0.9rem;
          color: var(--faq-text-muted);
        }

        .faq-help-link {
          border: none;
          padding: 0;
          background: none;
          color: #ffffff;
          cursor: pointer;
          font: inherit;
          text-decoration: underline;
          text-decoration-thickness: 1px;
          text-underline-offset: 3px;
        }

        .faq-help-link:hover {
          opacity: 0.9;
        }

        .faq-right {
          background-color: var(--faq-panel-bg);
          border-radius: 26px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 0.25rem;
        }

        .faq-item {
          border-radius: 18px;
          border: 1px solid var(--faq-card-border);
          background: radial-gradient(
              circle at top left,
              rgba(255, 255, 255, 0.05),
              transparent 55%
            ),
            var(--faq-card-bg);
          margin-bottom: 0.4rem;
          overflow: hidden;
          transition: border-color var(--faq-transition-normal),
            background-color var(--faq-transition-normal),
            box-shadow var(--faq-transition-normal),
            transform var(--faq-transition-fast);
        }

        .faq-item:last-of-type {
          margin-bottom: 0;
        }

        .faq-item--open {
          border-color: var(--faq-card-border-strong);
          box-shadow: 0 18px 40px rgba(0, 0, 0, 0.65);
          transform: translateY(-0.5px);
        }

        .faq-item-header {
          width: 100%;
          border: none;
          background: none;
          padding: 1.05rem 1.4rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          cursor: pointer;
          color: inherit;
        }

        @media (min-width: 900px) {
          .faq-item-header {
            padding: 1.15rem 1.7rem;
          }
        }

        .faq-item-header:focus-visible {
          outline: 2px solid #ffffff;
          outline-offset: -3px;
        }

        .faq-question {
          font-size: 0.98rem;
          font-weight: 500;
          text-align: left;
        }

        @media (min-width: 900px) {
          .faq-question {
            font-size: 1rem;
          }
        }

        .faq-chevron {
          width: 32px;
          height: 32px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          position: relative;
          flex-shrink: 0;
          transition: background-color var(--faq-transition-fast),
            border-color var(--faq-transition-fast),
            transform var(--faq-transition-fast),
            box-shadow var(--faq-transition-fast);
        }

        .faq-item--open .faq-chevron {
          background-color: #ffffff;
          border-color: #ffffff;
          box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.4);
          transform: rotate(90deg);
        }

        .faq-chevron-line {
          position: absolute;
          width: 8px;
          height: 2px;
          border-radius: 999px;
          background-color: #ffffff;
          transition: transform var(--faq-transition-fast),
            opacity var(--faq-transition-fast),
            background-color var(--faq-transition-fast);
        }

        .faq-chevron-line--left {
          transform: translateX(-2px) rotate(40deg);
        }

        .faq-chevron-line--right {
          transform: translateX(2px) rotate(-40deg);
        }

        .faq-item--open .faq-chevron-line {
          background-color: #000000;
        }

        .faq-item-panel {
          max-height: 0;
          overflow: hidden;
          padding: 0 1.4rem;
          transition: max-height var(--faq-transition-normal),
            padding-bottom var(--faq-transition-normal);
        }

        @media (min-width: 900px) {
          .faq-item-panel {
            padding: 0 1.7rem;
          }
        }

        .faq-item-panel--open {
          max-height: 240px;
          padding-bottom: 0.95rem;
        }

        .faq-answer {
          font-size: 0.9rem;
          line-height: 1.7;
          color: var(--faq-text-muted);
        }
      `}</style>
    </section>
  );
};

export default ProPlanFAQ;
