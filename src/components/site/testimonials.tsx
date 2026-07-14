"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  burgerId: string;
  createdAt: string;
}

export function Testimonials() {
  const [reviews, setReviews] = React.useState<Review[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/reviews", { cache: "no-store" });
        const data = await res.json();
        if (data.reviews) setReviews(data.reviews);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <section
      className="relative overflow-hidden bg-background py-20 sm:py-28"
      aria-label="Reseñas de clientes"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-6 border-b border-border pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-oro">
              <span className="font-mono tabular">06</span>
              <span className="inline-flex h-px w-10 bg-oro" />
              <span>La voz de la mesa</span>
            </div>
            <h2 className="mt-4 font-display text-4xl font-light leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              1,240+ bocas
              <br />
              <span className="italic text-oro">hablan por nosotros.</span>
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-5 w-5 fill-oro text-oro" />
              ))}
            </div>
            <div>
              <div className="font-mono text-2xl font-semibold tabular text-foreground">4.9</div>
              <div className="text-[11px] uppercase tracking-wider text-foreground/50">promedio</div>
            </div>
          </div>
        </div>

        {/* Reviews grid */}
        {loading ? (
          <div className="grid grid-cols-1 gap-6 py-12 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-48 animate-pulse rounded-xl bg-muted" />
            ))}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.slice(0, 9).map((r, i) => (
              <motion.figure
                key={r.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: Math.min(i * 0.06, 0.4) }}
                className="relative flex flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:border-oro/40 hover:shadow-warm"
              >
                <Quote className="absolute right-5 top-5 h-8 w-8 text-oro/20" />
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={
                        idx < r.rating
                          ? "h-3.5 w-3.5 fill-oro text-oro"
                          : "h-3.5 w-3.5 text-border"
                      }
                    />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/85">
                  &ldquo;{r.comment}&rdquo;
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-oro/15 font-serif text-sm font-semibold text-oro">
                    {r.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{r.name}</div>
                    <div className="text-[11px] uppercase tracking-wider text-foreground/50">
                      Comensal verificado
                    </div>
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
