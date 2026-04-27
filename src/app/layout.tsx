import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingMarketButton from "@/components/FloatingMarketButton";
import { LangProvider } from "@/context/LangContext";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "VITAWATT - Bio-elektrogenik Tullantı İdarəetmə Sistemi",
  description: "Tullantını Enerjiyə Çevirən Gələcəyin Texnologiyası",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="az" data-theme="dark" className={`${poppins.variable}`}>
      <body className="antialiased">
        <LangProvider>
          <Header />
          <div style={{ paddingTop: '80px' }}>
            {children}
          </div>
          <FloatingMarketButton />
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}
