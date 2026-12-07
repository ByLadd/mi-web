import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// TODO: cambia el título y la descripción (salen en la pestaña y en Google)
export const metadata = {
  title: "Mi Primera Inmobiliaria",
  description: "Te ayudamos a comprar, vender o alquilar tu casa.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${geistSans.variable} antialiased`}>
      <body className="bg-slate-950 font-sans text-slate-100">{children}</body>
    </html>
  );
}
