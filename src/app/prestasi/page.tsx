import Gallery from "@/components/ui/Gallery";
import SectionHeader from "@/components/ui/SectionHeader";
import { achievements, siteConfig } from "@/lib/content";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prestasi Anak",
  description: `Galeri hasil karya dan prestasi anak-anak peserta kegiatan ${siteConfig.name}. Koleksi kreativitas dari berbagai kegiatan edukatif.`,
  openGraph: {
    title: `Prestasi Anak - ${siteConfig.name}`,
    description: `Galeri hasil karya dan prestasi anak-anak peserta kegiatan ${siteConfig.name}. Koleksi kreativitas dari berbagai kegiatan edukatif.`,
    type: "website",
    locale: "id_ID",
    siteName: siteConfig.name,
  },
};

export default function PrestasiPage() {
  // Convert achievements to gallery format for display
  const achievementGallery = achievements.map((achievement) => ({
    id: achievement.id,
    src: achievement.image || "/images/placeholder.jpg",
    alt: achievement.title,
    caption: achievement.title,
  }));

  return (
    <main className="min-h-screen">
      {/* Page Header */}
      <section className="bg-primary-50 py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">
            Prestasi Anak
          </h1>
          <p className="text-gray-600 text-center mt-4 max-w-2xl mx-auto">
            Galeri hasil karya dan kreativitas anak-anak peserta kegiatan RBRA
            Taman Bekapai
          </p>
        </div>
      </section>

      {/* Achievement Gallery - Requirements 7.1, 7.2, 7.3 */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Hasil Karya"
            subtitle="Koleksi karya kreatif dari berbagai kegiatan yang diikuti anak-anak di RBRA Taman Bekapai"
          />
          <Gallery images={achievementGallery} columns={3} />
        </div>
      </section>

      {/* Achievement Details - Requirements 7.1, 7.2, 7.3 */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Deskripsi Karya"
            subtitle="Informasi tentang hasil karya anak-anak"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className="bg-white rounded-lg p-6 shadow-sm"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {achievement.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {achievement.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
