import type { Metadata } from "next";
import { Orbitron, Rajdhani } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import PageTransitionOverlay from "@/components/PageTransitionOverlay";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-orbitron",
  display: "swap",
});

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-rajdhani",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ANTO462 — Portfolio",
  description:
    "Portfolio personal de Anto462 — Desarrollador apasionado por crear experiencias digitales con diseño audaz y código limpio.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${orbitron.variable} ${rajdhani.variable}`}>
      <body>
        <CustomCursor />
        <PageTransitionOverlay />
        {children}
      </body>
    </html>
  );
}
