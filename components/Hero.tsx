"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { SITE_CONFIG } from "@/lib/site";

type HeroProps = {
  headingAs?: "h1" | "h2";
};

const Hero = ({ headingAs = "h1" }: HeroProps) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!dropdownOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [dropdownOpen]);

  const HeadingTag = headingAs;

  return (
    <section className="bg-black px-4 py-8 md:px-6 md:py-16">
      <div className="origin-top scale-100 transform md:scale-110">
        <div className="mx-2 md:mx-0">
          <div className="relative mx-auto w-full max-w-3xl">
            {/* Shiny + glowing border wrapper */}
            <div className="shine-border rounded-2xl">
              {/* Inner card */}
              <div className="shine-border-inner relative rounded-2xl border border-zinc-800 bg-black p-4 md:p-6">
                {/* Mobile Social Dropdown */}
                <div
                  ref={dropdownRef}
                  className="dropdown-container absolute right-4 top-4 md:hidden"
                >
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((open) => !open)}
                    className="touch-manipulation rounded-lg bg-zinc-800 px-3 py-2 text-white transition-all hover:bg-zinc-700"
                    aria-label="Social media links"
                    aria-expanded={dropdownOpen}
                    aria-controls="hero-social-menu"
                  >
                    <svg
                      className="h-5 w-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                    >
                      <path d="M10 12a1.5 1.5 0 0 1-1.06-.44L5.5 8.12a1 1 0 0 1 1.41-1.41L10 9.59l3.09-2.88a1 1 0 1 1 1.41 1.41l-3.44 3.44A1.5 1.5 0 0 1 10 12z" />
                    </svg>
                  </button>

                  {dropdownOpen ? (
                    <div
                      id="hero-social-menu"
                      className="absolute right-0 z-50 mt-2 flex origin-top-right flex-col gap-2 overflow-hidden rounded-lg bg-zinc-800 p-2 shadow-lg"
                    >
                      <a
                        href={SITE_CONFIG.socials.github}
                        className="flex touch-manipulation items-center justify-center rounded-md bg-zinc-700 p-3 text-white transition-all hover:bg-zinc-600"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub Profile"
                        onClick={() => setDropdownOpen(false)}
                      >
                        <svg
                          className="h-6 w-6"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.77.6-3.36-1.35-3.36-1.35a2.65 2.65 0 0 0-1.1-1.46c-.9-.61.07-.6.07-.6a2.1 2.1 0 0 1 1.55 1.05 2.16 2.16 0 0 0 2.95.84 2.15 2.15 0 0 1 .64-1.35c-2.22-.25-4.56-1.11-4.56-4.93a3.86 3.86 0 0 1 1-2.67 3.6 3.6 0 0 1 .1-2.63s.84-.27 2.75 1.02a9.37 9.37 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02a3.6 3.6 0 0 1 .1 2.63 3.86 3.86 0 0 1 1 2.67c0 3.83-2.34 4.68-4.57 4.93a2.41 2.41 0 0 1 .69 1.87v2.78c0 .26.18.58.69.48A10 10 0 0 0 12 2z" />
                        </svg>
                      </a>
                      <a
                        href={SITE_CONFIG.socials.linkedin}
                        className="flex touch-manipulation items-center justify-center rounded-md bg-zinc-700 p-3 text-white transition-all hover:bg-zinc-600"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn Profile"
                        onClick={() => setDropdownOpen(false)}
                      >
                        <div className="relative h-6 w-6">
                          <Image
                            src="/Linkedin.webp"
                            alt=""
                            fill
                            sizes="24px"
                            style={{ objectFit: "contain" }}
                            aria-hidden="true"
                          />
                        </div>
                      </a>
                    </div>
                  ) : null}
                </div>

                {/* Desktop Social Icons */}
                <div className="absolute right-6 top-3 hidden gap-3 md:flex">
                  <a
                    href={SITE_CONFIG.socials.github}
                    className="rounded-lg bg-zinc-800 p-2 text-white transition-all hover:bg-zinc-700"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Profile"
                  >
                    <svg
                      className="h-5 w-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.77.6-3.36-1.35-3.36-1.35a2.65 2.65 0 0 0-1.1-1.46c-.9-.61.07-.6.07-.6a2.1 2.1 0 0 1 1.55 1.05 2.16 2.16 0 0 0 2.95.84 2.15 2.15 0 0 1 .64-1.35c-2.22-.25-4.56-1.11-4.56-4.93a3.86 3.86 0 0 1 1-2.67 3.6 3.6 0 0 1 .1-2.63s.84-.27 2.75 1.02a9.37 9.37 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02a3.6 3.6 0 0 1 .1 2.63 3.86 3.86 0 0 1 1 2.67c0 3.83-2.34 4.68-4.57 4.93a2.41 2.41 0 0 1 .69 1.87v2.78c0 .26.18.58.69.48A10 10 0 0 0 12 2z" />
                    </svg>
                  </a>
                  <a
                    href={SITE_CONFIG.socials.linkedin}
                    className="rounded-lg bg-zinc-800 p-2 text-white transition-all hover:bg-zinc-700"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn Profile"
                  >
                    <div className="relative h-5 w-5">
                      <Image
                        src="/Linkedin.webp"
                        alt=""
                        fill
                        sizes="20px"
                        style={{ objectFit: "contain" }}
                        aria-hidden="true"
                      />
                    </div>
                  </a>
                </div>

                {/* Content */}
                <div className="flex flex-col gap-3 pr-12 md:pr-0">
                  <HeadingTag className="text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-5xl">
                    {SITE_CONFIG.name}
                  </HeadingTag>
                  <div className="flex items-start text-base font-semibold text-zinc-400 sm:items-center sm:text-lg">
                    <svg
                      className="mr-2 mt-0.5 h-5 w-5 flex-shrink-0 sm:mt-0"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
                    </svg>
                    <span className="leading-normal">{SITE_CONFIG.location}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                    {SITE_CONFIG.heroBio}
                  </p>
                </div>
              </div>
            </div>
            {/* end shiny + glowing wrapper */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
