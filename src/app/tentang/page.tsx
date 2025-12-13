import SectionHeader from "@/components/ui/SectionHeader";
import { aboutContent, siteConfig } from "@/lib/content";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tentang",
  description: `Pelajari tentang sejarah, tujuan, dan lokasi ${siteConfig.name}. Ruang publik edukatif untuk anak-anak di Kota Balikpapan.`,
  openGraph: {
    title: `Tentang - ${siteConfig.name}`,
    description: `Pelajari tentang sejarah, tujuan, dan lokasi ${siteConfig.name}. Ruang publik edukatif untuk anak-anak di Kota Balikpapan.`,
    type: "website",
    locale: "id_ID",
    siteName: siteConfig.name,
  },
};

export default function TentangPage() {
  return (
    <main className="min-h-screen">
      {/* Page Header */}
      <section className="bg-primary-50 py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">
            Tentang RBRA Taman Bekapai
          </h1>
          <p className="text-gray-600 text-center mt-4 max-w-2xl mx-auto">
            Mengenal lebih dekat Ruang Belajar Ramah Anak Taman Bekapai
          </p>
        </div>
      </section>

      {/* Sejarah Section - Requirement 3.1 */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Sejarah"
            subtitle="Perjalanan RBRA Taman Bekapai"
          />
          <div className="max-w-3xl">
            <div className="bg-gray-50 border-l-4 border-primary-500 p-6 rounded-r-lg">
              <p className="text-gray-700 leading-relaxed italic">
                {aboutContent.history}
              </p>
              <p className="text-sm text-gray-500 mt-4">
                Informasi sejarah lengkap akan diperbarui setelah konfirmasi
                dari pengelola.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tujuan Section - Requirement 3.2 */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Tujuan"
            subtitle="Misi dan tujuan keberadaan RBRA Taman Bekapai"
          />
          <div className="max-w-3xl">
            <ul className="space-y-4">
              {aboutContent.objectives.map((objective, index) => (
                <li key={index} className="flex items-start gap-4">
                  <span className="shrink-0 w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center font-semibold text-sm">
                    {index + 1}
                  </span>
                  <p className="text-gray-700 leading-relaxed pt-1">
                    {objective}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Lokasi Section - Requirement 3.3 */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <SectionHeader title="Lokasi" subtitle="Temukan RBRA Taman Bekapai" />
          <div className="max-w-3xl">
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-secondary-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Alamat</h3>
                  <p className="text-gray-700 leading-relaxed">
                    {aboutContent.location}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
