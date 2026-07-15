"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const GUIDE_LAYERS = [
  { step: 1, label: "Lechuga", className: "bg-[#72aa35]" },
  { step: 2, label: "Jitomate", className: "bg-blood" },
  { step: 3, label: "Queso", className: "bg-mustard" },
  { step: 4, label: "Carne", className: "bg-[#5a2e1b]" },
  { step: 5, label: "Queso", className: "bg-mustard-dark" },
  { step: 6, label: "Cebolla", className: "bg-[#d9a3c5]" },
  { step: 7, label: "Lechuga", className: "bg-[#9fc84a]" },
  { step: 8, label: "Salsa", className: "bg-[#f47d68]" },
  { step: 9, label: "Queso", className: "bg-mustard" },
];

export function BurgerScrollGuide() {
  const [activeStep, setActiveStep] = React.useState(1);

  React.useEffect(() => {
    const chapters = Array.from(
      document.querySelectorAll<HTMLElement>("[data-burger-step]")
    );
    if (chapters.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const step = Number((visible.target as HTMLElement).dataset.burgerStep);
        if (Number.isFinite(step)) setActiveStep(step);
      },
      { rootMargin: "-28% 0px -48% 0px", threshold: [0.05, 0.2, 0.45] }
    );

    chapters.forEach((chapter) => observer.observe(chapter));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="burger-scroll-guide fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center xl:flex"
      role="img"
      aria-label={`Recorrido por la hamburguesa, capa ${activeStep} de ${GUIDE_LAYERS.length}`}
    >
      <span className="mb-2 rounded-full bg-cream/90 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-ink shadow-sm">
        Tu burger
      </span>
      <div className="flex w-14 flex-col items-center gap-1 rounded-[2rem] border-2 border-ink/20 bg-cream/85 px-2 py-3 shadow-lg backdrop-blur">
        <span className="h-3 w-10 rounded-t-full bg-[#e5a64a]" aria-hidden="true" />
        {GUIDE_LAYERS.map((layer) => (
          <span
            key={layer.step}
            title={layer.label}
            className={cn(
              "block h-2 rounded-full border border-ink/20 transition-[width,transform,opacity] duration-300",
              layer.className,
              activeStep === layer.step
                ? "w-11 scale-y-125 opacity-100"
                : "w-9 opacity-55"
            )}
            aria-hidden="true"
          />
        ))}
        <span className="h-3 w-10 rounded-b-full bg-[#d99843]" aria-hidden="true" />
      </div>
    </div>
  );
}
