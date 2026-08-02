import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });
const body = Manrope({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Tomás & Ignacio | Portafolio Next.js",
  description: "Portafolio académico en Next.js con secciones dedicadas al equipo, proyectos y características del framework.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable}`}>
      <body>
        <div className="page-bg" aria-hidden="true" />
        <SiteHeader />
        <main className="shell main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}