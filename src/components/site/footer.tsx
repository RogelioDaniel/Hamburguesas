"use client";

import * as React from "react";
import Link from "next/link";
import { Flame, Instagram, Facebook, Twitter, MapPin, Phone, Mail } from "lucide-react";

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
    <footer className="relative mt-auto overflow-hidden bg-cream text-ink">
      {/* Top marquee */}
      <div className="border-y-2 border-ink/15 py-3 text-ink/80">
        <div className="flex w-max animate-marquee-x">
          {["Carne Angus", "Fuego a leña", "Producto mexicano", "Sin conservadores", "Hecho en CDMX", "Desde MMXIX"].map((t, i) => (
            <span key={i} className="mx-6 inline-flex items-center gap-6 text-lg uppercase">
              {t}
              <span className="text-blood">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2">
              <Flame className="h-8 w-8 text-blood" strokeWidth={2.4} />
              <span className="font-display text-4xl text-blood stroke-white-sm">
                CarneViva
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-body text-ink/70">
              Hamburguesería mexicana de autor. Carne Angus, fuego a leña y producto local. Hecho en CDMX desde 2019.
            </p>

            <div className="mt-6 space-y-2 text-sm text-ink/70">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-blood" />
                <span>Av. Álvaro Obregón 158, Roma Norte, CDMX</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-blood" />
                <a href="tel:+525555110404" className="hover:text-blood">+52 55 5511 0404</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-blood" />
                <a href="mailto:hola@carneviva.mx" className="hover:text-blood">hola@carneviva.mx</a>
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
                  className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink/20 text-ink/70 transition-all hover:border-blood hover:bg-blood hover:text-cream"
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
                <h4 className="font-display text-xl text-blood">{col.title}</h4>
                <ul className="mt-4 space-y-2">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="text-sm uppercase text-ink/70 transition-colors hover:text-blood">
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
            <h4 className="font-display text-xl text-blood">Horario</h4>
            <ul className="mt-4 space-y-2 text-sm text-ink/70">
              <li className="flex justify-between gap-2">
                <span>Lun–Jue</span>
                <span className="font-mono text-ink/90">13:00–24:00</span>
              </li>
              <li className="flex justify-between gap-2">
                <span>Vie–Sáb</span>
                <span className="font-mono text-ink/90">13:00–02:00</span>
              </li>
              <li className="flex justify-between gap-2">
                <span>Domingo</span>
                <span className="font-mono text-ink/90">13:00–23:00</span>
              </li>
            </ul>
            <div className="mt-4 flex items-center gap-2 rounded-full bg-blood px-3 py-1.5">
              <span className="h-2 w-2 rounded-full bg-mustard animate-pulse" />
              <span className="text-xs font-bold uppercase text-cream">Abierto ahora</span>
            </div>
          </div>
        </div>

        {/* Big wordmark */}
        <div className="mt-16 border-t-2 border-ink/15 pt-12">
          <div
            className="font-display text-blood stroke-white-xl text-center h-mega"
            aria-hidden
          >
            CARNEVIVA
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t-2 border-ink/15 pt-6 text-xs uppercase text-ink/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Carne Viva. Todos los derechos reservados.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-blood">Privacidad</a>
            <a href="#" className="hover:text-blood">Términos</a>
            <a href="#" className="hover:text-blood">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
