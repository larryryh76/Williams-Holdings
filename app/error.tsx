"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <section className="light-atmosphere relative isolate flex min-h-[78svh] items-center overflow-hidden pb-16 pt-[120px] lg:pt-[150px]">
      <div className="grain-overlay" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-40 top-1/2 h-[38rem] w-[38rem] -translate-y-1/2 rounded-full border border-forest-950/[0.07]"
        aria-hidden="true"
      />

      <div className="page-shell relative z-[2]">
        <div className="max-w-2xl">
          <Eyebrow>Something went wrong</Eyebrow>
          <h1 className="mt-7 text-[clamp(2.6rem,5.6vw,5rem)] font-medium leading-[0.98] tracking-[-0.045em] text-forest-950">
            We hit an unexpected{" "}
            <span className="serif-accent text-forest-700">snag.</span>
          </h1>
          <p className="mt-6 max-w-md text-[15px] leading-[1.8] text-ink-soft sm:text-base">
            This page could not be displayed. You can try again, or return to the
            homepage and continue from there.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button onClick={reset} withArrow={false}>
              Try again
            </Button>
            <Button href="/" variant="outline">
              Back to home
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
