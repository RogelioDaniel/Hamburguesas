import type { Metadata } from "next";
import { Inter, Fraunces, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz", "SOFT", "WONK"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "CARNE VIVA · Hamburguesería de autor · CDMX",
  description:
    "Hamburguesas mexicanas de autor en la Ciudad de México. Carne Angus, ingredientes locales, fuego a leña. Sucursales en Roma Norte, Polanco, Condesa, Coyoacán y Santa Fe.",
  keywords: [
    "hamburguesas CDMX",
    "hamburguesería mexicana",
    "carne angus",
    "comida de autor México",
    "Roma Norte",
    "Polanco",
    "reservaciones",
  ],
  authors: [{ name: "Carne Viva" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "CARNE VIVA · Hamburguesería de autor · CDMX",
    description:
      "Carne Angus, fuego a leña e ingredientes mexicanos. La hamburguesería de autor de la Ciudad de México.",
    url: "https://carneviva.mx",
    siteName: "Carne Viva",
    type: "website",
    locale: "es_MX",
  },
  twitter: {
    card: "summary_large_image",
    title: "CARNE VIVA · Hamburguesería de autor · CDMX",
    description: "Carne Angus, fuego a leña e ingredientes mexicanos.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-MX" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${fraunces.variable} ${jetbrains.variable} font-sans antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Toaster />
          <SonnerToaster position="bottom-right" richColors closeButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
