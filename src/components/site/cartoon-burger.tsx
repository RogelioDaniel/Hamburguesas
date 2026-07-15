import * as React from "react";
import { motion, type MotionStyle, type MotionValue, useTransform } from "framer-motion";

interface CartoonBurgerProps {
  active: boolean;
  scrollProgress: MotionValue<number>;
  reducedMotion?: boolean;
}

interface LayerMotionConfig {
  points: [number, number, number, number, number];
  x: [number, number, number, number, number];
  y: [number, number, number, number, number];
  rotate: [number, number, number, number, number];
}

type HeroRecipe = {
  key: string;
  name: string;
  produce: "tomato" | "avocado" | "jalapeno";
  cheese: "oaxaca" | "cheddar";
  patty: "beef" | "veggie";
  garnish: "none" | "onion" | "bacon";
  lettuce: "crisp" | "avocado";
};

/* These are house combinations, never a free-form ingredient lottery. */
const HERO_RECIPES: HeroRecipe[] = [
  {
    key: "clasica",
    name: "La Clásica",
    produce: "tomato",
    cheese: "cheddar",
    patty: "beef",
    garnish: "none",
    lettuce: "crisp",
  },
  {
    key: "oaxaquena",
    name: "La Oaxaqueña",
    produce: "avocado",
    cheese: "oaxaca",
    patty: "beef",
    garnish: "onion",
    lettuce: "avocado",
  },
  {
    key: "tatemada",
    name: "La Tatemada",
    produce: "jalapeno",
    cheese: "cheddar",
    patty: "beef",
    garnish: "bacon",
    lettuce: "crisp",
  },
  {
    key: "verde",
    name: "La Verde",
    produce: "avocado",
    cheese: "oaxaca",
    patty: "veggie",
    garnish: "none",
    lettuce: "avocado",
  },
];

function chooseHeroRecipeIndex() {
  try {
    const random = new Uint32Array(1);
    crypto.getRandomValues(random);
    return random[0] % HERO_RECIPES.length;
  } catch {
    return Math.floor(Math.random() * HERO_RECIPES.length);
  }
}

function useLayerMotion(progress: MotionValue<number>, config: LayerMotionConfig) {
  const x = useTransform(progress, config.points, config.x);
  const y = useTransform(progress, config.points, config.y);
  const rotate = useTransform(progress, config.points, config.rotate);
  const opacity = useTransform(
    progress,
    [config.points[4] - 0.06, config.points[4]],
    [1, 0]
  );

  return { x, y, rotate, opacity };
}

