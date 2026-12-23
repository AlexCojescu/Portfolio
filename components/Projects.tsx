"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FaGithub } from "react-icons/fa";
import { PiCopyBold } from "react-icons/pi";
import {
  HiAcademicCap,
  HiOutlineBeaker,
  HiOutlineChartBar,
  HiOutlineCodeBracket,
  HiOutlineCommandLine,
  HiOutlineCpuChip,
  HiOutlineCurrencyDollar,
  HiOutlineDocumentMagnifyingGlass,
  HiOutlineLightBulb,
  HiOutlineRocketLaunch,
  HiOutlineServerStack,
  HiOutlineShoppingCart,
  HiOutlineUserGroup,
} from "react-icons/hi2";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const PREVIEW_LIMIT = 9;
const FADE_START_INDEX = 6;
const MOBILE_FADE_START_INDEX = 4;

type ProjectCardsProps = {
  limit?: number;
  showLearnMore?: boolean;
  headingAs?: "h1" | "h2";
};

type Project = {
  id: string;
  title: string;
  href?: string;
  desc: string;
  longDesc: string;
  metadata: string;
  icons: { Icon: React.ComponentType<{ className?: string }>; label: string }[];
};

const projects: Project[] = [
  {
    id: "programmatic",
    title: "Programmatic: Production Consumer Web Platform",
    href: "https://www.programmaticit.com/",
    desc: "Performance-optimized Next.js consumer platform with integrated AI support, lead collection pipelines, and CDN-delivered image assets.",
    longDesc:
      "Designed and deployed a consumer storefront leveraging Next.js SSR for near-instant page loads and SEO accessibility. Managed an asset transformation pipeline integrating ImageKit and BunnyCDN for real-time image compression, minimizing bandwidth costs and client-side rendering blockages.",
    metadata: "Next.js • React • Clerk • Inngest • BunnyCDN • OpenAI",
    icons: [{ Icon: HiOutlineServerStack, label: "Platform" }],
  },
  {
    id: "vette-clothing",
    title: "Vette Clothing: Multi-Vendor E-Commerce Platform",
    href: "https://www.vetteclothing.com/",
    desc: "Full-stack marketplace on Next.js 16 and PostgreSQL with Stripe payments, role-based admin panels, a RAG chatbot, and Inngest worker automation.",
    longDesc:
      "Production-ready multi-vendor marketplace using Next.js 16 App Router, React 19, and serverless Neon PostgreSQL with Redux Toolkit state management. Orchestrated Inngest event-driven workflows for Clerk webhook sync, integrated Stripe with webhook signature validation and dynamic tax/coupon logic, and deployed a RAG-based AI support chatbot via Vercel AI SDK and gpt-4o-mini.",
    metadata: "Next.js 16 • React 19 • Prisma • Stripe • Inngest • RAG",
    icons: [{ Icon: HiOutlineShoppingCart, label: "E-Commerce" }],
  },
  {
    id: "open-semantic-search",
    title: "Open Semantic Search: Document Intelligence",
    href: "https://github.com/AlexCojescu/Enterprise-Semantic-Search-NLP-Knowledge-Graph-Platform",
    desc: "Dockerized semantic search engine and NLP pipeline with OCR, entity extraction, and relational knowledge graphs from unstructured documents.",
    longDesc:
      "Configured a scalable ETL pipeline using Celery and RabbitMQ for async document processing via Tika and Tesseract OCR. Leveraged spaCy NER to populate a Neo4j graph database for interactive knowledge graph querying. Containerized the full microservice ecosystem (Solr, Django, Celery, Neo4j) via Docker Compose for reproducible CI/CD deployments.",
    metadata: "Django • Solr • spaCy • Neo4j • Celery • Docker",
    icons: [{ Icon: HiOutlineDocumentMagnifyingGlass, label: "NLP" }],
  },
  {
    id: "deepeyes",
    title: "DeepEyes: Multimodal VLM Reinforcement Learning",
    href: "https://github.com/AlexCojescu/Incentivizing-Thinking-with-Images-Reinforcement-Learning",
    desc: "Open-weight RL framework for Vision-Language Models that incentivizes step-by-step visual reasoning using PPO, GRPO, and Reinforce++.",
    longDesc:
      "An advanced RL training pipeline for VLMs that eliminates interaction collapse and enhances visual grounding. Co-designed end-to-end PPO/GRPO workflows, scaled Ray and vLLM serving across 32+ GPU clusters, and built custom RL environments (image_zoom_in_tool, visual search) subclassing Verl's ToolBase to feed visual coordinates back into the model's observation space.",
    metadata: "PyTorch • VeRL • Ray • vLLM • Qwen-2.5-VL",
    icons: [{ Icon: HiOutlineRocketLaunch, label: "RL" }],
  },
  {
    id: "bssi",
    title: "Basket Strategic Solana Index (BSSI)",
    desc: "A tokenized Solana index fund featuring automated portfolio rebalancing, DAO governance, and performance-based dividends.",
    longDesc:
      "BSSI operates as a decentralized 'mutual fund' for the Solana ecosystem, providing automated exposure to a diversified portfolio of top Pump.fun memecoins (30%), blue-chip ecosystem tokens (30%), and community-voted assets (20%). The protocol utilizes a custom engine for weekly rebalancing via Jupiter, real-time NAV tracking, and a self-funding dividend mechanism that distributes 25-35% of profits to holders whenever the portfolio grows.",
    metadata: "Solana • DeFi • Index Fund • DAO",
    icons: [{ Icon: HiOutlineCurrencyDollar, label: "Finance" }],
  },
  {
    id: "bi-pipeline",
    title: "Automated Business Intelligence Pipeline",
    href: "https://github.com/AlexCojescu/Automotive-Lead-Vertical-",
    desc: "Automated workflow for business prospecting—web scraping, data enrichment, CRM sync, and personalized analytics-ready datasets.",
    longDesc:
      "End-to-end lead ingestion, enrichment with third‑party APIs, scoring, and scheduled sync into CRM and reporting. Designed for low ops and clear monitoring.",
    metadata: "Automation • Data pipelines • CRM",
    icons: [{ Icon: PiCopyBold, label: "Pipeline" }],
  },
  {
    id: "healthcare-dashboard",
    title: "Patient Healthcare Analytics Dashboard",
    href: "https://github.com/AlexCojescu/Patient-Healthcare-Analytics-Dashboard-Plotly-Dash-Pandas-Interactive-Billing-Admission-Insights",
    desc: "Interactive medical dashboard processing 55,000+ clinical records with billing insights, admission metrics, and demographic distribution.",
    longDesc:
      "Built a reactive data visualization portal using Plotly Dash to display trends and patient admission metrics across 55,000+ records. Optimized Pandas grouping, filtering, and sorting for real-time performance on complex joins, styled with Dash Bootstrap Components for responsive grid alignment.",
    metadata: "Python • Plotly Dash • Pandas • Plotly Express",
    icons: [{ Icon: HiOutlineChartBar, label: "Analytics" }],
  },
  {
    id: "f1-model",
    title: "F1 Prediction Model",
    href: "https://github.com/AlexCojescu/F1-Prediction-Main-Model",
    desc: "ML-driven predictive engine for F1 races, using ensemble learning and timeseries analysis. Monaco GP 2025: within 5% accuracy.",
    longDesc:
      "Combines weather, track history, driver form, and telemetry-derived features. Uses stacked ensembles and calibrated probabilities for win and podium likelihoods.",
    metadata: "ML • Sports analytics • Ensembles",
    icons: [{ Icon: HiAcademicCap, label: "Research" }],
  },
  {
    id: "chatbot",
    title: "Cultural & Language Tutor Chatbot",
    href: "https://github.com/AlexCojescu/AI-Chatbot",
    desc: "GPT-4.0-powered multilingual chatbot for language learning. NLU, reinforcement learning, and multimodal input; 60% error reduction.",
    longDesc:
      "Focuses on cultural nuance, idioms, and real-world dialogue. Includes adaptive difficulty, spaced repetition–style loops, and evaluation-driven improvements.",
    metadata: "LLMs • RL • Multilingual",
    icons: [{ Icon: HiOutlineUserGroup, label: "Team" }],
  },
  {
    id: "mario-rl",
    title: "MarioRL: Deep RL for Automated Gameplay",
    href: "https://github.com/AlexCojescu/MarioRL",
    desc: "DQN and PPO agents trained to play Super Mario Bros directly from raw pixel data with custom reward shaping and environment wrappers.",
    longDesc:
      "Implements Deep Q-Networks and Proximal Policy Optimization in PyTorch with custom wrapper classes for frame skipping, resizing, and grayscale conversion. Formulated tuned reward functions penalizing deaths and stagnation while rewarding rightward velocity and level progress to maximize training convergence.",
    metadata: "Python • PyTorch • OpenAI Gym • Stable Baselines3",
    icons: [{ Icon: HiOutlineCpuChip, label: "DRL" }],
  },
  {
    id: "esrgan",
    title: "Image Upscaling using ESRGAN",
    href: "https://github.com/AlexCojescu/ImageUpscale",
    desc: "Super-res GAN for ultra-high-fidelity image restoration. Achieved clear medical imaging results with robust benchmarking.",
    longDesc:
      "Implements ESRGAN variants tuned for sharp edges and minimal artifacts. Benchmarked with PSNR/SSIM and domain-specific metrics on medical imagery.",
    metadata: "ESRGAN • Super-resolution • Imaging",
    icons: [{ Icon: HiAcademicCap, label: "Research" }],
  },
  {
    id: "autoresearch-os",
    title: "Autoresearch-OS-Py: Local LLM Pretraining Loop",
    href: "https://github.com/AlexCojescu/Autoresearch-OS-Py",
    desc: "Autonomous ML-Ops runner for rapid 5-minute pretraining experiments on a lightweight PyTorch GPT architecture, optimized for local hardware.",
    longDesc:
      "Built an automated research harness for continuous hyperparameter optimization—learning rate schedules, attention heads, and context window size—on transformer architectures. Integrated Apple Silicon (MPS) and CPU execution backends for low-latency training iteration feedback loops on local setups.",
    metadata: "Python • PyTorch • MPS/CPU • NumPy",
    icons: [{ Icon: HiOutlineBeaker, label: "Research" }],
  },
  {
    id: "deepfake",
    title: "Python Realistic Deepfake",
    href: "https://github.com/AlexCojescu/DeepFakePythonV1",
    desc: "Advanced deepfake generator with custom GANs and image-to-image translation for authentic, flexible video synthesis.",
    longDesc:
      "Built with custom GAN architectures and fine-grained controls for identity, style, and expression. Includes safety tooling, dataset pipelines, and experiment tracking.",
    metadata: "GANs • Computer vision • Safety",
    icons: [{ Icon: FaGithub, label: "Code" }],
  },
  {
    id: "time-series",
    title: "Time Series Optimization Engine",
    href: "https://github.com/AlexCojescu/time-series-optimization-engine",
    desc: "Custom high-performance time series analytics and forecasting with Python, offering sub-second predictions on market or ops data.",
    longDesc:
      "This engine is optimized for streaming workloads, supports pluggable forecasting models (Prophet, ARIMA, deep nets), and integrates with queues and dashboards. It focuses on latency, observability, and flexible feature engineering.",
    metadata: "Python • Time series • Low-latency",
    icons: [{ Icon: HiOutlineLightBulb, label: "Innovation" }],
  },
  {
    id: "hermes-md",
    title: "Hermes-MD: AI Coding Agent System Prompts",
    href: "https://github.com/AlexCojescu/Hermes-MD",
    desc: "Battle-tested prompting specifications, framework-agnostic system files, and reusable automation rules for agentic code generation.",
    longDesc:
      "Created structured instruction templates that prevent agent hallucination, optimize token usage (~700 tokens), and enhance code quality. Formalized workflow patterns adopted across multi-developer setups to streamline interactive agentic code generation with Claude Code, Cursor, and Hermes agent guidelines.",
    metadata: "Markdown • System Instructions • Agent Guidelines",
    icons: [{ Icon: HiOutlineLightBulb, label: "AI Tools" }],
  },
  {
    id: "cpp-data-structures",
    title: "C++ Data Structures & Memory Telemetry",
    href: "https://github.com/AlexCojescu/c-data-structures-and-memory-telemetry",
    desc: "Bare-metal implementations of linked lists, chaining hash tables, and matrix manipulators focused on pointer geometry and cache efficiency.",
    longDesc:
      "Designed a C++ chaining hash table with dynamic bucket allocations, custom hashing functions, and optimal average O(1) searches. Authored a pointer-based C/C++ matrix library performing bracketless multi-pointer matrix multiplication with explicit type-casting to verify little-endian memory layouts.",
    metadata: "C++ • C • G++ • Hash Tables • Linked Lists",
    icons: [{ Icon: HiOutlineCodeBracket, label: "Low-level" }],
  },
  {
    id: "c-memory-pointers",
    title: "C Pointer Mechanics & Memory Isolation",
    href: "https://github.com/AlexCojescu/c-memory-management-and-pointers",
    desc: "Deep investigation into C memory architecture—pointer arithmetic, dynamic allocation, reference passing, and debugging under LLDB/GDB.",
    longDesc:
      "Wrote secure C programs avoiding buffer overflows with custom string concatenation and dynamic array partitioners using explicit pointer offset arithmetic. Debugged and resolved memory leaks, wild pointers, and segmentation faults utilizing LLDB, GDB, and Valgrind.",
    metadata: "C • GCC • LLDB • GDB • Valgrind",
    icons: [{ Icon: HiOutlineCommandLine, label: "Systems" }],
  },
  {
    id: "mips-assembly",
    title: "MIPS-32 Assembly & Stack Geometry Suite",
    href: "https://github.com/AlexCojescu/mips-procedure-calls-and-stack-geometry",
    desc: "Low-level suite demonstrating MIPS-32 stack frame allocation, register preservation across deep recursions, and machine instruction encoding.",
    longDesc:
      "Developed complex recursive algorithms (tree recursion, selection sort) directly in MIPS assembly, manually managing stack frame allocations ($sp), return addresses ($ra), and register states. Translated MIPS instruction sets into machine language binary across R-type, I-type, and J-type templates.",
    metadata: "MIPS-32 Assembly • MARS Simulator",
    icons: [{ Icon: HiOutlineCommandLine, label: "Assembly" }],
  },
];

