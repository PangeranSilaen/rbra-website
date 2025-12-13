import { Metadata } from "next";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Halaman Tidak Ditemukan",
  description: "Halaman yang Anda cari tidak ditemukan.",
};

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 py-16 text-center">
      <div className="max-w-md mx-auto">
        {/* 404 Number */}
        <h1 className="text-8xl font-bold text-primary-500 mb-4">404</h1>

        {/* Friendly Message */}
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4">
          Halaman Tidak Ditemukan
        </h2>

        <p className="text-gray-600 mb-8 leading-relaxed">
          Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan.
          Silakan kembali ke halaman beranda untuk melanjutkan.
        </p>

        {/* CTA Button - Link to Homepage */}
        <Button href="/" variant="primary" size="lg">
          Kembali ke Beranda
        </Button>
      </div>
    </div>
  );
}
