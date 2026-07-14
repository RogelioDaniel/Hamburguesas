"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: string[];
  reverse?: boolean;
  className?: string;
  separator?: string;
}

export function Marquee({ items, reverse, className, separator = "✦" }: MarqueeProps) {
  const doubled = [...items, ...items];
  return (
    <div
      className={cn(
        "relative flex w-full overflow-hidden",
        className
      )}
      aria-hidden="false"
    >
      <div
        className={cn(
          "flex shrink-0 items-center gap-6 pr-6",
          reverse ? "animate-marquee-rev" : "animate-marquee"
        )}
      >
        {doubled.map((item, i) => (
          <React.Fragment key={i}>
            <span className="whitespace-nowrap text-sm font-medium uppercase tracking-[0.2em]">
              {item}
            </span>
            <span className="text-oro/60 text-xs" aria-hidden>
              {separator}
            </span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
