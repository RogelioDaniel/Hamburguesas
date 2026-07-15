"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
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
  const reduceMotion = useReducedMotion();

  return (
    <footer className="burger-footer relative mt-auto overflow-hidden text-ink">
      <motion.div
        className="footer-bun-cap"
        initial={reduceMotion ? false : { y: 54, scaleY: 0.72 }}
        whileInView={{ y: 0, scaleY: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.75, ease: [0.34, 1.56, 0.64, 1] }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 1600 170" preserveAspectRatio="none">
          <path d="M-10 128 C180 63 418 33 800 32 C1182 33 1420 63 1610 128 L1610 174 L-10 174Z" fill="#e7a447" stroke="#1b1b1b" strokeWidth="9" />
          <path d="M83 125 C335 77 545 62 800 62 C1055 62 1265 77 1517 125" fill="none" stroke="#f5cb70" strokeWidth="22" strokeLinecap="round" opacity=".92" />
          <path d="M112 145 C380 112 602 104 800 104 C998 104 1220 112 1488 145" fill="none" stroke="#c97a30" strokeWidth="10" strokeLinecap="round" opacity=".68" />
        </svg>
        <span>Pan inferior · último bocado</span>
      </motion.div>

      <div className="burger-footer-ticket border-y-[3px] border-ink px-4 py-3">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-1 text-sm font-bold uppercase tracking-[0.12em] text-ink/80">
          {["Carne Angus", "Fuego a leña", "Producto mexicano", "Hecho en CDMX"].map((text) => (
            <span key={text}>{text}</span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-10 lg:py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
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
                  className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink/20 text-ink/70 transition-all hover:border-blood hover:bg-blood hover:text-cream"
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
              <span className="h-2 w-2 rounded-full bg-mustard" />
              <span className="text-xs font-bold uppercase text-cream">Abierto ahora</span>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t-2 border-ink/15 pt-8">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <div className="font-display text-6xl leading-none text-blood stroke-white-md sm:text-7xl" aria-hidden="true">
              CARNE VIVA
            </div>
            <p className="max-w-xs text-center text-sm uppercase tracking-[0.16em] text-ink/65 sm:text-right">
              El pan inferior. Llegaste hasta el último bocado.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t-2 border-ink/15 pt-5 text-xs uppercase text-ink/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Carne Viva. Todos los derechos reservados.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-blood">Privacidad</a>
            <a href="#" className="hover:text-blood">Términos</a>
            <a href="#" className="hover:text-blood">Cookies</a>
          </div>
        </div>

        <div
          className="footer-return-sentinel"
          data-footer-return-sentinel
          aria-hidden="true"
        />
      </div>
    </footer>
  );
}
