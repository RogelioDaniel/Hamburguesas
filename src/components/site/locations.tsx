"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Navigation, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { Sticker, JellyWave } from "./primitives";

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

function LocationPinMascot() {
  return (
    <motion.svg
      viewBox="0 0 150 190"
      className="location-pin-mascot"
      initial={{ opacity: 0, scale: 0.65, rotate: 12 }}
      whileInView={{ opacity: 1, scale: 1, rotate: [0, -5, 4, 0], y: [0, -10, 2, 0] }}
      viewport={{ once: true, amount: 0.45 }}
      transition={{ duration: 1.2, type: "spring", repeat: 1 }}
      aria-hidden="true"
    >
      <path d="M75 12 C37 12 17 38 20 72 C24 118 75 171 75 171 C75 171 126 118 130 72 C133 38 113 12 75 12Z" fill="#f91814" stroke="#1b1b1b" strokeWidth="10" strokeLinejoin="round" />
      <circle cx="75" cy="70" r="34" fill="#fff4d9" stroke="#1b1b1b" strokeWidth="8" />
      <ellipse cx="63" cy="66" rx="8" ry="11" fill="#fff" stroke="#1b1b1b" strokeWidth="5" />
      <ellipse cx="87" cy="66" rx="8" ry="11" fill="#fff" stroke="#1b1b1b" strokeWidth="5" />
      <circle cx="66" cy="69" r="3" fill="#1b1b1b" />
      <circle cx="90" cy="69" r="3" fill="#1b1b1b" />
      <path d="M65 86 Q75 96 85 86" fill="none" stroke="#1b1b1b" strokeWidth="5" strokeLinecap="round" />
      <path d="M23 79 C9 76 6 66 10 56 M127 79 C141 76 144 66 140 56" fill="none" stroke="#1b1b1b" strokeWidth="7" strokeLinecap="round" />
    </motion.svg>
  );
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
      className="relative scroll-mt-20 overflow-hidden bg-mustard py-24 sm:py-32"
      aria-label="Sucursales en CDMX"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="locations-comic-header flex flex-col gap-6 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="relative">
            <div className="mb-4">
              <Sticker rotate={-7} variant="ink" className="text-2xl sm:text-3xl">
                TAKE AWAY
              </Sticker>
            </div>
            <h2 className="locations-comic-title font-display text-blood stroke-white-md">
              <span className="block">CINCO PUNTOS</span>
              <span className="block">EN LA CAPITAL.</span>
            </h2>
            <LocationPinMascot />
          </div>
          <p className="max-w-md text-body text-ink/85">
            De la Roma a Santa Fe. Cada sucursal tiene su propia alma, pero la misma obsesión.
          </p>
        </div>

        {locations.length === 0 ? (
          <div className="grid grid-cols-1 gap-6 py-12 lg:grid-cols-5">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-32 animate-pulse rounded-2xl bg-ink/10" />
            ))}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* List */}
            <div className="lg:col-span-7">
              <ul className="location-cartoon-list divide-y-2 divide-ink/15 overflow-hidden bg-cream">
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
                        "group flex w-full items-center gap-4 px-5 py-5 text-left transition-colors",
                        active === loc.id ? "bg-blood text-cream" : "hover:bg-blood/10"
                      )}
                    >
                      <span className={cn("font-mono text-sm", active === loc.id ? "text-mustard" : "text-mustard-dark")}>
                        0{i + 1}
                      </span>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-display text-2xl leading-none">
                            {loc.name}
                          </h3>
                          {loc.isFlagship && (
                            <span className="rounded-full bg-mustard-dark px-2 py-0.5 text-[10px] font-bold uppercase text-ink">
                              Flagship
                            </span>
                          )}
                        </div>
                        <p className={cn("mt-1 text-xs", active === loc.id ? "text-cream/70" : "text-ink/60")}>
                          {loc.area}
                        </p>
                        <p className={cn("mt-2 hidden text-xs sm:block", active === loc.id ? "text-cream/70" : "text-ink/50")}>
                          {loc.address}
                        </p>
                      </div>
                      <Navigation
                        className={cn(
                          "h-5 w-5 shrink-0 transition-all",
                          active === loc.id
                            ? "translate-x-0 opacity-100"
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
                  className="location-cartoon-detail overflow-hidden bg-cream"
                >
                  <div className="location-detail-hero relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={activeLoc.image}
                      alt={`Interior sucursal ${activeLoc.name}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 90vw, 40vw"
                    />
                    <div className="location-detail-shade" aria-hidden="true" />
                    <div className="location-detail-heading absolute bottom-4 left-4 right-4">
                      <div className="location-detail-area flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-blood" />
                        <span>{activeLoc.area}</span>
                      </div>
                      <h3 className="location-detail-name mt-2 font-display text-cream leading-none">
                        {activeLoc.name}
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-3 p-5">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blood" />
                      <p className="text-sm text-ink/80">{activeLoc.address}</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-blood" />
                      <p className="text-sm text-ink/80">{activeLoc.hours}</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-blood" />
                      <a href={`tel:${activeLoc.phone.replace(/\s/g, "")}`} className="text-sm text-ink/80 hover:text-blood">
                        {activeLoc.phone}
                      </a>
                    </div>

                    <div className="flex items-center gap-3 border-t-2 border-ink/10 pt-3">
                      <div className="flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 fill-mustard-dark text-mustard-dark" />
                        <span className="font-mono text-xs font-bold">4.9</span>
                      </div>
                      <span>·</span>
                      <span className="text-xs text-ink/60">
                        Capacidad <span className="font-mono">{activeLoc.capacity}</span> personas
                      </span>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${activeLoc.lat},${activeLoc.lng}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 rounded-full border-2 border-ink/20 px-4 py-2.5 text-center text-xs font-bold uppercase text-ink hover:border-blood hover:text-blood"
                      >
                        Cómo llegar
                      </a>
                      <a
                        href="#reservar"
                        className="flex-1 rounded-full bg-blood px-4 py-2.5 text-center text-xs font-bold uppercase text-cream hover:bg-ink"
                      >
                        Reservar aquí
                      </a>
                    </div>

                    {/* Interactive map */}
                    <div className="mt-4 overflow-hidden rounded-xl border-2 border-ink/15">
                      <iframe
                        title={`Mapa de ${activeLoc.name}`}
                        src={`https://www.openstreetmap.org/export/embed.html?bbox=${activeLoc.lng - 0.01}%2C${activeLoc.lat - 0.008}%2C${activeLoc.lng + 0.01}%2C${activeLoc.lat + 0.008}&layer=mapnik&marker=${activeLoc.lat}%2C${activeLoc.lng}`}
                        className="h-48 w-full"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        )}
      </div>

      <JellyWave position="bottom" fill="#F5E3CD" />
    </section>
  );
}
