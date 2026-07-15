"use client";

import * as React from "react";
const GUIDE_LAYERS = [
  { step: 1, label: "Lechuga", color: "#72aa35" },
  { step: 2, label: "Jitomate", color: "#f91814" },
  { step: 3, label: "Queso", color: "#ffd750" },
  { step: 4, label: "Carne", color: "#5a2e1b" },
  { step: 5, label: "Queso", color: "#f4a804" },
  { step: 6, label: "Cebolla", color: "#d9a3c5" },
  { step: 7, label: "Lechuga", color: "#9fc84a" },
  { step: 8, label: "Salsa", color: "#f47d68" },
  { step: 9, label: "Queso", color: "#ffd750" },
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
      <span className="mini-mascot-label">
        Tu guía
      </span>
      <div key={activeStep} className="mini-burger-mascot">
        <svg viewBox="0 0 110 170" aria-hidden="true">
          <path d="M24 72 C7 68 4 55 12 47 M86 72 C103 68 106 55 98 47" fill="none" stroke="#1b1b1b" strokeWidth="7" strokeLinecap="round" />
          <path d="M12 47 C4 42 7 31 15 33 C18 24 28 29 25 38Z M98 47 C106 42 103 31 95 33 C92 24 82 29 85 38Z" fill="#fff" stroke="#1b1b1b" strokeWidth="5" strokeLinejoin="round" />
          <path d="M18 52 C20 21 36 10 55 10 C74 10 90 21 92 52Z" fill="#efb454" stroke="#1b1b1b" strokeWidth="7" strokeLinejoin="round" />
          <ellipse cx="44" cy="37" rx="7" ry="9" fill="#fff" stroke="#1b1b1b" strokeWidth="4" />
          <ellipse cx="66" cy="37" rx="7" ry="9" fill="#fff" stroke="#1b1b1b" strokeWidth="4" />
          <circle cx="46" cy="39" r="3" fill="#1b1b1b" />
          <circle cx="68" cy="39" r="3" fill="#1b1b1b" />
          <path d="M48 49 Q55 56 62 49" fill="none" stroke="#1b1b1b" strokeWidth="4" strokeLinecap="round" />
          {GUIDE_LAYERS.map((layer, index) => (
            <rect
              key={layer.step}
              x={activeStep === layer.step ? 13 : 18}
              y={58 + index * 9}
              width={activeStep === layer.step ? 84 : 74}
              height={activeStep === layer.step ? 9 : 7}
              rx="5"
              fill={layer.color}
              stroke="#1b1b1b"
              strokeWidth={activeStep === layer.step ? 4 : 2.5}
              className={activeStep === layer.step ? "mini-burger-active-layer" : undefined}
            />
          ))}
          <path d="M17 143 C21 159 36 164 55 164 C74 164 89 159 93 143Z" fill="#d9913d" stroke="#1b1b1b" strokeWidth="7" strokeLinejoin="round" />
        </svg>
        <span>Capa {activeStep}: {GUIDE_LAYERS[activeStep - 1]?.label}</span>
      </div>
    </div>
  );
}
