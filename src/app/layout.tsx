import type { Metadata } from "next";
import { Cinzel, Outfit } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/layout/MotionProvider";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | R-Table",
    default: "R-Table — Mondi di Ruolo, Campagne e Strumenti",
  },
  description:
    "Collettivo italiano di Giochi di Ruolo: raccontiamo storie su YouTube, forgiamo strumenti gratuiti per chi gioca e costruiamo nuovi orizzonti narrativi.",
  icons: {
    icon: "/logo-symbol.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className={`${cinzel.variable} ${outfit.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <MotionProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
