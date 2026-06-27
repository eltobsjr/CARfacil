import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Folinho from "@/components/Mascote/Folinho";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "CAR Fácil",
  description: "Assistente para simplificar o Cadastro Ambiental Rural",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className="antialiased font-sans">
        {children}
        <Folinho />
      </body>
    </html>
  );
}
