import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Carrocerías Aguilauto S.L. | Chapa y pintura en Paracuellos de Jarama",
  description:
    "Taller de chapa y pintura en Paracuellos de Jarama. Reparación de carrocería, pintura, golpes y presupuestos claros."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="bg-surface pb-20 text-text md:pb-0">{children}</body>
    </html>
  );
}
