import React from "react";

const sections = [
  {
    title: "Academics/Education",
    paragraphs: [
      "As an upcoming junior, the last two years I've developed in-depth programming and machine learning knowledge utilizing Python, C++, C, Assembly Language, Javascript, PyTorch, Git through courses taken at my university as well as many ongoing full stack projects. Though early in my academic journey, my project experience has equipped me with the skills necessary to make important contributions in my field.",
      "I've optimized local transformer pretraining loops and built robust Semantic Search Engines as well as automated enterprise booking architectures. My applied experience covers both advanced machine learning and full-stack engineering utilizing distributed ML frameworks like PyTorch, Ray, and vLLM with a rigorous foundation in C pointer mechanics and MIPS-32 stack geometry to ensure that my high-level applications are always grounded in deep execution efficiency. While my experience is self-driven, I’m eager to apply these skills to a meaningful cause."
    ],
  },
  {
    title: "Business",
    paragraphs: [
      "Ever since I was 13 I always had the desire to build a business to become more independent, this stemmed from seeing all of my friends constantly asking their parents for extra cash where I would feel guilty taking from my parents considering all that they already provide for me.",
      "My first endeavor began in early 2020 when I began my own mobile car detailing business. My responsibilities were to manage the schedule and provide services such as detailing, paint correction and interior restoration. I perform this service with environmentally friendly car products and used my website, multimedia, along with many experimental marketing ventures to advertise to the greater Los Angeles area.",
      "As a beginning college freshman, I began brainstorming a more permanent path working on something I am truly passionate about. My drive for problem‑solving, paired with a focus on artificial intelligence and systems design pushed me beyond typical programming into building tangible systems that provide real results to service businesses.",
      "At 18 I decided to follow this instinct and launched a Business Operations and data systems Company. I treat every client challenge as a design problem, how to turn messy data into predictive insight. Work like this taught me that program development is fundamentally creative, I'd research new possibilities and iterate until the implementation matches the vision. Whether training reinforcement learning models to reason visually or orchestrating production web platforms that process enterprise data, my work is grounded in a singular philosophy: imagine clearly, execute precisely, and iterate until the implementation matches the vision"
    ],
  },
  {
    title: "Experience",
    paragraphs: [
      "My perspective was profoundly shaped by joining Pepperdine University’s program at the Château d'Hauteville. I focused on AI business applications alongside doctorate candidates and had the privilege of studying alongside my father as he completed his Executive DBA. Having a true interest in his dissertation work – \"AI to BI: Using Generative AI to Translate Academic Intelligence into Business Insights\" gave me a front-row seat to high-level research and further encouraged my business intellect.",
      "Having worked as an AI data pipeline architect at Techliberate I learned all there is to know about semantic search engines, Natural Language Processing, Retrieval Augmented Generation querying, and data transformation optimization"
    ],
  },
];

const AboutSec = () => {
  return (
    <section className="bg-black py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-6 md:px-10">
        <h2 className="mb-12 text-3xl font-bold text-white md:mb-16 md:text-4xl">
          About Me
        </h2>

        <div className="space-y-14 md:space-y-20">
          {sections.map((section) => (
            <article key={section.title}>
              <h3 className="mb-6 text-2xl font-semibold leading-tight text-white md:text-3xl">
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