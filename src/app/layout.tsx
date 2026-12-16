import type { Metadata } from "next";
import { Playfair_Display, JetBrains_Mono, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Full-Stack Dossier — Affan Imthiyaz Ahmed",
  description:
    "Affan Imthiyaz Ahmed is a full-stack developer graduating in 2027 and available for full-time software engineering roles.",
  openGraph: {
    title: "The Full-Stack Dossier — Affan Imthiyaz Ahmed",
    description:
      "Full-stack developer graduating in 2027 and available for full-time software engineering roles.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${jetbrains.variable} ${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
