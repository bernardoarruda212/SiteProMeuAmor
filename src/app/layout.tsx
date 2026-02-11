import type { Metadata } from "next";
import { playfairDisplay, inter } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Um Ano de Nós | Nosso Aniversário",
  description:
    "Celebrando um ano de amor, risadas e memórias juntos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${playfairDisplay.variable} ${inter.variable}`}>
      <body className="font-sans antialiased bg-cream text-foreground">
        {children}
      </body>
    </html>
  );
}
