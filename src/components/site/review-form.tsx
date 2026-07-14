"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Star, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Sticker } from "./primitives";
import { cn } from "@/lib/utils";

interface Burger {
  id: string;
  name: string;
}

export function ReviewForm({ burgers }: { burgers: Burger[] }) {
  const [rating, setRating] = React.useState(5);
  const [hover, setHover] = React.useState(0);
  const [submitting, setSubmitting] = React.useState(false);
  const [success, setSuccess] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    const fd = new FormData(e.currentTarget);
    const payload = {
      burgerId: fd.get("burgerId"),
      name: fd.get("name"),
      rating,
      comment: fd.get("comment"),
    };

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "No pudimos enviar tu reseña");
        return;
      }
      setSuccess(true);
      toast.success("¡Gracias por tu reseña!", {
        description: "Se publicó automáticamente.",
      });
    } catch {
      toast.error("Error de red");
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-mustard-dark/30 bg-cream/50 p-8 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-mustard">
          <Star className="h-8 w-8 fill-ink text-ink" />
        </div>
        <h3 className="mt-4 font-display text-3xl text-blood stroke-white-sm">¡Gracias!</h3>
        <p className="mt-2 text-sm text-ink/70">Tu reseña se publicó y suma al promedio.</p>
        <Button
          variant="outline"
          className="mt-6 rounded-full border-2 border-blood text-blood hover:bg-blood hover:text-cream"
          onClick={() => setSuccess(false)}
        >
          Escribir otra
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border-2 border-blood/20 bg-cream/50 p-6 backdrop-blur sm:p-8"
    >
      <div className="mb-4">
        <Sticker rotate={-5} variant="mustard-dark" className="text-xl">
          CUÉNTANOS
        </Sticker>
      </div>
      <h3 className="font-display text-3xl text-blood stroke-white-sm leading-none">
        Deja tu reseña
      </h3>
      <p className="mt-2 text-sm text-ink/60">
        Tu opinión cuenta. Se publica al instante.
      </p>

      <div className="mt-6 space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="name" className="text-xs uppercase tracking-wide text-ink/70">
            Nombre
          </Label>
          <Input
            id="name"
            name="name"
            required
            minLength={2}
            placeholder="Tu nombre"
            className="rounded-xl border-2 border-ink/15 bg-cream"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="burgerId" className="text-xs uppercase tracking-wide text-ink/70">
            ¿Cuál probaste?
          </Label>
          <select
            id="burgerId"
            name="burgerId"
            required
            defaultValue=""
            className="h-10 w-full rounded-xl border-2 border-ink/15 bg-cream px-3 focus:outline-none focus:border-blood"
          >
            <option value="" disabled>Elige una burger</option>
            {burgers.map((b) => (
              <option key={b.id} value={b.id}>{b.name}</option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs uppercase tracking-wide text-ink/70">
            Calificación
          </Label>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setRating(n)}
                onMouseEnter={() => setHover(n)}
                onMouseLeave={() => setHover(0)}
                aria-label={`${n} estrellas`}
                className="rounded p-1 transition-transform hover:scale-110"
              >
                <Star
                  className={cn(
                    "h-8 w-8 transition-all",
                    n <= (hover || rating)
                      ? "fill-mustard-dark text-mustard-dark"
                      : "text-ink/25"
                  )}
                />
              </button>
            ))}
            <span className="ml-2 font-mono text-sm font-bold text-ink">
              {rating}/5
            </span>
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="comment" className="text-xs uppercase tracking-wide text-ink/70">
            Tu reseña
          </Label>
          <Textarea
            id="comment"
            name="comment"
            required
            minLength={5}
            maxLength={500}
            rows={3}
            placeholder="¿Qué te pareció? ¿La pedirías de nuevo?"
            className="resize-none rounded-xl border-2 border-ink/15 bg-cream"
          />
        </div>

        <Button
          type="submit"
          disabled={submitting}
          className="h-12 w-full rounded-full bg-blood text-cream hover:bg-ink"
        >
          {submitting ? (
            <><Loader2 className="mr-2 h-5 w-5 animate-spin" />Enviando...</>
          ) : (
            <><Send className="mr-2 h-4 w-4" />Publicar reseña</>
          )}
        </Button>
      </div>
    </form>
  );
}
