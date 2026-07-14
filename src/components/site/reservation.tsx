"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { CalendarCheck, Loader2, CheckCircle2, Users, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

interface Location {
  id: string;
  name: string;
  area: string;
}

const TIMES = [
  "13:00", "13:30", "14:00", "14:30", "15:00", "15:30",
  "16:00", "16:30", "17:00", "18:00", "18:30",
  "19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00",
];

const OCCASIONS = ["Cena casual", "Cita", "Cumpleaños", "Aniversario", "Negocios", "Otro"];

export function Reservation() {
  const [locations, setLocations] = React.useState<Location[]>([]);
  const [submitting, setSubmitting] = React.useState(false);
  const [success, setSuccess] = React.useState(false);

  React.useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/locations", { cache: "no-store" });
        const data = await res.json();
        if (data.locations) {
          setLocations(data.locations.map((l: Location) => ({ id: l.id, name: l.name, area: l.area })));
        }
      } catch (e) {
        console.error(e);
      }
    })();
  }, []);

  const today = new Date().toISOString().split("T")[0];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: fd.get("name"),
      email: fd.get("email"),
      phone: fd.get("phone"),
      locationId: fd.get("locationId"),
      date: fd.get("date"),
      time: fd.get("time"),
      partySize: Number(fd.get("partySize")),
      occasion: fd.get("occasion"),
      notes: fd.get("notes"),
    };

    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "No pudimos procesar tu reserva");
        return;
      }
      setSuccess(true);
      toast.success("Reserva confirmada", {
        description: `${data.reservation.location.name} · ${payload.date} ${payload.time}`,
      });
    } catch {
      toast.error("Error de red. Intenta nuevamente.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="reservar"
      className="relative scroll-mt-16 overflow-hidden bg-sangre-deep py-20 text-amate sm:py-28"
      aria-label="Reservaciones"
    >
      {/* Atmosphere */}
      <div className="pointer-events-none absolute inset-0 bg-radial-gold opacity-20" aria-hidden />
      <div className="pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-overlay">
        <div className="h-full w-full bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.4),transparent_50%)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-oro">
              <span className="font-mono tabular">05</span>
              <span className="inline-flex h-px w-10 bg-oro" />
              <span>Reservaciones</span>
            </div>
            <h2 className="mt-6 font-display text-4xl font-light leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Aparta tu lugar
              <br />
              <span className="italic text-oro">junto al fuego.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-amate/70">
              Mesas limitadas cada turno. Confirma tu reserva en menos de un minuto. Te
              enviaremos la confirmación por correo y WhatsApp.
            </p>

            <div className="mt-10 space-y-3">
              {[
                { icon: Clock, t: "Confirmación inmediata", s: "Sin esperas ni llamadas" },
                { icon: Users, t: "Mesas de 1 a 20 personas", s: "Grupos bienvenidos con aviso" },
                { icon: MapPin, t: "5 sucursales en CDMX", s: "Elige la más cercana" },
              ].map((f) => (
                <div key={f.t} className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-oro/15">
                    <f.icon className="h-4 w-4 text-oro" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{f.t}</div>
                    <div className="text-xs text-amate/60">{f.s}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="rounded-2xl border border-oro/30 bg-carbon/40 p-6 backdrop-blur-xl sm:p-8"
          >
            {success ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle2 className="h-16 w-16 text-cilantro" strokeWidth={1.5} />
                <h3 className="mt-6 font-serif text-3xl font-semibold text-amate">
                  ¡Reserva confirmada!
                </h3>
                <p className="mt-3 max-w-xs text-sm text-amate/70">
                  Recibirás un correo con los detalles. Te esperamos en la sucursal elegida.
                </p>
                <Button
                  variant="outline"
                  className="mt-8 rounded-full border-oro/40 text-amate hover:bg-oro/10 hover:text-oro"
                  onClick={() => setSuccess(false)}
                >
                  Hacer otra reserva
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="name" className="text-xs uppercase tracking-wider text-amate/70">
                      Nombre
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      required
                      minLength={2}
                      placeholder="Tu nombre"
                      className="border-oro/20 bg-carbon/40 text-amate placeholder:text-amate/30"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="phone" className="text-xs uppercase tracking-wider text-amate/70">
                      Teléfono
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="+52 55 ..."
                      className="border-oro/20 bg-carbon/40 text-amate placeholder:text-amate/30"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-xs uppercase tracking-wider text-amate/70">
                    Correo
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="tucorreo@ejemplo.com"
                    className="border-oro/20 bg-carbon/40 text-amate placeholder:text-amate/30"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="locationId" className="text-xs uppercase tracking-wider text-amate/70">
                    Sucursal
                  </Label>
                  <select
                    id="locationId"
                    name="locationId"
                    required
                    defaultValue=""
                    className="h-10 w-full rounded-md border border-oro/20 bg-carbon/40 px-3 text-amate focus:outline-none focus:ring-2 focus:ring-oro"
                  >
                    <option value="" disabled className="text-amate/50">
                      Elige sucursal
                    </option>
                    {locations.map((l) => (
                      <option key={l.id} value={l.id} className="text-carbon">
                        {l.name} — {l.area}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="date" className="text-xs uppercase tracking-wider text-amate/70">
                      Fecha
                    </Label>
                    <Input
                      id="date"
                      name="date"
                      type="date"
                      required
                      min={today}
                      defaultValue={today}
                      className="border-oro/20 bg-carbon/40 text-amate"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="time" className="text-xs uppercase tracking-wider text-amate/70">
                      Hora
                    </Label>
                    <select
                      id="time"
                      name="time"
                      required
                      defaultValue="19:00"
                      className="h-10 w-full rounded-md border border-oro/20 bg-carbon/40 px-3 text-amate focus:outline-none focus:ring-2 focus:ring-oro"
                    >
                      {TIMES.map((t) => (
                        <option key={t} value={t} className="text-carbon">
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="partySize" className="text-xs uppercase tracking-wider text-amate/70">
                      Personas
                    </Label>
                    <Input
                      id="partySize"
                      name="partySize"
                      type="number"
                      min={1}
                      max={20}
                      defaultValue={2}
                      required
                      className="border-oro/20 bg-carbon/40 text-amate tabular"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="occasion" className="text-xs uppercase tracking-wider text-amate/70">
                    Ocasión
                  </Label>
                  <select
                    id="occasion"
                    name="occasion"
                    defaultValue="Cena casual"
                    className="h-10 w-full rounded-md border border-oro/20 bg-carbon/40 px-3 text-amate focus:outline-none focus:ring-2 focus:ring-oro"
                  >
                    {OCCASIONS.map((o) => (
                      <option key={o} value={o} className="text-carbon">
                        {o}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="notes" className="text-xs uppercase tracking-wider text-amate/70">
                    Notas (alergias, silla para bebé, etc.)
                  </Label>
                  <Textarea
                    id="notes"
                    name="notes"
                    rows={2}
                    placeholder="Opcional"
                    className="resize-none border-oro/20 bg-carbon/40 text-amate placeholder:text-amate/30"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={submitting}
                  className="h-12 w-full rounded-full bg-oro text-carbon shadow-gold hover:bg-oro-soft disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Procesando...
                    </>
                  ) : (
                    <>
                      <CalendarCheck className="mr-2 h-4 w-4" />
                      Confirmar reserva
                    </>
                  )}
                </Button>
                <p className="text-center text-[11px] text-amate/50">
                  Al reservar aceptas nuestra política de cancelación (24 h de anticipación).
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
