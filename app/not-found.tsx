import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested page could not be found.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-black px-6 py-24 text-white">
      <div className="mx-auto max-w-xl rounded-2xl border border-zinc-800 bg-zinc-950/80 p-8 text-center sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-400">
          Error 404
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Head back to the portfolio or reach out directly.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-white px-6 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-zinc-200 sm:w-auto"
          >
            Back to Home
          </Link>
          <Link
            href="/projects"
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 sm:w-auto"
          >
            View Projects
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg border border-zinc-700 bg-transparent px-6 py-2.5 text-sm font-semibold text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white sm:w-auto"
          >
            Contact Me
          </Link>
        </div>
      </div>
    </section>
  );
}
