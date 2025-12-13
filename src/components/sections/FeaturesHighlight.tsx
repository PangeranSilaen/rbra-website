import Card from "@/components/ui/Card";
import SectionHeader from "@/components/ui/SectionHeader";

interface Feature {
  title: string;
  description: string;
  href: string;
  image?: string;
}

interface FeaturesHighlightProps {
  title?: string;
  subtitle?: string;
  features?: Feature[];
}

const defaultFeatures: Feature[] = [
  {
    title: "Tujuan",
    description:
      "Menyediakan ruang belajar yang aman dan nyaman untuk mendukung tumbuh kembang anak-anak di Kota Balikpapan.",
    href: "/tentang",
  },
  {
    title: "Kegiatan",
    description:
      "Berbagai kegiatan edukatif, kerajinan tangan, dan permainan yang dirancang untuk mengembangkan kreativitas anak.",
    href: "/kegiatan",
  },
  {
    title: "Fasilitas",
    description:
      "Fasilitas lengkap yang mendukung proses belajar dan bermain anak dalam lingkungan yang ramah.",
    href: "/fasilitas",
  },
];

export default function FeaturesHighlight({
  title = "Mengapa RBRA?",
  subtitle,
  features = defaultFeatures,
}: FeaturesHighlightProps) {
  return (
    <section
      className="py-12 md:py-16 bg-gray-50"
      aria-labelledby="features-highlight-title"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={title}
          subtitle={subtitle}
          centered
          id="features-highlight-title"
        />
        <div
          className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6"
          role="list"
          aria-label="Daftar fitur utama"
        >
          {features.map((feature) => (
            <div key={feature.title} role="listitem">
              <Card
                title={feature.title}
                description={feature.description}
                href={feature.href}
                image={feature.image}
                variant="feature"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
