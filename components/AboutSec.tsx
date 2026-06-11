import React from "react";

const sections = [
  {
    title: "Systems Over Chaos",
    paragraphs: [
      "I view every engineering bottleneck as a design problem: how to transform unstructured, messy environments into reliable, predictive insight. Whether training reinforcement learning models to reason visually or orchestrating production web platforms that process enterprise data, my work is grounded in a singular philosophy: imagine clearly, execute precisely, and iterate until the implementation matches the vision.",
    ],
  },
  {
    title: "A Convergence of Perspectives",
    paragraphs: [
      "My engineering worldview was profoundly expanded during my time at Pepperdine University's program at the Château d'Hauteville in Switzerland. Studying AI business applications alongside doctoral candidates—and observing my father defend his Executive DBA dissertation on translating academic AI research into business intelligence—cemented my core conviction: Artificial intelligence achieves its highest form when it solves complex, real-world structural problems.",
      "Today, at UC Merced, I ground this international perspective in foundational computer science and community service. Leading initiatives within the ACM and the Machine Learning Club, my goal is to strip away the artificial gatekeeping of advanced computing, fostering collaborative environments where deep questions are expected and met with mentorship.",
    ],
  },
];

const AboutSec = () => {
  return (
    <section className="bg-black py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-6 md:px-10">
        <h1 className="mb-12 text-3xl font-bold text-white md:mb-16 md:text-4xl">
          About Me
        </h1>

        <div className="mb-14 space-y-5 md:mb-20">
          <h2 className="text-2xl font-semibold leading-tight text-white md:text-3xl">
            The Architecture of Purpose: From Curiosity to Agency
          </h2>
          <p className="leading-relaxed text-zinc-300">
            As an undergraduate student entering the field of computer science, the
            decision to carve my own path was not driven by novelty, but by
            necessity. True problem-solving requires moving beyond &ldquo;just writing
            code&rdquo; and entering the domain of systems design—shaping tools that
            turn raw data into meaningful utility.
          </p>
          <p className="leading-relaxed text-zinc-300">
            At 18, that instinct took the form of an AI consulting and data systems
            agency. What began as an earnest pursuit of entrepreneurship evolved into a
            rigorous lab for technical execution and operational discipline.
          </p>
        </div>

        <div className="space-y-14 md:space-y-20">
          {sections.map((section) => (
            <article key={section.title}>
              <h3 className="mb-4 text-xl font-semibold text-white md:text-2xl">
                {section.title}
              </h3>
              <div className="space-y-4">
                {section.paragraphs.map((paragraph, index) => (
                  <p
                    key={`${section.title}-${index}`}
                    className="leading-relaxed text-zinc-300"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSec;
