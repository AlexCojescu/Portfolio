import React from "react";
import Image from "next/image";

type CredentialCardProps = {
  imgSrc: string;
  imgAlt: string;
  title: string;
  subtitle?: string;
  org: string;
  issued: string;
  linkText: string;
  linkUrl: string;
};

const CredentialCard = ({
  imgSrc,
  imgAlt,
  title,
  subtitle,
  org,
  issued,
  linkText,
  linkUrl,
}: CredentialCardProps) => {
  const isMailto = linkUrl.startsWith("mailto:");

  return (
    <article className="flex flex-col items-start gap-4 rounded-2xl border border-zinc-800/80 bg-zinc-950/70 p-5 sm:flex-row sm:gap-6">
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900 md:h-24 md:w-24">
        <Image
          src={imgSrc}
          alt={imgAlt}
          fill
          sizes="(max-width: 768px) 80px, 96px"
          className="object-cover"
        />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="text-lg font-bold text-white sm:text-xl">{title}</h3>
        {subtitle ? (
          <p className="mt-0.5 text-sm font-medium text-zinc-200 sm:text-base">
            {subtitle}
          </p>
        ) : null}
        <p className="mt-1 text-sm text-zinc-300 sm:text-base">{org}</p>
        <p className="mt-2 text-xs text-zinc-400 sm:text-sm">
          Issued {issued} &bull;{" "}
          <a
            href={linkUrl}
            target={isMailto ? undefined : "_blank"}
            rel={isMailto ? undefined : "noopener noreferrer"}
            className="font-medium text-sky-400 underline decoration-sky-400/70 underline-offset-4 transition-colors hover:text-sky-300 hover:decoration-sky-300"
          >
            {linkText}
          </a>
        </p>
      </div>
    </article>
  );
};

const License = () => {
  return (
    <div className="bg-black px-4 pb-8 pt-12 text-white sm:px-6 md:pt-16 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <header className="mb-12 text-center md:mb-16">
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Qualifications &amp; Credentials
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-zinc-300 sm:text-base">
            Industry engineering roles, verified machine learning
            certifications, and specialized university coursework.
          </p>
        </header>

        {/* Engineering & Verified Certificates */}
        <section
          aria-labelledby="credentials-heading"
          className="mb-14 md:mb-20"
        >
          <div className="mb-8 flex justify-center md:justify-start">
            <h2
              id="credentials-heading"
              className="relative inline-block pb-2.5 text-2xl font-bold text-white sm:text-3xl"
            >
              Verified Credentials &amp; Roles
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-1 w-full bg-white"
              />
            </h2>
          </div>

          <div className="space-y-5">
            <CredentialCard
              imgSrc="/TechLiberate.jpg"
              imgAlt="TechLiberate company logo"
              title="Software Engineer"
              subtitle="Backend Software Implementor"
              org="AI Consultant Firm, TechLiberate.com"
              issued="Nov 2025"
              linkText="alexandru@techliberate.com"
              linkUrl="mailto:alexandru@techliberate.com"
            />
            <CredentialCard
              imgSrc="/Certificate1.jpg"
              imgAlt="DeepLearning.AI and Stanford University Machine Learning Specialization certificate"
              title="Machine Learning Specialization"
              org="DeepLearning.AI, Stanford University"
              issued="Jan 2025"
              linkText="View Certificate"
              linkUrl="https://coursera.org/share/1294a9bf9c79fb5dce7b99cbcf1c5ae9"
            />
            <CredentialCard
              imgSrc="/Icon2.png"
              imgAlt="edX and Harvard College verified certificate icon"
              title="edX Verified Certificate for Machine Learning and AI with Python"
              org="edX, Harvard College"
              issued="March 2025"
              linkText="View Certificate"
              linkUrl="https://courses.edx.org/certificates/4d80002fa63d4ae689f90391098faa0a"
            />
          </div>
        </section>

        {/* Courses Section */}
        <section aria-labelledby="courses-heading">
          <div className="mb-8 flex justify-center md:justify-start">
            <h2
              id="courses-heading"
              className="relative inline-block pb-2.5 text-2xl font-bold text-white sm:text-3xl"
            >
              Specialization Courses
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-1 w-full bg-white"
              />
            </h2>
          </div>

          <div className="space-y-5">
            <CredentialCard
              imgSrc="/DLIcon.png"
              imgAlt="DeepLearning.AI course emblem"
              title="Supervised Machine Learning: Regression and Classification"
              org="DeepLearning.AI, Stanford University"
              issued="Dec 2024"
              linkText="View Certificate"
              linkUrl="https://coursera.org/share/1294a9bf9c79fb5dce7b99cbcf1c5ae9"
            />
            <CredentialCard
              imgSrc="/DLIcon.png"
              imgAlt="DeepLearning.AI course emblem"
              title="Advanced Learning Algorithms"
              org="DeepLearning.AI, Stanford University"
              issued="Jan 2025"
              linkText="View Certificate"
              linkUrl="https://coursera.org/share/1294a9bf9c79fb5dce7b99cbcf1c5ae9"
            />
            <CredentialCard
              imgSrc="/DLIcon.png"
              imgAlt="DeepLearning.AI course emblem"
              title="Unsupervised Learning, Recommenders, Reinforcement Learning"
              org="DeepLearning.AI, Stanford University"
              issued="Jan 2025"
              linkText="View Certificate"
              linkUrl="https://coursera.org/share/1294a9bf9c79fb5dce7b99cbcf1c5ae9"
            />
          </div>
        </section>
      </div>
    </div>
  );
};

export default License;
