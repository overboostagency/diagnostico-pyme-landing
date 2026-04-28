import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Diagnóstico Pyme — Diagnóstico Estratégico con IA",
  description:
    "Una entrevista conversacional de minutos analiza 10 dimensiones de tu negocio y devuelve un reporte ejecutivo con plan de acción.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={jakarta.variable}>
      <body className="bg-[#020617] text-[#cbd5e1] font-sans text-sm antialiased">
        {children}
      </body>
    </html>
  );
}
