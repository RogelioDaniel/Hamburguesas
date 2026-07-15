import type { ReactNode } from "react";
import { BurgerLayerTransition } from "./burger-layer-transition";

export type BurgerLayer =
  | "lettuce"
  | "tomato"
  | "cheese"
  | "patty"
  | "onion"
  | "sauce";

interface BurgerChapterProps {
  children: ReactNode;
  layer: BurgerLayer;
  label: string;
  step: number;
}

export function BurgerChapter({ children, layer, label, step }: BurgerChapterProps) {
  return (
    <div
      id={`capa-${step}`}
      className={`burger-chapter burger-chapter-${layer}`}
      data-burger-layer={layer}
      data-burger-step={step}
    >
      <BurgerLayerTransition layer={layer} step={step} />
      <div className="burger-chapter-label" aria-hidden="true">
        <span>CAPA {String(step).padStart(2, "0")}</span>
        <strong>{label}</strong>
      </div>
      {children}
    </div>
  );
}
