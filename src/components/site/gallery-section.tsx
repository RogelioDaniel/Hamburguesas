"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Instagram, Heart, MessageCircle } from "lucide-react";
import { Sticker } from "./primitives";

interface GalleryItem {
  src: string;
  alt: string;
  likes: number;
  comments: number;
  caption: string;
  span?: boolean;
}

const GALLERY: GalleryItem[] = [
  {
    src: "/images/burger-toreada.png",
    alt: "La Toreada - burger de la casa",
    likes: 1240,
    comments: 89,
    caption: "La Toreada en todo su esplendor.",
    span: true,
  },
  {
    src: "/images/ing-chile-ancho.png",
    alt: "Chile ancho seco",
    likes: 432,
    comments: 21,
    caption: "Chile ancho de Puebla, secado al sol.",
  },
  {
    src: "/images/burger-cochinita.png",
    alt: "Cochinita burger",
    likes: 876,
    comments: 54,
    caption: "Cochinita pibil: 24 horas en achiote.",
  },
  {
    src: "/images/ing-aguacate.png",
    alt: "Aguacate hass",
    likes: 521,
    comments: 32,
    caption: "Aguacate hass de Michoacán.",
  },
  {
    src: "/images/burger-volcan.png",
    alt: "Volcán burger picante",
    likes: 945,
    comments: 67,
    caption: "El Volcán: para los valientes.",
    span: true,
  },
  {
    src: "/images/ing-cilantro.png",
    alt: "Cilantro fresco",
    likes: 234,
    comments: 12,
    caption: "Cilantro hidropónico, cosecha del día.",
  },
  {
    src: "/images/burger-negra.png",
    alt: "La Negra burger",
    likes: 689,
    comments: 41,
    caption: "La Negra: carbón, ajo negro y gruyere.",
  },
  {
    src: "/images/ing-queso-oaxaca.png",
    alt: "Queso Oaxaca",
    likes: 378,
    comments: 19,
    caption: "Queso Oaxaca deshilachado a mano.",
  },
];

export function GallerySection() {
  return (
    <section
      id="galeria"
      className="relative scroll-mt-20 overflow-hidden bg-cream py-20 sm:py-24"
      aria-label="Galería"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-4">
              <Sticker rotate={-7} variant="red" className="text-2xl sm:text-3xl">
                @CARNEVIVA
              </Sticker>
            </div>
            <h2 className="font-display text-blood stroke-white-md h-section">
              <span className="block">SIGUE LA</span>
              <span className="block text-mustard-dark">COCCIÓN.</span>
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-blood px-5 py-2.5 font-bold uppercase text-cream transition-all hover:bg-ink"
            >
              <Instagram className="h-5 w-5" />
              Síguenos
            </a>
          </div>
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {GALLERY.map((item, i) => (
            <motion.figure
              key={item.src}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              className={`group relative overflow-hidden rounded-2xl bg-carbon ${item.span ? "col-span-2 row-span-2" : ""}`}
              style={{ aspectRatio: item.span ? "1 / 1" : "1 / 1" }}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 640px) 50vw, 25vw"
                style={{ mixBlendMode: "multiply" }}
              />
              {/* Overlay */}
              <figcaption className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-carbon-deep/90 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="flex items-center gap-1 self-end rounded-full bg-cream/90 px-2 py-1">
                  <Instagram className="h-3 w-3 text-blood" />
                </div>
                <div>
                  <p className="mb-2 text-xs text-cream/90">{item.caption}</p>
                  <div className="flex items-center gap-3 text-cream">
                    <span className="flex items-center gap-1 text-xs font-bold">
                      <Heart className="h-3.5 w-3.5 fill-blood text-blood" />
                      {new Intl.NumberFormat("es-MX").format(item.likes)}
                    </span>
                    <span className="flex items-center gap-1 text-xs font-bold">
                      <MessageCircle className="h-3.5 w-3.5" />
                      {item.comments}
                    </span>
                  </div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-8 rounded-2xl border-2 border-ink/15 bg-white/50 p-6"
        >
          <div className="text-center">
            <div className="font-display text-3xl text-blood stroke-white-sm">12.4K</div>
            <div className="text-xs uppercase tracking-wide text-ink/60">Seguidores</div>
          </div>
          <div className="hidden h-10 w-px bg-ink/15 sm:block" />
          <div className="text-center">
            <div className="font-display text-3xl text-blood stroke-white-sm">847</div>
            <div className="text-xs uppercase tracking-wide text-ink/60">Posts</div>
          </div>
          <div className="hidden h-10 w-px bg-ink/15 sm:block" />
          <div className="text-center">
            <div className="font-display text-3xl text-blood stroke-white-sm">94K</div>
            <div className="text-xs uppercase tracking-wide text-ink/60">Likes totales</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
