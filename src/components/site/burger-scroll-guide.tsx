"use client";

import * as React from "react";

const GUIDE_LAYERS = [
  { step: 1, label: "Lechuga", section: "Cifras y filosofía", color: "#72aa35" },
  { step: 2, label: "Jitomate", section: "Menú de burgers", color: "#f91814" },
  { step: 3, label: "Queso", section: "Ingredientes y arma la tuya", color: "#ffd750" },
  { step: 4, label: "Carne", section: "Promociones", color: "#5a2e1b" },
  { step: 5, label: "Queso dorado", section: "Sucursales", color: "#f4a804" },
  { step: 6, label: "Cebolla", section: "Reservas y reseñas", color: "#d9a3c5" },
  { step: 7, label: "Lechuga", section: "Galería", color: "#9fc84a" },
  { step: 8, label: "Salsa", section: "Pedidos, preguntas y lealtad", color: "#f47d68" },
  { step: 9, label: "Queso", section: "Newsletter", color: "#ffd750" },
];

export function BurgerScrollGuide() {
  const [activeStep, setActiveStep] = React.useState(1);
  const [hoveredStep, setHoveredStep] = React.useState<number | null>(null);
  const [guideVisible, setGuideVisible] = React.useState(false);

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

    let scrollFrame = 0;
    const syncHeroPosition = () => {
      if (scrollFrame) return;
      scrollFrame = window.requestAnimationFrame(() => {
        scrollFrame = 0;
        const firstChapterTop = chapters[0].getBoundingClientRect().top;
        const hasReachedGreenLayer = firstChapterTop <= window.innerHeight * 0.72;

        setGuideVisible(hasReachedGreenLayer);
        if (!hasReachedGreenLayer) setActiveStep(1);
      });
    };

    chapters.forEach((chapter) => observer.observe(chapter));
    syncHeroPosition();
    window.addEventListener("scroll", syncHeroPosition, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", syncHeroPosition);
      if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
    };
  }, []);

  const activeLayer = GUIDE_LAYERS[activeStep - 1];
  const tooltipLayer = hoveredStep
    ? GUIDE_LAYERS[hoveredStep - 1]
    : activeLayer;

  return (
    <nav
      className={`burger-scroll-guide fixed right-4 top-1/2 z-40 hidden flex-col items-center transition-[transform,opacity] duration-300 ease-out xl:flex ${
        guideVisible
          ? "pointer-events-auto -translate-y-1/2 opacity-100"
          : "pointer-events-none translate-x-6 -translate-y-1/2 opacity-0"
      }`}
      aria-label={`Recorrido por la hamburguesa, capa ${activeStep} de ${GUIDE_LAYERS.length}`}
      aria-hidden={!guideVisible}
      inert={guideVisible ? undefined : true}
      onMouseLeave={() => setHoveredStep(null)}
    >
      <span className="mini-mascot-label">Tu guía</span>
      <div className="mini-burger-mascot">
        <span
          className="mini-guide-tooltip"
          data-visible={hoveredStep ? "true" : "false"}
          aria-hidden="true"
        >
          <strong>Capa {tooltipLayer.step}</strong>
          {tooltipLayer.section}
        </span>

        <svg viewBox="0 0 130 245" role="group" aria-label="Capas navegables de la hamburguesa">
          <path d="M24 76 C8 70 5 57 13 49 M106 76 C122 70 125 57 117 49" fill="none" stroke="#1b1b1b" strokeWidth="7" strokeLinecap="round" />
          <path d="M13 49 C5 44 8 33 16 35 C19 26 29 31 26 40Z M117 49 C125 44 122 33 114 35 C111 26 101 31 104 40Z" fill="#fff" stroke="#1b1b1b" strokeWidth="5" strokeLinejoin="round" />
          <path d="M19 57 C21 23 42 10 65 10 C88 10 109 23 111 57Z" fill="#efb454" stroke="#1b1b1b" strokeWidth="7" strokeLinejoin="round" />
          <ellipse cx="52" cy="39" rx="7" ry="9" fill="#fff" stroke="#1b1b1b" strokeWidth="4" />
          <ellipse cx="78" cy="39" rx="7" ry="9" fill="#fff" stroke="#1b1b1b" strokeWidth="4" />
          <circle cx="54" cy="41" r="3" fill="#1b1b1b" />
          <circle cx="80" cy="41" r="3" fill="#1b1b1b" />
          <path d="M57 51 Q65 58 73 51" fill="none" stroke="#1b1b1b" strokeWidth="4" strokeLinecap="round" />

          {GUIDE_LAYERS.map((layer, index) => {
            const active = activeStep === layer.step;
            const y = 68 + index * 17;
            return (
              <a
                key={layer.step}
                href={`#capa-${layer.step}`}
                aria-label={`Ir a ${layer.section}, capa ${layer.step}: ${layer.label}`}
                aria-current={active ? "location" : undefined}
                onMouseEnter={() => setHoveredStep(layer.step)}
                onFocus={() => setHoveredStep(layer.step)}
                onBlur={() => setHoveredStep(null)}
                className="mini-guide-link"
              >
                <g className={active ? "mini-guide-layer is-active" : "mini-guide-layer"}>
                  <rect className="mini-guide-hit-target" x="5" y={y - 5} width="120" height="22" rx="10" fill="transparent" />
                  {active && (
                    <>
                      <rect x="11" y={y - 4} width="108" height="20" rx="10" fill="#fff" stroke="#1b1b1b" strokeWidth="3" />
                      <path d={`M5 ${y + 6} L-3 ${y + 1} L-1 ${y + 11}Z`} fill="#ffd750" stroke="#1b1b1b" strokeWidth="2" />
                    </>
                  )}
                  <rect
                    x={active ? 17 : 23}
                    y={active ? y : y + 2}
                    width={active ? 96 : 84}
                    height={active ? 12 : 8}
                    rx="6"
                    fill={layer.color}
                    stroke="#1b1b1b"
                    strokeWidth={active ? 4 : 2.5}
                  />
                  {active && <path d={`M30 ${y + 4} H92`} stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity=".72" />}
                </g>
              </a>
            );
          })}

          <path d="M18 221 C23 238 43 243 65 243 C87 243 107 238 112 221Z" fill="#d9913d" stroke="#1b1b1b" strokeWidth="7" strokeLinejoin="round" />
        </svg>
        <span className="mini-guide-caption">
          <strong>Capa {activeStep}</strong>
          {activeLayer.section}
        </span>
      </div>
    </nav>
  );
}
