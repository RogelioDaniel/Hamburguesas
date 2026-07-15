"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Sticker, JellyWave } from "./primitives";
import { ReviewForm } from "./review-form";

interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  burgerId: string;
  createdAt: string;
}

interface Burger {
  id: string;
  name: string;
}

export function Testimonials() {
  const reduceMotion = useReducedMotion();
  const [reviews, setReviews] = React.useState<Review[]>([]);
  const [burgers, setBurgers] = React.useState<Burger[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    (async () => {
      try {
        const [revRes, burgRes] = await Promise.all([
          fetch("/api/reviews", { cache: "no-store" }),
          fetch("/api/burgers", { cache: "no-store" }),
        ]);
        const revData = await revRes.json();
        const burgData = await burgRes.json();
        if (revData.reviews) setReviews(revData.reviews);
        if (burgData.burgers) {
          setBurgers(burgData.burgers.map((b: Burger) => ({ id: b.id, name: b.name })));
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <section className="relative overflow-hidden bg-cream py-24 sm:py-32" aria-label="Reseñas">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-6 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="review-title-stage relative">
            <div className="mb-4">
              <Sticker rotate={-7} variant="red" className="text-2xl sm:text-3xl">
                LA VOZ DE LA MESA
              </Sticker>
            </div>
            <h2 className="font-display text-blood stroke-white-md h-section">
              <span className="block">1240+ BOCAS</span>
              <span className="block text-mustard-dark">HABLAN POR</span>
              <span className="block">NOSOTROS.</span>
            </h2>
            <motion.svg
              viewBox="0 0 180 140"
              className="review-megaphone-mascot"
              role="img"
              aria-label="Megáfono caricatura anunciando reseñas"
              initial={{ opacity: 0, scale: 0.75, rotate: 12 }}
              whileInView={reduceMotion ? { opacity: 1, scale: 1, rotate: -5 } : {
                opacity: 1,
                scale: [1, 1, 1.08, 0.97, 1],
                rotate: [-5, -5, 7, -9, -5],
              }}
              viewport={{ amount: 0.45 }}
              transition={reduceMotion ? { duration: 0.3 } : { duration: 4.2, times: [0, 0.5, 0.62, 0.72, 0.84], repeat: Infinity }}
            >
              <path d="M25 63 H65 L131 28 V110 L65 84 H25Z" fill="#f91814" stroke="#1b1b1b" strokeWidth="8" strokeLinejoin="round" />
              <path d="M56 84 L68 126 H101 L87 91" fill="#f4a804" stroke="#1b1b1b" strokeWidth="8" strokeLinejoin="round" />
              <circle cx="54" cy="63" r="10" fill="#fff" stroke="#1b1b1b" strokeWidth="5" />
              <circle cx="57" cy="64" r="4" fill="#1b1b1b" />
              <path d="M142 45 L165 30 M145 68 H174 M142 91 L166 108" fill="none" stroke="#f4a804" strokeWidth="8" strokeLinecap="round" />
            </motion.svg>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-6 w-6 fill-mustard-dark text-mustard-dark" />
              ))}
            </div>
            <div>
              <div className="font-mono text-3xl font-bold text-blood">4.9</div>
              <div className="text-xs uppercase tracking-wide text-ink/50">promedio</div>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 py-12 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-48 animate-pulse rounded-2xl bg-ink/10" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Reviews grid */}
            <div className="lg:col-span-8">
              <div className="mobile-card-rail grid grid-cols-1 gap-6 sm:grid-cols-2">
                {reviews.slice(0, 8).map((r, i) => (
                  <motion.figure
                    key={r.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: Math.min(i * 0.06, 0.4) }}
                    whileHover={reduceMotion ? undefined : { y: -7, rotate: 0, scale: 1.015 }}
                    className="review-comic-card relative flex flex-col p-6"
                    style={{ transform: `rotate(${i % 2 === 0 ? -1.5 : 1.5}deg)` }}
                  >
                    <Quote className="absolute right-5 top-5 h-10 w-10 text-blood/15" />
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={idx < r.rating ? "h-4 w-4 fill-mustard-dark text-mustard-dark" : "h-4 w-4 text-ink/20"}
                        />
                      ))}
                    </div>
                    <blockquote className="mt-4 flex-1 text-body-lg text-ink/85">
                      &ldquo;{r.comment}&rdquo;
                    </blockquote>
                    <figcaption className="mt-5 flex items-center gap-3 border-t-2 border-ink/10 pt-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blood font-display text-lg text-cream">
                        {r.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold">{r.name}</div>
                        <div className="text-xs uppercase tracking-wide text-ink/50">Comensal verificado</div>
                      </div>
                    </figcaption>
                  </motion.figure>
                ))}
              </div>
            </div>

            {/* Review form */}
            <div className="lg:col-span-4">
              <div className="sticky top-24">
                <ReviewForm burgers={burgers} />
              </div>
            </div>
          </div>
        )}
      </div>

      <JellyWave position="bottom" fill="#F4A804" />
    </section>
  );
}
