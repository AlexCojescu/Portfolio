"use client";

import Image from "next/image";
import type { Variants } from "motion/react";
import * as motion from "motion/react-m";

type Project = {
  id: string;
  title: string;
  description: string;
  image: string;
  url: string;
  techIcons: { name: string; src: string }[];
};

const projects: Project[] = [
    {
      id: "digital-ai-consultant",
      title: "Digital AI Process Consultant",
      description: "Integrate advanced agentic and generative AI solutions",
      image: "/LogoLargeSpace.png",
      url: "https://www.programmaticit.com/",
      techIcons: [
        { name: "React", src: "/react.png" },
        { name: "CSS", src: "/css.png" },
        { name: "Typescript", src: "/typescript.png" },
        { name: "Node.js", src: "/nodejs.png" },
        { name: "Stripe", src: "/Stripe.png" },
      ],
    },
    {
      id: "mobile-detailing",
      title: "Mobile Detailing Business",
      description: "Complete gallery and booking experience",
      image: "/ImperialMobile.jpg",
      url: "https://imperial-mobile.vercel.app/",
      techIcons: [
        { name: "React", src: "/react.png" },
        { name: "CSS", src: "/css.png" },
        { name: "Typescript", src: "/typescript.png" },
        { name: "Node.js", src: "/nodejs.png" },
      ],
    },
    {
      id: "clothing-store",
      title: "Clothing Store",
      description: "Multi-vendor e-commerce storefront with catalog and checkout",
      image: "/clothinghero.jpg",
      url: "https://www.vetteclothing.com/",
      techIcons: [
        { name: "React", src: "/react.png" },
        { name: "CSS", src: "/css.png" },
        { name: "Typescript", src: "/typescript.png" },
        { name: "Node.js", src: "/nodejs.png" },
      ],
    },
    {
      id: "gumroad",
      title: "Gumroad Store",
      description: "Digital products marketplace",
      image: "/Gumroad.png",
      url: "https://programmatic.gumroad.com/",
      techIcons: [
        { name: "React", src: "/react.png" },
        { name: "CSS", src: "/css.png" },
        { name: "Typescript", src: "/typescript.png" },
        { name: "Node.js", src: "/nodejs.png" },
      ],
    },
    {
      id: "whop",
      title: "Whop Marketplace",
      description: "Digital products and services platform",
      image: "/Whop3.png",
      url: "https://whop.com/programmatic-078f/",
      techIcons: [
        { name: "React", src: "/react.png" },
        { name: "CSS", src: "/css.png" },
        { name: "Typescript", src: "/typescript.png" },
        { name: "Node.js", src: "/nodejs.png" },
      ],
    },
  ];

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};
const linkClass = "inline-flex items-center justify-center gap-2 rounded-lg bg-white font-bold text-[#181414] transition-colors hover:bg-gray-200";

export default function MyWork() {
  return (
    <section className="bg-black text-white py-10 md:py-20 px-4 md:px-6">
      <div className="w-full max-w-4xl mx-auto">
        <motion.h2 className="text-3xl md:text-5xl font-bold mb-8 md:mb-12 text-center md:text-left"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          My Work
        </motion.h2>
        <div className="space-y-10 md:space-y-20 lg:space-y-24">
          {projects.map((project) => {
            const blackText = ["digital-ai-consultant", "clothing-store", "whop"].includes(project.id);
            return (
              <motion.article key={project.id} className="relative" initial="hidden"
                whileInView="show" viewport={{ once: true, margin: "-40px 0px" }}
                transition={{ staggerChildren: 0.2 }}>
                <div className="mb-3 text-center px-1 md:hidden">
                  <h3 className="text-lg sm:text-xl font-semibold">{project.title}</h3>
                  <p className="text-sm sm:text-base mt-1 text-gray-300">{project.description}</p>
                </div>
                <motion.div className="group relative rounded-lg w-full" variants={itemVariants}>
                  <div className="relative w-full aspect-video md:aspect-[5/3] rounded-lg overflow-hidden">
                    <Image src={project.image} alt={project.title} fill
                      sizes="(max-width: 768px) calc(100vw - 32px), 896px"
                      className="object-cover object-center rounded-lg md:group-hover:brightness-75 md:group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-black/20 rounded-lg pointer-events-none md:hidden" />
                  </div>
                  <div className="hidden md:block absolute top-6 left-6 transition-transform duration-300 group-hover:translate-y-4">
                    <h3 className={`text-3xl md:text-4xl lg:text-5xl font-bold group-hover:text-5xl lg:group-hover:text-6xl transition-all duration-300 ${blackText ? "text-black" : "text-white"}`}>
                      {project.title}
                    </h3>
                    <p className={`text-xl md:text-2xl mt-1 group-hover:text-2xl md:group-hover:text-3xl transition-all duration-300 ${blackText ? "text-black" : "text-gray-300"}`}>
                      {project.description}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-3 md:mt-0">
                    <div className="flex-1 md:flex-none md:absolute md:bottom-6 md:left-6 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100 transition-opacity">
                      <a href={project.url} target="_blank" rel="noopener noreferrer"
                        aria-label={`Learn more about ${project.title}`}
                        className={`${linkClass} w-full px-4 py-2.5 text-sm md:px-6 md:py-3 md:text-xl`}>
                        Learn More <span aria-hidden="true">→</span>
                      </a>
                    </div>
                    <div className="flex gap-2 shrink-0 md:absolute md:bottom-6 md:right-6 md:gap-4">
                      {project.techIcons.map((icon, index) => (
                        <div key={icon.name} className={`${index >= 3 ? "hidden md:block" : ""} md:translate-y-10 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100 transition-all duration-500`}>
                          <Image src={icon.src} alt={icon.name} width={40} height={40} className="w-7 h-7 md:w-10 md:h-10 object-contain" />
                        </div>
                      ))}
                    </div>
                  </div>
                  <motion.span className="hidden md:block absolute h-1 bg-white left-1/2 -translate-x-1/2 -bottom-3"
                    initial={{ width: 0 }} whileInView={{ width: "100%" }} viewport={{ once: true, amount: 0.8 }} transition={{ duration: 1, ease: "easeInOut" }} />
                </motion.div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
