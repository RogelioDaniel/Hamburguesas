"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Mail, Loader2, CheckCircle2, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { Sticker } from "./primitives";

const PERKS = [
  "Acceso anticipado a burgers de temporada",
  "Descuentos exclusivos cada mes",
  "Invitaciones a cenas de maridaje",
  "Recetas del chef Mateo",
];

export function Newsletter() {
  const [email, setEmail] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [done, setDone] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "section" }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "No pudimos registrarte");
        return;
      }
      setDone(true);
      toast.success("¡Bienvenido a la mesa!");
    } catch {
      toast.error("Error de red");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative overflow-hidden bg-mustard-dark py-20 text-ink sm:py-24">
      {/* Top marquee */}
      <div className="absolute inset-x-0 top-0 border-b-2 border-ink/20 py-3 text-ink/80">
        <div className="flex w-max animate-marquee-x">
          {[...PERKS, ...PERKS].map((p, i) => (
            <span key={i} className="mx-6 inline-flex items-center gap-6 text-lg uppercase">
              {p}
              <span className="text-blood">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-3xl px-4 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-6 flex justify-center">
            <Sticker rotate={-7} variant="mustard" className="text-2xl sm:text-3xl">
              NEWSLETTER
            </Sticker>
          </div>
          <h2 className="font-display text-ink stroke-mustard-sm h-section">
            <span className="block">ÚNETE A LA</span>
            <span className="block">MESA DE</span>
            <span className="block text-cream">CARNE VIVA</span>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-body text-ink/80">
            Suscríbete y recibe promociones, lanzamientos y secretos del chef antes que nadie.
          </p>

          {done ? (
            <div className="mx-auto mt-8 flex max-w-md items-center justify-center gap-3 rounded-full bg-ink px-6 py-4 text-cream">
              <CheckCircle2 className="h-5 w-5 text-mustard" />
              <span className="font-bold">¡Suscripción confirmada!</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tucorreo@ejemplo.com"
                className="h-12 flex-1 rounded-full border-2 border-ink/30 bg-cream/30 px-5 text-base text-ink placeholder:text-ink/40 focus:border-ink focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-blood px-6 font-bold uppercase text-cream transition-all hover:bg-ink disabled:opacity-60"
              >
                {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : (
                  <>Suscribirme <ArrowRight className="h-4 w-4" /></>
                )}
              </button>
            </form>
          )}
          <p className="mt-4 text-xs text-ink/60">
            Sin spam. Cancela cuando quieras.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
