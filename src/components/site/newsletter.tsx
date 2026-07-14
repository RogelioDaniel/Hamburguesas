"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Mail, Loader2, CheckCircle2, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { Marquee } from "./marquee";

const PERKS = [
  "Acceso anticipado a burgers de temporada",
  "Descuentos exclusivos cada mes",
  "Invitaciones a cenas de maridaje",
  "Recetas del chef Mateo",
];

export function Newsletter() {
  const [email, setEmail] = React.useState("");
  const [name, setName] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [done, setDone] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name: name || null, source: "section" }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "No pudimos registrarte");
        return;
      }
      setDone(true);
      toast.success("¡Bienvenido a la mesa!", {
        description: "Te enviaremos novedades pronto.",
      });
    } catch {
      toast.error("Error de red");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative overflow-hidden bg-oro py-16 text-carbon sm:py-20">
      {/* Marquee top */}
      <div className="absolute inset-x-0 top-0 border-b border-carbon/20 py-3 text-carbon/70">
        <Marquee items={PERKS} separator="✦" />
      </div>

      <div className="mx-auto mt-12 max-w-3xl px-4 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4 flex justify-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-carbon/10">
              <Mail className="h-5 w-5" />
            </div>
          </div>
          <h2 className="font-display text-3xl font-light leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Únete a la mesa de Carne Viva
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm text-carbon/70">
            Suscríbete y recibe promociones, lanzamientos y secretos del chef antes que nadie.
          </p>

          {done ? (
            <div className="mx-auto mt-8 flex max-w-md items-center justify-center gap-3 rounded-full bg-carbon px-6 py-4 text-amate">
              <CheckCircle2 className="h-5 w-5 text-cilantro" />
              <span className="text-sm font-semibold">¡Suscripción confirmada!</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tucorreo@ejemplo.com"
                className="h-12 flex-1 rounded-full border border-carbon/30 bg-carbon/5 px-5 text-sm text-carbon placeholder:text-carbon/40 focus:border-carbon focus:outline-none focus:ring-2 focus:ring-carbon/30"
              />
              <button
                type="submit"
                disabled={loading}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-carbon px-6 text-sm font-semibold text-amate shadow-warm transition-all hover:bg-carbon-deep disabled:opacity-60"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    Suscribirme
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          )}
          <p className="mt-4 text-[11px] text-carbon/60">
            Sin spam. Cancela cuando quieras. Tu correo está seguro con nosotros.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
