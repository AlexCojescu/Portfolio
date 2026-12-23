import Link from "next/link";
import React from "react";
import { SITE_CONFIG } from "@/lib/site";

const Footer = () => {
  return (
    <footer className="border-t border-zinc-900 bg-black py-10 text-white">
      <div className="padding-container max-container flex flex-col gap-8">
        <div className="flex flex-col justify-between gap-8 sm:flex-row">
          <FooterColumn title="Navigation">
            <Link
              href="/about"
              className="inline-flex min-h-[36px] items-center transition-colors hover:text-white"
            >
              About
            </Link>
            <Link
              href="/projects"
              className="inline-flex min-h-[36px] items-center transition-colors hover:text-white"
            >
              Projects
            </Link>
            <Link
              href="/qualifications"
              className="inline-flex min-h-[36px] items-center transition-colors hover:text-white"
            >
              Qualifications
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[36px] items-center transition-colors hover:text-white"
            >
              Contact
            </Link>
          </FooterColumn>

          <FooterColumn title="Connect">
            <Link
              href="/contact"
              className="inline-flex min-h-[36px] items-center font-medium text-teal-400 transition-colors hover:text-teal-300"
            >
              Send a message &rarr;
            </Link>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-flex min-h-[36px] items-center transition-colors hover:text-white"
            >
              {SITE_CONFIG.email}
            </a>
            <div className="flex items-center gap-4 pt-1">
              <a
                href={SITE_CONFIG.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center transition-colors hover:text-white"
              >
                GitHub
              </a>
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center transition-colors hover:text-white"
              >
                LinkedIn
              </a>
            </div>
          </FooterColumn>
        </div>

        <p className="text-center text-sm text-zinc-400">
          &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
};

type FooterColumnProps = {
  title: string;
  children: React.ReactNode;
};

const FooterColumn = ({ title, children }: FooterColumnProps) => {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-base font-semibold text-white">{title}</h2>
      <div className="flex flex-col gap-1 text-sm text-zinc-300">
        {children}
      </div>
    </div>
  );
};

export default Footer;