const projectImages = [
  "/Programmatic-project.png",
  "/vette-project.png",
  "/semantic-project.png",
  "/deepeyes-project.png",
  "/bssi.png",
  "/LeadGenWorkflow.png",
  "/Medical-project.png",
  "/F1ML.png",
  "/ChatbotChallenges.jpg",
  "/mario-rl.png",
  "/ImageUpscale.jpg",
  "/autoresearch-os.png",
  "/DeepFake.png",
  "/TimeOptimization.png",
  "/hermes-md.png",
  "/cpp-data-structures.png",
  "/c-memory-pointers.png",
  "/mips-assembly.png",
];

const useOutsideClick = (callback: () => void) => {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        callback();
      }
    };

    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [callback]);

  return ref;
};

const getPreviewFadeClass = (
  idx: number,
  showLearnMore: boolean,
  limit: number | undefined,
  fadeStart: number,
  variant: "desktop" | "mobile"
) => {
  if (!showLearnMore || limit !== PREVIEW_LIMIT || idx < fadeStart) {
    return "";
  }

  const infix = variant === "mobile" ? "-mobile" : "";
  if (idx === fadeStart) return `project-preview-fade${infix}-soft`;
  if (idx === fadeStart + 1) return `project-preview-fade${infix}-medium`;
  return `project-preview-fade${infix}-strong`;
};

