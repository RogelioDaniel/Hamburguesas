import type { Metadata, Viewport } from "next";
import { Mouse_Memoirs, Modak, Inter } from "next/font/google";
import "./globals.css";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";
import { IntroGate } from "@/components/site/intro-gate";

const mouseMemoirs = Mouse_Memoirs({
  variable: "--font-mouse",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const modak = Modak({
  variable: "--font-modak",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "CARNE VIVA · Hamburguesas de autor · CDMX",
  description:
    "Hamburguesas mexicanas de autor en la Ciudad de México. Carne Angus, ingredientes locales, fuego a leña. Sucursales en Roma Norte, Polanco, Condesa, Coyoacán y Santa Fe.",
  keywords: [
    "hamburguesas CDMX",
    "hamburguesería mexicana",
    "carne angus",
    "comida de autor México",
    "Roma Norte",
    "Polanco",
  ],
  authors: [{ name: "Carne Viva" }],
  icons: { icon: "/logo.svg" },
  openGraph: {
    title: "CARNE VIVA · Hamburguesas de autor · CDMX",
    description: "Carne Angus, fuego a leña e ingredientes mexicanos. La hamburguesería de autor de la Ciudad de México.",
    url: "https://carneviva.mx",
    siteName: "Carne Viva",
    type: "website",
    locale: "es_MX",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#F5E3CD",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-MX" className={`${mouseMemoirs.variable} ${modak.variable} ${inter.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{history.scrollRestoration="manual";var reset=function(){if(location.hash){history.replaceState(history.state,"",location.pathname+location.search)}scrollTo(0,0)};reset();addEventListener("DOMContentLoaded",reset,{once:true});addEventListener("load",reset,{once:true})}catch(_){}})();`,
          }}
        />
      </head>
      <body className="font-sans bg-cream text-ink antialiased">
        <IntroGate />
        {children}
        <SonnerToaster position="bottom-right" richColors closeButton />
      </body>
    </html>
  );
}
