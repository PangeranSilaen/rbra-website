import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import SnowfallComponent from "@/components/Snowfall";
import { siteConfig } from "@/lib/content";

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${playfair.variable} ${inter.variable} antialiased min-h-screen flex flex-col bg-cream-50 text-charcoal-900`}
      >
        <SnowfallComponent />
        <Navbar />

        <main className="flex-1 w-full pt-20">
          {children}
        </main>

        <footer className="px-6 py-12 md:px-12 border-t border-cream-200 bg-cream-100 text-charcoal-500 text-sm">
          <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row justify-between items-start gap-8">
            <div className="max-w-xs">
              <h3 className="font-heading text-lg font-bold text-green-900 mb-2">RBRA Taman Bekapai</h3>
              <p>Ruang publik edukatif untuk anak-anak Balikpapan.</p>
            </div>
            <div className="text-right">
             <p>© {new Date().getFullYear()} RBRA Taman Bekapai</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