const getPreviewItemClass = (
  idx: number,
  fadeClass: string,
  isPreview: boolean
) =>
  cn(
    fadeClass,
    isPreview && idx >= MOBILE_FADE_START_INDEX + 2 && "max-xl:hidden"
  );

const ProjectMediaLink = ({
  href,
  className,
  children,
}: {
  href?: string;
  className?: string;
  children: React.ReactNode;
}) => {
  if (!href) {
    return <div className={className}>{children}</div>;
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(event) => event.stopPropagation()}
      className={cn("block", className)}
    >
      {children}
    </a>
  );
};

export default function ProjectCards({
  limit,
  showLearnMore = false,
  headingAs = "h2",
}: ProjectCardsProps) {
  const visibleProjects = limit ? projects.slice(0, limit) : projects;
  const isPreview = showLearnMore && limit === PREVIEW_LIMIT;
  const [current, setCurrent] = useState<(typeof projects)[number] | null>(
    null
  );

  const ref = useOutsideClick(() => setCurrent(null));

  useEffect(() => {
    if (!current) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setCurrent(null);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [current]);

  const getImageFor = (p: (typeof projects)[number]) => {
    const idx = projects.findIndex((x) => x.id === p.id);
    return projectImages[idx] ?? projectImages[0];
  };

  const HeadingTag = headingAs;
  const CardTitleMotion = headingAs === "h1" ? motion.h2 : motion.h3;

  return (
    <section className="relative min-h-screen bg-black px-4 py-16 sm:px-6 md:px-10 lg:px-16">
      {/* Blur overlay */}
      <AnimatePresence>
        {current ? (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none fixed inset-0 z-30 bg-black/45 backdrop-blur-xl"
          />
        ) : null}
      </AnimatePresence>

      {/* Expanded card */}
      <AnimatePresence>
        {current ? (
          <div className="fixed inset-0 z-40 flex items-center justify-center px-4">
            <motion.div
              ref={ref}
              role="dialog"
              aria-modal="true"
              aria-labelledby="expanded-project-title"
              layoutId={`project-card-${current.id}`}
              className="flex max-h-[80vh] w-full max-w-xl flex-col items-start gap-4 overflow-hidden rounded-3xl border border-neutral-800/80 bg-gradient-to-b from-neutral-950 via-neutral-900 to-black p-4 shadow-[0_30px_80px_rgba(0,0,0,0.9)] sm:p-5"
            >
              <div className="flex w-full items-start gap-3 sm:gap-4">
                <ProjectMediaLink
                  href={current.href}
                  className={cn(
                    "shrink-0 rounded-xl",
                    current.href &&
                      "cursor-pointer ring-offset-2 ring-offset-neutral-950 transition hover:ring-2 hover:ring-indigo-400/70"
                  )}
                >
                  <motion.div
                    layoutId={`project-image-${current.id}`}
                    className="relative h-16 w-24 overflow-hidden rounded-xl border border-neutral-700/70 bg-neutral-900 sm:h-20 sm:w-28"
                  >
                    <Image
                      src={getImageFor(current)}
                      alt={current.title}
                      fill
                      className="object-cover"
                      sizes="160px"
                    />
                  </motion.div>
                </ProjectMediaLink>

                <div className="flex grow flex-col gap-1">
                  <ProjectMediaLink href={current.href}>
                    <CardTitleMotion
                      id="expanded-project-title"
                      layoutId={`project-title-${current.id}`}
                      className={cn(
                        "text-base font-semibold text-white sm:text-lg",
                        current.href &&
                          "cursor-pointer transition hover:text-indigo-200 hover:underline"
                      )}
                    >
                      {current.title}
                    </CardTitleMotion>
                  </ProjectMediaLink>
                  <motion.p
                    layoutId={`project-desc-${current.id}`}
                    className="text-xs text-neutral-300 sm:text-sm"
                  >
                    {current.desc}
                  </motion.p>
                  <motion.div
                    layoutId={`project-meta-${current.id}`}
                    className="text-[11px] text-neutral-400 sm:text-xs"
                  >
                    {current.metadata}
                  </motion.div>
                </div>

                <button
                  type="button"
                  onClick={() => setCurrent(null)}
                  className="ml-1 rounded-full bg-neutral-900/70 px-2.5 py-1 text-[11px] font-medium text-neutral-200 hover:bg-neutral-800"
                >
                  Close
                </button>
              </div>

              <motion.div
                layout
                initial={{ opacity: 0, filter: "blur(5px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, filter: "blur(3px)" }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="w-full overflow-y-auto pr-1 text-xs text-neutral-300 sm:text-sm"
              >
                {current.longDesc}
              </motion.div>

              <div className="mt-1 flex w-full flex-col gap-3 border-t border-neutral-800 pt-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap gap-2">
                  {current.icons.map(({ Icon, label }) => (
                    <div
                      key={label}
                      className="flex items-center gap-1.5 rounded-full bg-neutral-900/70 px-3 py-1 text-[11px] text-neutral-300 sm:text-xs"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
                <span className="text-[10px] text-neutral-400 sm:text-xs">
                  Tap outside to close
                </span>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>

      {/* Base content */}
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex flex-col gap-3 md:mb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <HeadingTag className="text-2xl font-semibold tracking-tight text-white sm:text-3xl md:text-4xl">
              Projects
            </HeadingTag>
            <p className="mt-2 max-w-xl text-xs text-neutral-400 sm:text-sm md:text-base">
              Systems, models, and tools built across AI, data, and automation.
            </p>
          </div>

          <p className="mt-1 text-right text-[10px] uppercase tracking-[0.18em] text-neutral-400 sm:text-xs md:mt-0">
            2019 &ndash; 2026
          </p>
        </header>

        <div className={cn("relative", isPreview && "pb-4")}>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-5 xl:grid-cols-3 xl:gap-6">
            {visibleProjects.map((proj, idx) => {
              const fadeClass = cn(
                getPreviewFadeClass(
                  idx,
                  showLearnMore,
                  limit,
                  MOBILE_FADE_START_INDEX,
                  "mobile"
                ),
                getPreviewFadeClass(
                  idx,
                  showLearnMore,
                  limit,
                  FADE_START_INDEX,
                  "desktop"
                )
              );

              const isFadedOut = isPreview && idx >= FADE_START_INDEX;

              return (
                <div
                  key={proj.id}
                  aria-hidden={isFadedOut ? true : undefined}
                  className={getPreviewItemClass(idx, fadeClass, isPreview)}
                >
                  <motion.article
                    layoutId={`project-card-${proj.id}`}
                    role="button"
                    tabIndex={isFadedOut ? -1 : 0}
                    onClick={() => setCurrent(proj)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setCurrent(proj);
                      }
                    }}
                    className="relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-neutral-800/80 bg-gradient-to-b from-neutral-900/80 via-neutral-900/60 to-black/80 p-3 shadow-[0_0_30px_rgba(0,0,0,0.8)] sm:rounded-3xl sm:p-4"
                  >
                    <div className="pointer-events-none absolute inset-x-6 top-0 h-20 translate-y-[-40%] rounded-full bg-gradient-to-b from-indigo-500/40 via-purple-500/10 to-transparent opacity-0 blur-3xl sm:inset-x-10 sm:h-24" />

                    <motion.div
                      layoutId={`project-image-${proj.id}`}
                      className="relative mb-2 h-24 w-full overflow-hidden rounded-xl border border-neutral-700/70 bg-neutral-900 sm:mb-3 sm:h-36 sm:rounded-2xl md:h-40"
                    >
                      <Image
                        src={getImageFor(proj)}
                        alt={proj.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1280px) 50vw, 400px"
                        priority={headingAs === "h1" && idx < 4}
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-70 mix-blend-multiply" />
                    </motion.div>

                    <div className="flex flex-1 flex-col">
                      <CardTitleMotion
                        layoutId={`project-title-${proj.id}`}
                        className="mb-1 line-clamp-2 text-[13px] font-semibold leading-snug text-white sm:text-base md:text-lg"
                      >
                        {proj.title}
                      </CardTitleMotion>
                      <motion.p
                        layoutId={`project-desc-${proj.id}`}
                        className="mb-2 line-clamp-3 text-[10px] leading-relaxed text-neutral-300 sm:mb-3 sm:line-clamp-none sm:text-xs md:text-sm"
                      >
                        {proj.desc}
                      </motion.p>

                      <div className="mt-auto flex items-center justify-between gap-1 pt-1">
                        <motion.div
                          layoutId={`project-meta-${proj.id}`}
                          className="flex gap-1.5 sm:gap-2"
                        >
                          {proj.icons.map(({ Icon, label }) => (
                            <span
                              key={label}
                              title={label}
                              aria-label={label}
                              className="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-900/60 text-neutral-300 ring-1 ring-neutral-700/60 sm:h-8 sm:w-8"
                            >
                              <Icon
                                className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                                aria-hidden="true"
                              />
                            </span>
                          ))}
                        </motion.div>
                        <span className="hidden text-[10px] text-neutral-400 sm:inline sm:text-xs">
                          Tap for details
                        </span>
                      </div>
                    </div>
                  </motion.article>
                </div>
              );
            })}
          </div>

          {isPreview ? (
            <>
              <div
                aria-hidden="true"
                className="projects-preview-fade-overlay pointer-events-none absolute inset-x-0 bottom-0 h-[34%] sm:h-[32%] xl:h-[56%]"
              />
              <div className="absolute inset-x-0 bottom-24 z-10 flex justify-center sm:bottom-28 md:bottom-32 xl:bottom-64">
                <Link
                  href="/projects"
                  className="text-xl font-semibold tracking-wide text-white transition hover:text-indigo-200 sm:text-2xl md:text-3xl xl:text-4xl"
                >
                  Learn More
                </Link>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </section>
  );
}
