import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "ARfenixTech | Premium Software House & SaaS Solutions",
  description: "Desarrollamos sistemas web, SaaS y automatizaciones para empresas que buscan escala y autoridad tecnológica.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${outfit.variable} dark h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-brand-dark text-foreground font-sans">
        {children}
      </body>
    </html>
  );
}
