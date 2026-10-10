"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4 pt-20">
      <div className="max-w-md text-center">
        <h1 className="font-display text-4xl font-black uppercase tracking-tight text-foreground">
          This page didn&rsquo;t load
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="subscribe-cut inline-flex items-center justify-center bg-primary px-7 py-3 text-xs font-bold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary-strong"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center border border-input bg-background px-6 py-3 text-xs font-bold uppercase tracking-wider text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}
