"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { cn } from "@/lib/utils";

const GlobeCanvas = dynamic(() => import("./GlobeCanvas"), {
  ssr: false,
});

type GlobeProps = {
  className?: string;
  imageClassName?: string;
};

const emptySubscribe = () => () => {};

function subscribeToReducedMotion(callback: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerReducedMotion() {
  return false;
}

export function Globe({ className, imageClassName }: GlobeProps) {
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const reduceMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotion,
    getServerReducedMotion,
  );

  const showCanvas = mounted && !reduceMotion && !failed;

  return (
    <div className={cn("relative aspect-square", className)}>
      <div
        className="absolute inset-0 transition-opacity duration-[1400ms] ease-out-expo"
        style={{ opacity: showCanvas && ready ? 0 : 1 }}
      >
        <Image
          src="/brand/globe-static.png"
          alt="Stylised globe with Europe, Africa and the Middle East visible, drawn in forest green, charcoal and sage."
          fill
          sizes="(max-width: 1024px) 92vw, 58vw"
          className={cn("object-contain", imageClassName)}
        />
      </div>

      {showCanvas ? (
        <div
          className={cn(
            "absolute inset-0 transition-opacity duration-1000 ease-out-expo",
            ready ? "opacity-100" : "opacity-0",
          )}
        >
          <GlobeCanvas
            onReady={() => setReady(true)}
            onError={() => setFailed(true)}
          />
        </div>
      ) : null}

      <span className="sr-only" aria-live="polite">
        {showCanvas && ready
          ? "An interactive, slowly rotating globe is displayed."
          : "A static illustration of the Williams Holdings globe is displayed."}
      </span>
    </div>
  );
}
