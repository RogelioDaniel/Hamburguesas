"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { CalendarCheck, Loader2, CheckCircle2, Users, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Sticker } from "./primitives";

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

function ReservationMascot() {
  return (
    <svg viewBox="0 0 150 135" className="reservation-mascot" aria-hidden="true">
      <path d="M31 36 C31 20 44 12 58 17 L61 31 M119 36 C119 20 106 12 92 17 L89 31" fill="none" stroke="#1b1b1b" strokeWidth="9" strokeLinecap="round" />
      <rect x="22" y="30" width="106" height="91" rx="22" fill="#fff4d9" stroke="#1b1b1b" strokeWidth="9" />
      <path d="M22 59 H128" stroke="#1b1b1b" strokeWidth="9" />
      <path d="M40 76 H57 M67 76 H84 M94 76 H111 M40 94 H57 M94 94 H111" stroke="#f91814" strokeWidth="9" strokeLinecap="round" />
      <ellipse cx="67" cy="98" rx="7" ry="9" fill="#fff" stroke="#1b1b1b" strokeWidth="4" />
      <ellipse cx="88" cy="98" rx="7" ry="9" fill="#fff" stroke="#1b1b1b" strokeWidth="4" />
      <circle cx="69" cy="100" r="3" fill="#1b1b1b" />
      <circle cx="90" cy="100" r="3" fill="#1b1b1b" />
      <path d="M71 112 Q78 119 85 112" fill="none" stroke="#1b1b1b" strokeWidth="4" strokeLinecap="round" />
      <path d="M23 76 C9 70 6 58 11 49 M127 76 C141 70 144 58 139 49" fill="none" stroke="#1b1b1b" strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}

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
      toast.error("Error de red");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="reservar"
      className="relative scroll-mt-20 overflow-hidden bg-cream py-24 sm:py-32"
      aria-label="Reservaciones"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-4">
              <Sticker rotate={-7} variant="mustard-dark" className="text-2xl sm:text-3xl">
                RESERVA
              </Sticker>
            </div>
            <h2 className="reservation-comic-title font-display text-blood stroke-white-md">
              <span className="block">APARTA TU</span>
              <span className="block text-mustard-dark">LUGAR JUNTO</span>
              <span className="block">AL FUEGO.</span>
            </h2>
            <p className="mt-6 max-w-md text-body text-ink/80">
              Mesas limitadas cada turno. Confirma tu reserva en menos de un minuto.
            </p>

            <div className="mt-10 space-y-3">
              {[
                { icon: Clock, t: "Confirmación inmediata", s: "Sin esperas ni llamadas" },
                { icon: Users, t: "Mesas de 1 a 20 personas", s: "Grupos bienvenidos con aviso" },
                { icon: MapPin, t: "5 sucursales en CDMX", s: "Elige la más cercana" },
              ].map((f) => (
                <div key={f.t} className="reservation-feature flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blood/10">
                    <f.icon className="h-5 w-5 text-blood" />
                  </div>
                  <div>
                    <div className="font-bold">{f.t}</div>
                    <div className="text-sm text-ink/60">{f.s}</div>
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
            className="reservation-cartoon-card p-6 sm:p-8"
          >
            <div className="reservation-form-header">
              <ReservationMascot />
              <div>
                <span>Agenda de la casa</span>
                <h3>Tu mesa está casi lista</h3>
                <p>Llena el ticket y nosotros encendemos la plancha.</p>
              </div>
            </div>
            {success ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle2 className="h-20 w-20 text-blood" strokeWidth={1.5} />
                <h3 className="mt-6 font-display text-4xl text-blood stroke-white-sm">
                  ¡Reserva confirmada!
                </h3>
                <p className="mt-3 max-w-xs text-sm text-ink/70">
                  Recibirás un correo con los detalles.
                </p>
                <Button
                  variant="outline"
                  className="mt-8 rounded-full border-2 border-blood text-blood hover:bg-blood hover:text-cream"
                  onClick={() => setSuccess(false)}
                >
                  Hacer otra reserva
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="name" className="text-xs uppercase tracking-wide text-ink/70">
                      Nombre
                    </Label>
                    <Input id="name" name="name" required minLength={2} placeholder="Tu nombre" className="rounded-xl border-2 border-ink/15 bg-cream/50" />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="phone" className="text-xs uppercase tracking-wide text-ink/70">
                      Teléfono
                    </Label>
                    <Input id="phone" name="phone" type="tel" required placeholder="+52 55 ..." className="rounded-xl border-2 border-ink/15 bg-cream/50" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-xs uppercase tracking-wide text-ink/70">
                    Correo
                  </Label>
                  <Input id="email" name="email" type="email" required placeholder="tucorreo@ejemplo.com" className="rounded-xl border-2 border-ink/15 bg-cream/50" />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="locationId" className="text-xs uppercase tracking-wide text-ink/70">
                    Sucursal
                  </Label>
                  <select id="locationId" name="locationId" required defaultValue="" className="h-10 w-full rounded-xl border-2 border-ink/15 bg-cream/50 px-3 focus:outline-none focus:border-blood">
                    <option value="" disabled>Elige sucursal</option>
                    {locations.map((l) => (
                      <option key={l.id} value={l.id}>{l.name} — {l.area}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="date" className="text-xs uppercase tracking-wide text-ink/70">Fecha</Label>
                    <Input id="date" name="date" type="date" required min={today} defaultValue={today} className="rounded-xl border-2 border-ink/15 bg-cream/50" />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="time" className="text-xs uppercase tracking-wide text-ink/70">Hora</Label>
                    <select id="time" name="time" required defaultValue="19:00" className="h-10 w-full rounded-xl border-2 border-ink/15 bg-cream/50 px-3 focus:outline-none focus:border-blood">
                      {TIMES.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="partySize" className="text-xs uppercase tracking-wide text-ink/70">Personas</Label>
                    <Input id="partySize" name="partySize" type="number" min={1} max={20} defaultValue={2} required className="rounded-xl border-2 border-ink/15 bg-cream/50 font-mono" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="occasion" className="text-xs uppercase tracking-wide text-ink/70">Ocasión</Label>
                  <select id="occasion" name="occasion" defaultValue="Cena casual" className="h-10 w-full rounded-xl border-2 border-ink/15 bg-cream/50 px-3 focus:outline-none focus:border-blood">
                    {OCCASIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="notes" className="text-xs uppercase tracking-wide text-ink/70">Notas</Label>
                  <Textarea id="notes" name="notes" rows={2} placeholder="Alergias, silla para bebé..." className="resize-none rounded-xl border-2 border-ink/15 bg-cream/50" />
                </div>

                <Button type="submit" disabled={submitting} className="h-14 w-full rounded-full bg-blood text-cream hover:bg-ink">
                  {submitting ? (
                    <><Loader2 className="mr-2 h-5 w-5 animate-spin" />Procesando...</>
                  ) : (
                    <><CalendarCheck className="mr-2 h-5 w-5" />Confirmar reserva</>
                  )}
                </Button>
                <p className="text-center text-xs text-ink/50">
                  Al reservar aceptas nuestra política de cancelación (24h).
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
