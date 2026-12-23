"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Unhandled application error:", error);
  }, [error]);

  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-black px-6 py-24 text-white">
      <div className="mx-auto max-w-xl rounded-2xl border border-zinc-800 bg-zinc-950/80 p-8 text-center sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-400">
          Something went wrong
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Unexpected error
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
          An unexpected error occurred while loading this page. You can try
          again or return to the homepage.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-white px-6 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-zinc-200 sm:w-auto"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 sm:w-auto"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
