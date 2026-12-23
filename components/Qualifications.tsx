import React from "react";

const ACADEMIC_PILLARS = [
  {
    title: "Computer Science Core — UC Merced",
    items: [
      "C/C++ data structures, hash tables, linked lists, and pointer memory mechanics",
      "MIPS-32 assembly, stack frame geometry, and procedure call conventions",
      "Debugging & profiling with GCC, G++, LLDB, GDB, and Valgrind",
    ],
  },
  {
    title: "Deep Learning & Applied AI",
    items: [
      "PyTorch, Ray, vLLM, and distributed RL pipelines (PPO, GRPO, DQN)",
      "Semantic search engines, NLP entity extraction, and RAG architectures",
      "Super-resolution GANs, ensemble forecasting, and local LLM pretraining",
    ],
  },
  {
    title: "Full-Stack & Business Operations",
    items: [
      "Next.js App Router, React, TypeScript, Node.js, PostgreSQL, and Prisma",
      "Stripe integrations, event-driven worker automation, and CDN asset optimization",
      "Pepperdine University Château d'Hauteville program on AI business applications",
    ],
  },
];

const Qualifications = () => {
  return (
    <section
      aria-labelledby="academic-foundation-heading"
      className="bg-black px-4 pb-20 pt-10 text-white sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex justify-center md:justify-start">
          <h2
            id="academic-foundation-heading"
            className="relative inline-block pb-2.5 text-2xl font-bold text-white sm:text-3xl"
          >
            Academic &amp; Technical Foundation
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-1 w-full bg-white"
            />
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {ACADEMIC_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl border border-zinc-800/80 bg-zinc-950/70 p-5"
            >
              <h3 className="text-base font-semibold text-teal-400">
                {pillar.title}
              </h3>
              <ul className="mt-3 list-disc space-y-2 pl-4 text-sm leading-relaxed text-zinc-300">
                {pillar.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Qualifications;
