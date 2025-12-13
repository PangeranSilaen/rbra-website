import Hero from "@/components/sections/Hero";
import AboutPreview from "@/components/sections/AboutPreview";
import FeaturesHighlight from "@/components/sections/FeaturesHighlight";
import { heroContent, siteConfig, featureHighlights } from "@/lib/content";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Beranda",
  description: siteConfig.description,
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    type: "website",
    locale: "id_ID",
    siteName: siteConfig.name,
  },
};

export default function Home() {
  // About preview description (max 200 words as per requirement 2.2)
  const aboutDescription = `${siteConfig.name} adalah ruang publik edukatif yang menyediakan tempat belajar, bermain, dan berkreasi bagi anak-anak di Kota Balikpapan. Sebagai bagian dari program Kota Layak Anak (KLA), RBRA hadir untuk mendukung tumbuh kembang anak melalui berbagai kegiatan edukatif dan kreatif dalam lingkungan yang aman dan nyaman.`;

  return (
    <main>
      {/* Hero Section - Requirement 2.1 */}
      <Hero
        title={heroContent.title}
        subtitle={heroContent.subtitle}
        backgroundImage={heroContent.backgroundImage}
        ctaText={heroContent.ctaText}
        ctaHref={heroContent.ctaHref}
      />

      {/* About Preview Section - Requirement 2.2 */}
      <AboutPreview
        title="Tentang RBRA Taman Bekapai"
        description={aboutDescription}
        linkText="Pelajari Lebih Lanjut"
        linkHref="/tentang"
      />

      {/* Features Highlight Section - Requirement 2.3 */}
      <FeaturesHighlight
        title="Mengapa RBRA?"
        subtitle="Temukan berbagai manfaat dan fasilitas yang tersedia di RBRA Taman Bekapai"
        features={featureHighlights}
      />
    </main>
  );
}
