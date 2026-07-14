"use client";

import * as React from "react";
import Link from "next/link";
import { Flame, Instagram, Facebook, Twitter, MapPin, Phone, Mail } from "lucide-react";
import { Marquee } from "./marquee";

const FOOTER_LINKS = [
  {
    title: "Carta",
    links: [
      { label: "Menú completo", href: "#menu" },
      { label: "Burgers de autor", href: "#menu" },
      { label: "Vegetarianas", href: "#menu" },
      { label: "Promociones", href: "#" },
    ],
  },
  {
    title: "Casas",
    links: [
      { label: "Roma Norte", href: "#sucursales" },
      { label: "Polanco", href: "#sucursales" },
      { label: "Condesa", href: "#sucursales" },
      { label: "Coyoacán", href: "#sucursales" },
      { label: "Santa Fe", href: "#sucursales" },
    ],
  },
  {
    title: "Carne Viva",
    links: [
      { label: "Filosofía", href: "#filosofia" },
      { label: "Ingredientes", href: "#ingredientes" },
      { label: "Reservaciones", href: "#reservar" },
      { label: "Trabaja con nosotros", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden bg-carbon text-amate">
      {/* Top marquee */}
      <div className="border-y border-amate/10 py-4 text-amate/70">
        <Marquee
          items={[
            "Carne Angus",
            "Fuego a leña",
            "Producto mexicano",
            "Sin conservadores",
            "Hecho en CDMX",
            "Desde MMXIX",
          ]}
          separator="✦"
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2">
              <Flame className="h-7 w-7 text-sangre" strokeWidth={2.4} />
              <span className="font-serif text-2xl font-semibold">
                Carne<span className="text-oro">Viva</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-amate/60">
              Hamburguesería mexicana de autor. Carne Angus, fuego a leña y producto local.
              Hecho en la Ciudad de México desde 2019.
            </p>

            <div className="mt-6 space-y-2 text-sm text-amate/70">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-oro" />
                <span>Av. Álvaro Obregón 158, Roma Norte, CDMX</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-oro" />
                <a href="tel:+525555110404" className="hover:text-oro">
                  +52 55 5511 0404
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-oro" />
                <a href="mailto:hola@carneviva.mx" className="hover:text-oro">
                  hola@carneviva.mx
                </a>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3">
              {[
                { Icon: Instagram, href: "#", label: "Instagram" },
                { Icon: Facebook, href: "#", label: "Facebook" },
                { Icon: Twitter, href: "#", label: "Twitter" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-amate/20 text-amate/70 transition-all hover:border-oro hover:bg-oro/10 hover:text-oro"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-6 lg:grid-cols-3">
            {FOOTER_LINKS.map((col) => (
              <div key={col.title}>
                <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-oro">
                  {col.title}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="text-sm text-amate/70 transition-colors hover:text-oro"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Hours */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-oro">
              Horario
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-amate/70">
              <li className="flex justify-between gap-2">
                <span>Lun–Jue</span>
                <span className="tabular text-amate/90">13:00–24:00</span>
              </li>
              <li className="flex justify-between gap-2">
                <span>Vie–Sáb</span>
                <span className="tabular text-amate/90">13:00–02:00</span>
              </li>
              <li className="flex justify-between gap-2">
                <span>Domingo</span>
                <span className="tabular text-amate/90">13:00–23:00</span>
              </li>
            </ul>
            <div className="mt-4 flex items-center gap-2 rounded-full bg-cilantro/15 px-3 py-1.5">
              <span className="h-2 w-2 rounded-full bg-cilantro animate-pulse" />
              <span className="text-[11px] font-semibold uppercase tracking-wider text-cilantro">
                Abierto ahora
              </span>
            </div>
          </div>
        </div>

        {/* Big logo */}
        <div className="mt-16 border-t border-amate/10 pt-12">
          <div
            className="font-display text-[clamp(4rem,18vw,16rem)] font-light leading-[0.8] tracking-tighter text-amate/[0.04]"
            aria-hidden
          >
            CarneViva
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-amate/10 pt-6 text-xs text-amate/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Carne Viva. Todos los derechos reservados.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-oro">
              Aviso de privacidad
            </a>
            <a href="#" className="hover:text-oro">
              Términos
            </a>
            <a href="#" className="hover:text-oro">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
