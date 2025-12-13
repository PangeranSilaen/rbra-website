import Card from "@/components/ui/Card";
import SectionHeader from "@/components/ui/SectionHeader";
import { facilities, siteConfig } from "@/lib/content";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fasilitas",
  description: `Fasilitas yang tersedia di ${siteConfig.name}. Ruang belajar, area bermain, pojok baca, dan fasilitas pendukung lainnya.`,
  openGraph: {
    title: `Fasilitas - ${siteConfig.name}`,
    description: `Fasilitas yang tersedia di ${siteConfig.name}. Ruang belajar, area bermain, pojok baca, dan fasilitas pendukung lainnya.`,
    type: "website",
    locale: "id_ID",
    siteName: siteConfig.name,
  },
};

export default function FasilitasPage() {
  return (
    <main className="min-h-screen">
      {/* Page Header */}
      <section className="bg-primary-50 py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">
            Fasilitas
          </h1>
          <p className="text-gray-600 text-center mt-4 max-w-2xl mx-auto">
            Berbagai fasilitas yang tersedia di RBRA Taman Bekapai untuk
            mendukung kegiatan belajar dan bermain anak-anak
          </p>
        </div>
      </section>

      {/* Facilities Grid - Requirements 4.1, 4.2, 4.3 */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Fasilitas Kami"
            subtitle="RBRA Taman Bekapai menyediakan berbagai fasilitas untuk mendukung tumbuh kembang anak"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities.map((facility) => (
              <Card
                key={facility.id}
                title={facility.name}
                description={facility.description}
                image={facility.image}
                variant="default"
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
