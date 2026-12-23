"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";

type WorkShowcaseItem = {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  url: string;
  techIcons: { name: string; src: string }[];
};

const WORK_ITEMS: WorkShowcaseItem[] = [
  {
    id: "digital-ai-consultant",
    title: "Digital AI Process Consultant",
    description: "Integrate advanced agentic and generative AI solutions",
    image: "/LogoLargeSpace.png",
    imageAlt: "Programmatic AI consultancy brand banner",
    url: "https://www.programmaticit.com/",
    techIcons: [
      { name: "React", src: "/react.png" },
      { name: "CSS", src: "/css.png" },
      { name: "TypeScript", src: "/typescript.png" },
      { name: "Node.js", src: "/nodejs.png" },
      { name: "Stripe", src: "/Stripe.png" },
    ],
  },
  {
    id: "mobile-detailing",
    title: "Mobile Detailing Business",
    description: "Complete gallery and booking experience",
    image: "/ImperialMobile.jpg",
    imageAlt: "Imperial Mobile detailing vehicle photography",
    url: "https://imperial-mobile.vercel.app/",
    techIcons: [
      { name: "React", src: "/react.png" },
      { name: "CSS", src: "/css.png" },
      { name: "TypeScript", src: "/typescript.png" },
      { name: "Node.js", src: "/nodejs.png" },
    ],
  },
  {
    id: "clothing-store",
    title: "Clothing Store",
    description: "Multi-vendor e-commerce storefront with catalog and checkout",
    image: "/clothinghero.jpg",
    imageAlt: "VetteClothing e-commerce storefront hero imagery",
    url: "https://www.vetteclothing.com/",
    techIcons: [
      { name: "React", src: "/react.png" },
      { name: "CSS", src: "/css.png" },
      { name: "TypeScript", src: "/typescript.png" },
      { name: "Node.js", src: "/nodejs.png" },
    ],
  },
  {
    id: "gumroad",
    title: "Gumroad Store",
    description: "Digital products marketplace",
    image: "/Gumroad.png",
    imageAlt: "Programmatic Gumroad digital products storefront",
    url: "https://programmatic.gumroad.com/",
    techIcons: [
      { name: "React", src: "/react.png" },
      { name: "CSS", src: "/css.png" },
      { name: "TypeScript", src: "/typescript.png" },
      { name: "Node.js", src: "/nodejs.png" },
    ],
  },
  {
    id: "whop",
    title: "Whop Marketplace",
    description: "Digital products and services platform",
    image: "/Whop3.png",
    imageAlt: "Programmatic Whop digital marketplace page",
    url: "https://whop.com/programmatic-078f/",
    techIcons: [
      { name: "React", src: "/react.png" },
      { name: "CSS", src: "/css.png" },
      { name: "TypeScript", src: "/typescript.png" },
      { name: "Node.js", src: "/nodejs.png" },
    ],
  },
];

const linkButtonClassName =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-white font-bold text-black transition-colors hover:bg-zinc-200";

const MyWork = () => {
  return (
    <section
      aria-labelledby="my-work-heading"
      className="bg-black px-4 py-12 text-white sm:px-6 md:py-20"
    >
      <div className="mx-auto w-full max-w-4xl">
        <motion.h2
          id="my-work-heading"
          className="mb-8 text-center text-3xl font-bold md:mb-12 md:text-left md:text-5xl"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px 0px" }}
          transition={{ duration: 0.45 }}
        >
          My Work
        </motion.h2>

        <div className="space-y-12 md:space-y-20 lg:space-y-24">
          {WORK_ITEMS.map((project) => (
            <motion.article
              key={project.id}
              className="relative"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px 0px" }}
              transition={{ duration: 0.4 }}
            >
              {/* Mobile Title */}
              <div className="mb-3 px-1 text-center md:hidden">
                <h3 className="text-lg font-semibold text-white sm:text-xl">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-zinc-300 sm:text-base">
                  {project.description}
                </p>
              </div>

              <div className="group relative w-full overflow-hidden rounded-xl border border-zinc-800/80">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-950 md:aspect-[5/3]">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 896px"
                    className="object-cover object-center transition-transform duration-500 ease-out md:group-hover:scale-105"
                  />

                  {/* Scrim ensures WCAG AA text contrast over any photo */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/75 via-black/25 to-black/70"
                  />
                </div>

                {/* Desktop overlay header */}
                <div className="pointer-events-none absolute inset-x-6 top-6 hidden transition-transform duration-300 md:block md:group-hover:translate-y-1">
                  <h3 className="text-3xl font-bold text-white drop-shadow-sm lg:text-4xl">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-lg text-zinc-200 drop-shadow-sm lg:text-xl">
                    {project.description}
                  </p>
                </div>

                {/* Desktop CTA & Tech stack (visible on hover and keyboard focus) */}
                <div className="absolute inset-x-6 bottom-6 hidden items-center justify-between gap-4 md:flex">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Learn More about ${project.title} (opens in a new tab)`}
                    className={`${linkButtonClassName} px-5 py-2.5 text-base opacity-95 shadow-lg transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100 lg:px-6 lg:py-3 lg:text-lg`}
                  >
                    <span>Learn More</span>
                    <span aria-hidden="true">&rarr;</span>
                  </a>

                  <div className="flex items-center gap-3 rounded-xl bg-black/70 px-3 py-2 backdrop-blur-sm">
                    <span className="sr-only">
                      Built with {project.techIcons.map((i) => i.name).join(", ")}
                    </span>
                    {project.techIcons.map((icon) => (
                      <Image
                        key={icon.name}
                        src={icon.src}
                        alt=""
                        aria-hidden="true"
                        width={32}
                        height={32}
                        className="h-8 w-8 object-contain"
                        title={icon.name}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Mobile controls */}
              <div className="mt-3 flex items-center justify-between gap-3 md:hidden">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${project.title} (opens in a new tab)`}
                  className={`${linkButtonClassName} flex-1 touch-manipulation px-4 py-2.5 text-sm`}
                >
                  <span>Learn More</span>
                  <span aria-hidden="true">&rarr;</span>
                </a>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="sr-only">
                    Built with {project.techIcons.map((i) => i.name).join(", ")}
                  </span>
                  {project.techIcons.slice(0, 3).map((icon) => (
                    <Image
                      key={icon.name}
                      src={icon.src}
                      alt=""
                      aria-hidden="true"
                      width={28}
                      height={28}
                      className="h-7 w-7 object-contain"
                      title={icon.name}
                    />
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MyWork;
