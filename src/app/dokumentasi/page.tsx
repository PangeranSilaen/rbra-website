import GalleryWithFilter from "@/components/sections/GalleryWithFilter";
import SectionHeader from "@/components/ui/SectionHeader";
import { galleryImages, siteConfig } from "@/lib/content";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dokumentasi",
  description: `Galeri foto dokumentasi kegiatan dan fasilitas ${siteConfig.name}. Lihat berbagai momen kegiatan edukatif anak-anak.`,
  openGraph: {
    title: `Dokumentasi - ${siteConfig.name}`,
    description: `Galeri foto dokumentasi kegiatan dan fasilitas ${siteConfig.name}. Lihat berbagai momen kegiatan edukatif anak-anak.`,
    type: "website",
    locale: "id_ID",
    siteName: siteConfig.name,
  },
};

// Filter categories for gallery
const categories = [
  { id: "all", label: "Semua" },
  { id: "edukasi", label: "Edukasi" },
  { id: "kerajinan", label: "Kerajinan" },
  { id: "permainan", label: "Permainan" },
  { id: "fasilitas", label: "Fasilitas" },
];

export default function DokumentasiPage() {
  return (
    <main className="min-h-screen">
      {/* Page Header */}
      <section className="bg-primary-50 py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">
            Dokumentasi
          </h1>
          <p className="text-gray-600 text-center mt-4 max-w-2xl mx-auto">
            Galeri foto kegiatan dan dokumentasi {siteConfig.name}
          </p>
        </div>
      </section>

      {/* Photo Gallery - Requirements 8.1, 8.2, 8.3, 8.4 */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Galeri Foto"
            subtitle="Dokumentasi kegiatan dan fasilitas RBRA Taman Bekapai"
          />

          {/* Gallery with category filter and Lightbox integration */}
          <GalleryWithFilter images={galleryImages} categories={categories} />
        </div>
      </section>
    </main>
  );
}
