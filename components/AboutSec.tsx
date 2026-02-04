"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image"; // Import Next.js Image component

const AboutSec = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // Reusable Image Container Component for consistency
  const ImageContainer = ({
    src,
    alt,
    className = "",
  }: {
    src: string;
    alt: string;
    className?: string;
  }) => (
    <div
      className={`relative h-64 md:h-80 lg:h-96 w-full rounded-2xl overflow-hidden border border-zinc-800/50 group ${className}`}
    >
      {/* Subtle overlay for depth */}
      <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />

      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out"
      />
    </div>
  );

  return (
    <section className="bg-black py-16 md:py-24 relative overflow-hidden">
      {/* --- BACKGROUND EFFECTS --- */}
      {/* Subtle glowing orb in the top right */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[500px] h-[500px] bg-indigo-900/20 rounded-full blur-[120px] pointer-events-none" />
      {/* Subtle glowing orb in the bottom left */}
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[500px] h-[500px] bg-emerald-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 md:px-10 lg:px-16 relative z-20">
        {/* Heading */}
        <div className="mb-16 md:mb-24 flex justify-center md:justify-start">
          <div className="inline-flex flex-col gap-3">
            <h1 className="text-white text-3xl md:text-4xl lg:text-[2.75rem] font-semibold tracking-tight relative inline-block">
              <span className="block font-serif text-4xl md:text-5xl lg:text-[3rem] leading-tight">
                About Me
              </span>
              <span
                className={`absolute bottom-0 h-[2px] bg-gradient-to-r from-indigo-500 via-white/70 to-transparent -mb-2 transition-all duration-1000 ease-in-out ${
                  isLoaded ? "w-full" : "w-0"
                } left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0`}
              />
            </h1>
            <p className="max-w-xl text-sm md:text-base text-zinc-400 leading-relaxed">
              A brief look at how engineering, design, and community work together in the way I
              build products, companies, and relationships.
            </p>
          </div>
        </div>

        <div className="space-y-24 md:space-y-32 text-sm md:text-base leading-relaxed text-zinc-200">
          {/* Block 1 – Origin & Agency (Text focused start) */}
          <article
            style={{ transitionDelay: "100ms" }}
            className={`transform transition-all duration-700 ease-out ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <div className="md:w-3/4">
              <header className="mb-4 md:mb-5">
                <h2 className="text-zinc-100 text-lg md:text-xl font-semibold tracking-tight">
                  Early curiosity turned into agency
                </h2>
              </header>
              <div className="space-y-4 text-[0.95rem] md:text-[1rem] text-zinc-300">
                <p className="text-balance">
                  As a beginning freshman student, the idea of carving my own path and making a
                  tangible difference quickly became more than a curiosity—it became a mandate. My
                  drive for problem‑solving, paired with an early focus on artificial intelligence
                  and automation, pushed me beyond “just writing code” into building systems that
                  turn creative ideas into reality.
                </p>
                <p className="text-balance">
                  At 18, that instinct turned into action when I launched an AI consulting and data
                  systems business. What began as an experiment in entrepreneurship evolved into a
                  lab for creative problem‑solving and technical growth...
                </p>
              </div>
            </div>
          </article>

          {/* Block 2 – MyProgrammatic (Text Left / Image Right on Desktop) */}
          <article
            style={{ transitionDelay: "200ms" }}
            className={`grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center transform transition-all duration-700 ease-out ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            {/* Text Content */}
            <div className="order-2 md:order-1">
              <header className="mb-4 md:mb-5">
                <h2 className="text-zinc-100 text-lg md:text-xl font-semibold tracking-tight">
                  MyProgrammatic and the craft of building systems
                </h2>
              </header>
              <div className="space-y-4 text-[0.95rem] md:text-[1rem] text-zinc-300">
                <p className="text-balance">
                  That early spark matured into MyProgrammatic.com, my AI consulting agency. I treat
                  every client challenge as a design problem: how to turn messy data into predictive
                  insight. Projects like my Time Series Optimization Engine and Cultural &amp;
                  Language Tutor Chatbot are the result of combining algorithmic thinking with user
                  empathy.
                </p>
                <p className="text-balance">
                  Work like this taught me that AI development is fundamentally creative: you
                  imagine new possibilities and iterate until the implementation matches the vision.
                </p>
              </div>
            </div>

            {/* Image Content – wine cellar */}
            <div className="order-1 md:order-2">
              <ImageContainer
                src="/chateau-wine-cellar.jpg"
                alt="Wine cellar at Château d'Hauteville"
              />
              <p className="text-zinc-500 text-xs mt-3 text-right italic">
                Building systems that turn messy data into insight.
              </p>
            </div>
          </article>

          {/* Block 3 – Global Study (Image Left / Text Right on Desktop) */}
          <article
            style={{ transitionDelay: "300ms" }}
            className={`grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center transform transition-all duration-700 ease-out ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            {/* Image Content – you & dad at the château */}
            <div>
              <ImageContainer
                src="/chateau-dad.jpg"
                alt="Studying with my father at Château d'Hauteville"
                className="md:h-[28rem] lg:h-[32rem]"
              />
              <p className="text-zinc-500 text-xs mt-3 italic">
                Pepperdine University’s Château d&apos;Hauteville campus.
              </p>
            </div>

            {/* Text Content */}
            <div>
              <header className="mb-4 md:mb-5">
                <h2 className="text-zinc-100 text-lg md:text-xl font-semibold tracking-tight">
                  Global perspective, foundations, and community
                </h2>
              </header>
              <div className="space-y-4 text-[0.95rem] md:text-[1rem] text-zinc-300">
                <p className="text-balance font-medium text-zinc-100">
                  My perspective was profoundly shaped by joining Pepperdine University’s program at
                  the Château d&apos;Hauteville.
                </p>
                <p className="text-balance">
                  I focused on AI business applications alongside doctorate candidates and uniquely
                  had the privilege of studying alongside my father as he completed his Executive
                  DBA. Witnessing his dissertation work—
                  <em>
                    &quot;AI to BI: Using Generative AI to Translate Academic Intelligence into
                    Business Insights&quot;
                  </em>
                  —gave me a front-row seat to high-level research and reinforced my conviction that
                  AI is best utilized when it solves complex business problems.
                </p>

                <p className="text-balance mt-6 pt-6 border-t border-zinc-800">
                  Back at UC Merced, I ground this perspective in rigorous coursework and community
                  leadership. Through ACM and the Machine Learning Club, I focus on making advanced
                  CS accessible, prioritizing environments where questions are expected—not judged.
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default AboutSec;