export function CartoonBurger({
  active,
  scrollProgress,
  reducedMotion = false,
}: CartoonBurgerProps) {
  const [recipeIndex, setRecipeIndex] = React.useState(0);
  const recipe = HERO_RECIPES[recipeIndex];

  React.useEffect(() => {
    // Keep the server and first client paint deterministic. The actual recipe
    // is selected on the next browser task while the full-page intro is still
    // covering the hero, so the character never visibly swaps in place.
    const randomize = window.setTimeout(() => {
      setRecipeIndex(chooseHeroRecipeIndex());
    }, 0);
    return () => window.clearTimeout(randomize);
  }, []);

  const top = useLayerMotion(scrollProgress, {
    points: [0.015, 0.08, 0.1, 0.2, 0.28],
    x: [0, -5, -5, -12, -22],
    y: [0, -58, -58, -235, -500],
    rotate: [0, -3, -3, -8, -14],
  });
  const lettuce = useLayerMotion(scrollProgress, {
    points: [0.045, 0.12, 0.17, 0.27, 0.35],
    x: [0, 7, 7, 13, 18],
    y: [0, -32, -32, -220, -465],
    rotate: [0, 2, 2, 6, 11],
  });
  const tomato = useLayerMotion(scrollProgress, {
    points: [0.075, 0.15, 0.24, 0.34, 0.42],
    x: [0, -8, -8, -16, -24],
    y: [0, -10, -10, -205, -430],
    rotate: [0, -2, -2, -6, -10],
  });
  const cheese = useLayerMotion(scrollProgress, {
    points: [0.105, 0.18, 0.31, 0.41, 0.49],
    x: [0, 8, 8, 15, 22],
    y: [0, 18, 18, -180, -395],
    rotate: [0, 2.5, 2.5, 7, 12],
  });
  const patty = useLayerMotion(scrollProgress, {
    points: [0.135, 0.21, 0.38, 0.48, 0.56],
    x: [0, -6, -6, -12, -17],
    y: [0, 38, 38, -150, -360],
    rotate: [0, -2, -2, -5, -8],
  });
  const bottom = useLayerMotion(scrollProgress, {
    points: [0.165, 0.24, 0.45, 0.55, 0.63],
    x: [0, 5, 5, 10, 14],
    y: [0, 58, 58, -115, -325],
    rotate: [0, 2, 2, 4, 7],
  });

  const leftArmY = useTransform(scrollProgress, [0.04, 0.29], [0, -320]);
  const leftArmX = useTransform(scrollProgress, [0.04, 0.29], [0, -72]);
  const leftArmRotate = useTransform(scrollProgress, [0.04, 0.29], [0, -28]);
  const rightArmY = useTransform(scrollProgress, [0.04, 0.29], [0, -320]);
  const rightArmX = useTransform(scrollProgress, [0.04, 0.29], [0, 72]);
  const rightArmRotate = useTransform(scrollProgress, [0.04, 0.29], [0, 28]);
  const armOpacity = useTransform(scrollProgress, [0.21, 0.29], [1, 0]);
  const happyOpacity = useTransform(scrollProgress, [0.018, 0.065], [1, 0]);
  const scaredOpacity = useTransform(scrollProgress, [0.018, 0.065], [0, 1]);
  const ambientOpacity = useTransform(scrollProgress, [0.015, 0.11], [1, 0]);

  const idleHighY = useTransform(scrollProgress, [0, 0.02, 0.08], ["-16px", "-16px", "0px"]);
  const idleLowY = useTransform(scrollProgress, [0, 0.02, 0.08], ["3px", "3px", "0px"]);
  const idleMidY = useTransform(scrollProgress, [0, 0.02, 0.08], ["-6px", "-6px", "0px"]);
  const idleRotateLeft = useTransform(scrollProgress, [0, 0.02, 0.08], ["-1.35deg", "-1.35deg", "0deg"]);
  const idleRotateRight = useTransform(scrollProgress, [0, 0.02, 0.08], ["1.15deg", "1.15deg", "0deg"]);
  const idleJumpScaleX = useTransform(scrollProgress, [0, 0.02, 0.08], [1.025, 1.025, 1]);
  const idleJumpScaleY = useTransform(scrollProgress, [0, 0.02, 0.08], [0.975, 0.975, 1]);
  const idleLandScaleX = useTransform(scrollProgress, [0, 0.02, 0.08], [0.99, 0.99, 1]);
  const idleLandScaleY = useTransform(scrollProgress, [0, 0.02, 0.08], [1.02, 1.02, 1]);
  const idleReboundScaleX = useTransform(scrollProgress, [0, 0.02, 0.08], [1.01, 1.01, 1]);
  const idleReboundScaleY = useTransform(scrollProgress, [0, 0.02, 0.08], [0.99, 0.99, 1]);
  const idlePlayState = useTransform(scrollProgress, (value) =>
    value >= 0.08 ? "paused" : "running"
  );

  const scrollStyle = (style: MotionStyle) => (reducedMotion ? undefined : style);
  const idleStyle = reducedMotion
    ? undefined
    : ({
        "--idle-high-y": idleHighY,
        "--idle-low-y": idleLowY,
        "--idle-mid-y": idleMidY,
        "--idle-rotate-left": idleRotateLeft,
        "--idle-rotate-right": idleRotateRight,
        "--idle-jump-scale-x": idleJumpScaleX,
        "--idle-jump-scale-y": idleJumpScaleY,
        "--idle-land-scale-x": idleLandScaleX,
        "--idle-land-scale-y": idleLandScaleY,
        "--idle-rebound-scale-x": idleReboundScaleX,
        "--idle-rebound-scale-y": idleReboundScaleY,
        "--mascot-idle-play-state": idlePlayState,
      } as unknown as MotionStyle);

  return (
    <svg
      viewBox="0 0 520 430"
      className="cartoon-burger-svg h-auto w-full"
      data-active={active ? "true" : "false"}
      data-recipe={recipe.key}
      role="img"
      aria-label={`${recipe.name}, hamburguesa caricaturesca de Carne Viva que se desarma al avanzar`}
    >
      <motion.g className="cartoon-burger-idle" style={idleStyle}>
        <motion.g style={scrollStyle({ opacity: ambientOpacity })}>
          <g className="cartoon-burger-steam" fill="none" stroke="#fff4d9" strokeWidth="12" strokeLinecap="round">
            <path d="M170 44 C148 24 182 13 163 -9" />
            <path d="M260 29 C238 8 272 -3 253 -25" />
            <path d="M350 44 C328 24 362 13 343 -9" />
          </g>
        </motion.g>

        <motion.g style={scrollStyle({ x: leftArmX, y: leftArmY, rotate: leftArmRotate, opacity: armOpacity })}>
          <g className="cartoon-burger-arm cartoon-burger-arm-left">
            <path d="M112 256 C70 244 52 217 38 190" fill="none" stroke="#1b1b1b" strokeWidth="12" strokeLinecap="round" />
            <path d="M39 190 C20 177 19 154 36 145 C49 138 59 149 56 161 C65 148 81 153 80 168 C78 183 61 194 39 190Z" fill="#fff" stroke="#1b1b1b" strokeWidth="9" strokeLinejoin="round" />
          </g>
        </motion.g>

        <motion.g style={scrollStyle({ x: rightArmX, y: rightArmY, rotate: rightArmRotate, opacity: armOpacity })}>
          <g className="cartoon-burger-arm cartoon-burger-arm-right">
            <path d="M408 256 C449 244 468 217 482 190" fill="none" stroke="#1b1b1b" strokeWidth="12" strokeLinecap="round" />
            <path d="M481 190 C500 177 501 154 484 145 C471 138 461 149 464 161 C455 148 439 153 440 168 C442 183 459 194 481 190Z" fill="#fff" stroke="#1b1b1b" strokeWidth="9" strokeLinejoin="round" />
          </g>
        </motion.g>

        <motion.g className="cartoon-scroll-layer" style={scrollStyle(bottom)}>
          <g className="cartoon-layer cartoon-layer-bottom">
            <path d="M102 326 C128 310 181 305 260 306 C339 305 392 310 418 326 C414 364 385 391 349 400 C300 411 220 411 171 400 C135 391 106 364 102 326Z" fill="#e8a84a" stroke="#1b1b1b" strokeWidth="10" strokeLinejoin="round" />
            <path d="M119 329 C158 318 211 316 260 317 C309 316 362 318 401 329 C390 345 343 351 260 351 C177 351 130 345 119 329Z" fill="#ffe09a" stroke="#1b1b1b" strokeWidth="5" strokeLinejoin="round" />
            <path d="M125 355 C173 378 347 378 395 355" fill="none" stroke="#f7c868" strokeWidth="13" strokeLinecap="round" opacity=".95" />
            <path d="M133 379 C181 397 339 397 387 379" fill="none" stroke="#bd6c2e" strokeWidth="11" strokeLinecap="round" opacity=".8" />
            <path d="M168 389 C191 396 215 399 240 400 M282 400 C307 399 331 396 354 389" fill="none" stroke="#8e4824" strokeWidth="6" strokeLinecap="round" opacity=".6" />
            <g fill="#cd7a31" opacity=".6">
              <ellipse cx="170" cy="365" rx="7" ry="3" />
              <ellipse cx="221" cy="372" rx="5" ry="2.5" />
              <ellipse cx="310" cy="372" rx="5" ry="2.5" />
              <ellipse cx="355" cy="365" rx="7" ry="3" />
            </g>
          </g>
        </motion.g>

        <motion.g className="cartoon-scroll-layer" style={scrollStyle(patty)}>
          <g className="cartoon-layer cartoon-layer-patty">
            <path d="M90 285 C99 258 126 249 161 252 C212 242 309 242 360 252 C395 249 422 258 430 285 C438 312 405 331 371 328 C318 338 202 338 149 328 C115 331 82 312 90 285Z" fill={recipe.patty === "veggie" ? "#5d5529" : "#5a2e1b"} stroke="#1b1b1b" strokeWidth="10" strokeLinejoin="round" />
            <path d="M145 284 L190 272 M238 290 L282 276 M328 286 L373 274" stroke={recipe.patty === "veggie" ? "#94a345" : "#8e4a28"} strokeWidth="9" strokeLinecap="round" />
          </g>
        </motion.g>

        <motion.g className="cartoon-scroll-layer" style={scrollStyle(cheese)}>
          <g className="cartoon-layer cartoon-layer-cheese">
            {recipe.garnish === "bacon" && (
              <g fill="#b83b27" stroke="#1b1b1b" strokeWidth="7" strokeLinejoin="round">
                <path d="M133 266 L190 253 L238 271 L287 254 L355 271 L344 289 L286 278 L239 294 L183 276 L144 287Z" />
                <path d="M166 277 L213 267 L267 284 L320 268 L365 280 L352 294 L315 285 L268 300 L211 282 L176 291Z" opacity=".94" />
              </g>
            )}
            {recipe.cheese === "oaxaca" ? (
              <>
                <path d="M103 250 C135 230 172 228 207 237 C238 228 282 228 313 237 C348 228 385 230 417 250 L390 273 L352 269 L331 299 L298 271 L262 291 L224 270 L187 295 L164 269 L128 281Z" fill="#fff0bd" stroke="#1b1b1b" strokeWidth="9" strokeLinejoin="round" />
                <path d="M148 249 C190 238 331 238 374 249" fill="none" stroke="#f6c764" strokeWidth="8" strokeLinecap="round" opacity=".75" />
              </>
            ) : (
              <path d="M104 250 L162 228 L260 237 L358 228 L416 250 L385 282 L346 271 L329 300 L294 270 L251 289 L215 269 L180 294 L159 269 L126 280Z" fill="#ffd750" stroke="#1b1b1b" strokeWidth="9" strokeLinejoin="round" />
            )}
          </g>
        </motion.g>

        <motion.g className="cartoon-scroll-layer" style={scrollStyle(tomato)}>
          <g className="cartoon-layer cartoon-layer-tomato">
            {recipe.produce === "tomato" && (
              <>
                <path d="M104 225 C121 200 166 195 207 202 C239 194 281 194 313 202 C354 195 399 200 416 225 C403 247 363 252 323 245 C285 253 235 253 197 245 C157 252 117 247 104 225Z" fill="#f91814" stroke="#1b1b1b" strokeWidth="9" strokeLinejoin="round" />
                <path d="M159 222 C193 210 327 210 361 222" fill="none" stroke="#ff6860" strokeWidth="8" strokeLinecap="round" opacity=".72" />
              </>
            )}
            {recipe.produce === "avocado" && (
              <>
                <path d="M110 227 C132 198 175 194 211 205 C240 190 280 190 309 205 C345 194 388 198 410 227 C391 245 354 251 316 242 C282 253 238 253 204 242 C166 251 129 245 110 227Z" fill="#8ebe42" stroke="#1b1b1b" strokeWidth="9" strokeLinejoin="round" />
                <ellipse cx="260" cy="224" rx="30" ry="16" fill="#6d4328" stroke="#1b1b1b" strokeWidth="6" />
                <path d="M149 222 C180 210 205 208 223 211 M297 211 C320 208 347 212 372 222" fill="none" stroke="#c7e46b" strokeWidth="8" strokeLinecap="round" opacity=".78" />
              </>
            )}
            {recipe.produce === "jalapeno" && (
              <g fill="#4a8f2f" stroke="#1b1b1b" strokeWidth="7">
                <ellipse cx="174" cy="223" rx="38" ry="17" />
                <ellipse cx="260" cy="217" rx="42" ry="18" />
                <ellipse cx="346" cy="223" rx="38" ry="17" />
                <g fill="#f6e4a1" strokeWidth="3">
                  <circle cx="169" cy="222" r="5" />
                  <circle cx="252" cy="216" r="5" />
                  <circle cx="273" cy="219" r="4" />
                  <circle cx="350" cy="222" r="5" />
                </g>
              </g>
            )}
          </g>
        </motion.g>

        <motion.g className="cartoon-scroll-layer" style={scrollStyle(lettuce)}>
          <g className="cartoon-layer cartoon-layer-lettuce">
            <path d="M89 204 L115 180 L150 188 L177 170 L213 184 L250 164 L286 184 L322 168 L353 188 L389 178 L431 204 L405 224 L367 216 L335 232 L296 217 L258 234 L220 217 L181 231 L148 215 L111 224Z" fill={recipe.lettuce === "avocado" ? "#8dbb42" : "#72aa35"} stroke="#1b1b1b" strokeWidth="9" strokeLinejoin="round" />
            <path d="M129 200 C190 181 330 181 391 200" fill="none" stroke={recipe.lettuce === "avocado" ? "#c4df68" : "#a9d75a"} strokeWidth="8" strokeLinecap="round" opacity=".75" />
            {recipe.garnish === "onion" && (
              <g fill="none" stroke="#d9a3c5" strokeWidth="9" strokeLinecap="round">
                <path d="M157 198 C172 181 194 181 209 198" />
                <path d="M309 198 C325 181 347 181 363 198" />
              </g>
            )}
          </g>
        </motion.g>

        <motion.g className="cartoon-scroll-layer" style={scrollStyle(top)}>
          <g className="cartoon-layer cartoon-layer-top">
            <path d="M103 178 C109 98 167 49 260 49 C353 49 411 98 417 178 C375 198 145 198 103 178Z" fill="#f0b85a" stroke="#1b1b1b" strokeWidth="10" strokeLinejoin="round" />
            <path d="M131 150 C158 82 226 66 260 66 C294 66 362 82 389 150" fill="none" stroke="#ffd879" strokeWidth="17" strokeLinecap="round" opacity=".66" />
            <g fill="#fff0be" stroke="#1b1b1b" strokeWidth="3">
              <ellipse cx="180" cy="102" rx="10" ry="4" transform="rotate(-24 180 102)" />
              <ellipse cx="231" cy="84" rx="10" ry="4" transform="rotate(12 231 84)" />
              <ellipse cx="286" cy="91" rx="10" ry="4" transform="rotate(-8 286 91)" />
              <ellipse cx="339" cy="111" rx="10" ry="4" transform="rotate(23 339 111)" />
              <ellipse cx="260" cy="126" rx="10" ry="4" transform="rotate(-18 260 126)" />
            </g>
          </g>
          <g className="cartoon-burger-face">
            <motion.path className="cartoon-scared-brow" style={reducedMotion ? undefined : { opacity: scaredOpacity }} d="M197 116 L231 124 M289 124 L323 116" fill="none" stroke="#1b1b1b" strokeWidth="8" strokeLinecap="round" />
            <ellipse cx="221" cy="147" rx="21" ry="27" fill="#fff" stroke="#1b1b1b" strokeWidth="8" />
            <ellipse cx="299" cy="147" rx="21" ry="27" fill="#fff" stroke="#1b1b1b" strokeWidth="8" />
            <circle className="cartoon-burger-pupil" cx="228" cy="153" r="8" fill="#1b1b1b" />
            <circle className="cartoon-burger-pupil" cx="306" cy="153" r="8" fill="#1b1b1b" />
            <motion.path className="cartoon-happy-mouth" style={reducedMotion ? undefined : { opacity: happyOpacity }} d="M229 178 C245 197 277 197 293 178" fill="none" stroke="#1b1b1b" strokeWidth="9" strokeLinecap="round" />
            <motion.ellipse className="cartoon-scared-mouth" style={reducedMotion ? undefined : { opacity: scaredOpacity }} cx="260" cy="187" rx="15" ry="21" fill="#4c0016" stroke="#1b1b1b" strokeWidth="8" />
          </g>
        </motion.g>

        <motion.g style={scrollStyle({ opacity: ambientOpacity })}>
          <g className="cartoon-comic-spark" fill="#ffd750" stroke="#1b1b1b" strokeWidth="6" strokeLinejoin="round">
            <path d="M61 77 L69 97 L89 104 L69 111 L61 132 L53 111 L33 104 L53 97Z" />
            <path d="M452 80 L458 95 L474 101 L458 107 L452 123 L446 107 L430 101 L446 95Z" />
          </g>
        </motion.g>
      </motion.g>
    </svg>
  );
}
