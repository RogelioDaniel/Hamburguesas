"use client";

import * as React from "react";

/**
 * Jelly SVG wave divider — organic curve between color blocks.
 * fill = color of the NEXT section (the one below the wave).
 */
export function JellyWave({
  position,
  fill,
  className = "",
}: {
  position: "top" | "bottom";
  fill: string;
  className?: string;
}) {
  const posClass = position === "top" ? "jelly-top" : "jelly-bottom";
  return (
    <svg
      className={`${posClass} ${className}`}
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0,0 L1440,0 L1440,40 C1200,75 960,5 720,40 C480,75 240,15 0,45 Z"
        fill={fill}
      />
    </svg>
  );
}

/**
 * Blob button — organic SVG shape with white stroke, like crav.
 */
export function BlobButton({
  children,
  href,
  onClick,
  variant = "red",
  className = "",
}: {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "red" | "mustard" | "ink" | "outline";
  className?: string;
}) {
  const fills: Record<string, string> = {
    red: "#F91814",
    mustard: "#FFD750",
    ink: "#1B1B1B",
    outline: "transparent",
  };
  const stroke: Record<string, string> = {
    red: "#FFFFFF",
    mustard: "#1B1B1B",
    ink: "#FFFFFF",
    outline: "#1B1B1B",
  };
  const text: Record<string, string> = {
    red: "#FFFFFF",
    mustard: "#1B1B1B",
    ink: "#FFFFFF",
    outline: "#1B1B1B",
  };
  const path =
    "M310.777 0.20434 C424.154 2.91791 540.733 50.9739 574.176 159.34 C606.479 264.014 533.962 365.999 442.064 425.623 C364.995 475.626 270.863 455.893 193.524 406.309 C93.8313 342.395 -27.3608 259.503 5.48889 145.729 C40.0621 25.9857 186.179 -2.77783 310.777 0.20434 Z";

  const inner = (
    <button type={href ? "button" : "submit"} className="blob-btn" onClick={onClick}>
      <svg viewBox="-10 -10 602 475" preserveAspectRatio="none" aria-hidden="true">
        <path
          d={path}
          fill={fills[variant]}
          stroke={stroke[variant]}
          strokeWidth="10"
        />
      </svg>
      <span style={{ color: text[variant] }}>{children}</span>
    </button>
  );

  if (href) {
    return (
      <a href={href} className={className}>
        {inner}
      </a>
    );
  }
  return <span className={className}>{inner}</span>;
}

/**
 * Sticker badge — rotated pill with stroke, like crav eyebrows.
 */
export function Sticker({
  children,
  rotate = -7,
  variant = "mustard-dark",
  className = "",
}: {
  children: React.ReactNode;
  rotate?: number;
  variant?: "mustard-dark" | "red" | "mustard" | "ink";
  className?: string;
}) {
  const styles: Record<string, string> = {
    "mustard-dark": "text-mustard-dark stroke-white-sm",
    red: "text-blood stroke-white-sm",
    mustard: "text-mustard stroke-white-sm",
    ink: "text-ink stroke-white-sm",
  };
  return (
    <span
      className={`inline-block font-display stroke-fill ${styles[variant]} ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </span>
  );
}

/**
 * Hook: reveal on scroll using IntersectionObserver.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = React.useRef<T>(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}
