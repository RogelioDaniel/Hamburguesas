"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Navigation, Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface Location {
  id: string;
  slug: string;
  name: string;
  area: string;
  address: string;
  phone: string;
  hours: string;
  lat: number;
  lng: number;
  capacity: number;
  image: string;
  isFlagship: boolean;
}

export function Locations() {
  const [locations, setLocations] = React.useState<Location[]>([]);
  const [active, setActive] = React.useState<string | null>(null);

  React.useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/locations", { cache: "no-store" });
        const data = await res.json();
        if (data.locations) {
          setLocations(data.locations);
          setActive(data.locations[0]?.id ?? null);
        }
      } catch (e) {
        console.error(e);
      }
    })();
  }, []);

  const activeLoc = locations.find((l) => l.id === active);

  return (
    <section
      id="sucursales"
      className="relative scroll-mt-16 bg-background py-20 sm:py-28"
      aria-label="Sucursales en CDMX"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-6 border-b border-border pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-oro">
              <span className="font-mono tabular">04</span>
              <span className="inline-flex h-px w-10 bg-oro" />
              <span>Sucursales</span>
            </div>
            <h2 className="mt-4 font-display text-4xl font-light leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Cinco puntos en
              <br />
              <span className="italic text-oro">la capital.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-foreground/60">
            De la Roma a Santa Fe. Cada sucursal tiene su propia alma, pero la misma obsesión:
            servirte la mejor hamburguesa que vas a probar hoy.
          </p>
        </div>

        {locations.length === 0 ? (
          <div className="grid grid-cols-1 gap-6 py-12 lg:grid-cols-5">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-32 animate-pulse rounded-xl bg-muted" />
            ))}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* List */}
            <div className="lg:col-span-7">
              <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border">
                {locations.map((loc, i) => (
                  <motion.li
                    key={loc.id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                  >
                    <button
                      onClick={() => setActive(loc.id)}
                      className={cn(
                        "group flex w-full items-center gap-4 px-5 py-5 text-left transition-all",
                        active === loc.id ? "bg-oro/10" : "hover:bg-oro/5"
                      )}
                    >
                      <span className="font-mono text-xs text-oro/60 tabular">
                        0{i + 1}
                      </span>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-serif text-xl font-semibold tracking-tight">
                            {loc.name}
                          </h3>
                          {loc.isFlagship && (
                            <span className="rounded-full bg-oro px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-carbon">
                              Flagship
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs text-foreground/60">{loc.area}</p>
                        <p className="mt-2 hidden text-xs text-foreground/50 sm:block">
                          {loc.address}
                        </p>
                      </div>
                      <Navigation
                        className={cn(
                          "h-4 w-4 shrink-0 transition-all",
                          active === loc.id
                            ? "text-oro translate-x-0 opacity-100"
                            : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"
                        )}
                      />
                    </button>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Detail card */}
            <div className="lg:col-span-5">
              {activeLoc && (
                <motion.div
                  key={activeLoc.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="overflow-hidden rounded-2xl border border-border bg-card shadow-warm"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={activeLoc.image}
                      alt={`Interior sucursal ${activeLoc.name}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 90vw, 40vw"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-carbon-deep/80 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-oro" />
                        <span className="text-xs uppercase tracking-wider text-amate/80">
                          {activeLoc.area}
                        </span>
                      </div>
                      <h3 className="mt-1 font-serif text-3xl font-semibold text-amate">
                        {activeLoc.name}
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-4 p-5">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-oro" />
                      <p className="text-sm text-foreground/80">{activeLoc.address}</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-oro" />
                      <p className="text-sm text-foreground/80">{activeLoc.hours}</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-oro" />
                      <a
                        href={`tel:${activeLoc.phone.replace(/\s/g, "")}`}
                        className="text-sm text-foreground/80 hover:text-oro"
                      >
                        {activeLoc.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-3 border-t border-border pt-4">
                      <div className="flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 fill-oro text-oro" />
                        <span className="text-xs font-semibold tabular">4.9</span>
                      </div>
                      <span className="text-border">·</span>
                      <span className="text-xs text-foreground/60">
                        Capacidad <span className="tabular text-foreground">{activeLoc.capacity}</span> personas
                      </span>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${activeLoc.lat},${activeLoc.lng}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 rounded-full border border-border bg-background px-4 py-2.5 text-center text-xs font-semibold uppercase tracking-wider hover:border-oro hover:text-oro"
                      >
                        Cómo llegar
                      </a>
                      <a
                        href="#reservar"
                        className="flex-1 rounded-full bg-sangre px-4 py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-amate shadow-blood hover:bg-sangre-deep"
                      >
                        Reservar aquí
                      </a>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
