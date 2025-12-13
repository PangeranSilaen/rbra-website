import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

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
  title: "RBRA Taman Bekapai",
  description: "Ruang Belajar Ramah Anak Taman Bekapai, Balikpapan",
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
        <header className="px-6 py-6 md:px-12 flex flex-col md:flex-row justify-between items-start md:items-center border-b border-cream-200">
          <Link href="/" className="text-xl md:text-2xl font-heading font-bold text-green-900 tracking-tight mb-4 md:mb-0">
            RBRA Taman Bekapai
          </Link>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-charcoal-500">
            <Link href="/" className="hover:text-green-900 transition-colors">Beranda</Link>
            <Link href="/tentang" className="hover:text-green-900 transition-colors">Tentang</Link>
            <Link href="/fasilitas" className="hover:text-green-900 transition-colors">Fasilitas</Link>
            <Link href="/jadwal" className="hover:text-green-900 transition-colors">Jadwal</Link>
            <Link href="/kegiatan" className="hover:text-green-900 transition-colors">Kegiatan</Link>
            <Link href="/prestasi" className="hover:text-green-900 transition-colors">Prestasi</Link>
            <Link href="/dokumentasi" className="hover:text-green-900 transition-colors">Dokumentasi</Link>
          </nav>
        </header>

        <main className="flex-1 w-full">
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
