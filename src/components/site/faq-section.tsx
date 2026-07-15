"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Sticker, JellyWave } from "./primitives";

const FAQS = [
  {
    q: "¿Hacen entregas a domicilio?",
    a: "Sí, entregamos en un radio de 5 km alrededor de cada sucursal. El tiempo estimado es de 40 minutos y tiene un costo de $35. Puedes pedir directamente desde el sitio o por WhatsApp.",
  },
  {
    q: "¿Puedo personalizar mi burger?",
    a: "¡Claro! Usa nuestro 'Arma tu burger' para elegir pan, carne, queso, toppings y salsas. Tienes 23 ingredientes para combinar. La base cuesta $159 y cada extra suma al total.",
  },
  {
    q: "¿La carne es 100% de res?",
    a: "Sí, toda nuestra carne es 100% Angus de res, sin rellenos ni conservadores. La molemos fresca cada día en cada sucursal. También tenemos opciones de pollo, cochinita pibil y vegetariana.",
  },
  {
    q: "¿Tienen opciones vegetarianas?",
    a: "Sí, La Milpa es nuestra burger vegetariana con medallón de frijol negro y elote. También puedes armar tu burger custom con proteína de frijol y elote en el combo builder.",
  },
  {
    q: "¿Cómo funciona el código de promoción?",
    a: "Copia el código de la sección 'Promos que arden', añade tus burgers al carrito y pégalo en el campo de promoción del checkout. El descuento se aplica automáticamente al total.",
  },
  {
    q: "¿Puedo reservar mesa para grupos grandes?",
    a: "Sí, aceptamos reservas de 1 a 20 personas. Para grupos mayores, contáctanos por WhatsApp o teléfono con 48 horas de anticipación para coordinar.",
  },
  {
    q: "¿Cómo rastreo mi pedido?",
    a: "Usa el código que te dimos al confirmar tu orden (formato CV-2026-XXXXX) en nuestra sección 'Rastrea tu orden'. Verás el estado en tiempo real: Recibido → Preparando → Listo → Entregado.",
  },
  {
    q: "¿Tienen estacionamiento?",
    a: "Cada sucursal tiene disponibilidad diferente. Roma Norte y Polanco tienen valet parking. Condesa y Coyoacán tienen estacionamiento público cercano. Santa Fe tiene estacionamiento propio gratuito.",
  },
];

export function FAQSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="faq"
      className="relative scroll-mt-20 overflow-hidden bg-cream py-20 sm:py-24"
      aria-label="Preguntas frecuentes"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="faq-cartoon-header relative mb-10 text-center">
          <div className="mb-4 flex justify-center">
            <Sticker rotate={-7} variant="mustard-dark" className="text-2xl sm:text-3xl">
              DUDAS
            </Sticker>
          </div>
          <h2 className="faq-comic-title font-display text-blood stroke-white-md h-section">
            <span className="block">PREGUNTAS</span>
            <span className="block text-mustard-dark">FRECUENTES.</span>
          </h2>
          <motion.svg
            viewBox="0 0 180 150"
            className="faq-bottle-mascot"
            role="img"
            aria-label="Botella de mostaza preguntando"
            initial={{ opacity: 0, scale: 0.7, rotate: 12 }}
            whileInView={reduceMotion ? { opacity: 1, scale: 1, rotate: -4 } : {
              opacity: 1,
              scale: [1, 1, 0.96, 1.06, 1],
              rotate: [-4, -4, -11, 7, -4],
              y: [0, 0, 5, -10, 0],
            }}
            viewport={{ amount: 0.5 }}
            transition={reduceMotion ? { duration: 0.3 } : { duration: 3.9, times: [0, 0.45, 0.55, 0.68, 0.82], repeat: Infinity }}
          >
            <path d="M55 42 Q48 18 70 10 H106 Q127 19 119 42" fill="#f4a804" stroke="#1b1b1b" strokeWidth="8" strokeLinejoin="round" />
            <rect x="48" y="38" width="80" height="98" rx="28" fill="#ffd750" stroke="#1b1b1b" strokeWidth="8" />
            <ellipse cx="75" cy="77" rx="12" ry="16" fill="#fff" stroke="#1b1b1b" strokeWidth="6" />
            <ellipse cx="103" cy="77" rx="12" ry="16" fill="#fff" stroke="#1b1b1b" strokeWidth="6" />
            <circle cx="78" cy="81" r="5" fill="#1b1b1b" />
            <circle cx="106" cy="81" r="5" fill="#1b1b1b" />
            <path d="M78 111 Q89 99 100 111" fill="none" stroke="#1b1b1b" strokeWidth="6" strokeLinecap="round" />
            <path d="M49 87 Q22 74 18 96 M127 87 Q153 75 157 91" fill="none" stroke="#1b1b1b" strokeWidth="7" strokeLinecap="round" />
            <text x="139" y="42" className="faq-question-mark">?</text>
            <text x="24" y="50" className="faq-question-mark">?</text>
          </motion.svg>
        </div>

        {/* FAQ accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
        >
          <Accordion type="single" collapsible className="faq-comic-accordion space-y-4">
            {FAQS.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="faq-comic-item overflow-hidden px-5"
                style={{ transform: `rotate(${i % 2 === 0 ? -0.5 : 0.5}deg)` }}
              >
                <AccordionTrigger className="py-5 text-left font-display text-lg text-blood no-underline hover:no-underline">
                  <span className="flex items-start gap-3 pr-4">
                    <span className="font-mono text-sm text-mustard-dark/60 tabular">
                      0{i + 1}
                    </span>
                    <span className="flex-1">{faq.q}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-body-lg text-ink/75">
                  <span className="faq-comic-answer">{faq.a}</span>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        {/* Contact prompt */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 rounded-2xl border-2 border-blood/20 bg-blood/5 p-6 text-center"
        >
          <p className="text-body-lg text-ink/80">
            ¿No encuentras tu respuesta?
          </p>
          <p className="mt-1 text-sm text-ink/60">
            Escríbenos por WhatsApp y te respondemos en minutos.
          </p>
          <a
            href="https://wa.me/525555110404"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex h-11 items-center justify-center rounded-full bg-[#25D366] px-6 font-bold uppercase text-white transition-all hover:bg-[#1DA851] active:scale-95"
          >
            Contactar por WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
