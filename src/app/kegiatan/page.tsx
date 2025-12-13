import Card from "@/components/ui/Card";
import SectionHeader from "@/components/ui/SectionHeader";
import { activities, siteConfig, Activity } from "@/lib/content";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kegiatan",
  description: `Berbagai kegiatan edukatif di ${siteConfig.name}. Program edukasi, kerajinan tangan, dan permainan untuk anak-anak.`,
  openGraph: {
    title: `Kegiatan - ${siteConfig.name}`,
    description: `Berbagai kegiatan edukatif di ${siteConfig.name}. Program edukasi, kerajinan tangan, dan permainan untuk anak-anak.`,
    type: "website",
    locale: "id_ID",
    siteName: siteConfig.name,
  },
};

const categoryLabels: Record<Activity["category"], string> = {
  edukasi: "Edukasi",
  kerajinan: "Kerajinan",
  permainan: "Permainan",
};

const categoryDescriptions: Record<Activity["category"], string> = {
  edukasi:
    "Kegiatan pembelajaran untuk mengembangkan pengetahuan dan karakter anak",
  kerajinan:
    "Aktivitas kreatif untuk melatih keterampilan motorik dan kreativitas",
  permainan: "Permainan edukatif untuk mengasah kemampuan sosial dan kerjasama",
};

function groupActivitiesByCategory(
  activities: Activity[]
): Record<Activity["category"], Activity[]> {
  return activities.reduce(
    (acc, activity) => {
      acc[activity.category].push(activity);
      return acc;
    },
    {
      edukasi: [],
      kerajinan: [],
      permainan: [],
    } as Record<Activity["category"], Activity[]>
  );
}

export default function KegiatanPage() {
  const groupedActivities = groupActivitiesByCategory(activities);
  const categories: Activity["category"][] = [
    "edukasi",
    "kerajinan",
    "permainan",
  ];

  return (
    <main className="min-h-screen">
      {/* Page Header */}
      <section className="bg-primary-50 py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">
            Kegiatan
          </h1>
          <p className="text-gray-600 text-center mt-4 max-w-2xl mx-auto">
            Berbagai kegiatan edukatif yang diselenggarakan di RBRA Taman
            Bekapai untuk mendukung tumbuh kembang anak
          </p>
        </div>
      </section>

      {/* Activities by Category - Requirements 6.1, 6.2, 6.3, 6.4 */}
      {categories.map((category) => (
        <section
          key={category}
          className={`py-12 md:py-16 ${
            category === "kerajinan" ? "bg-gray-50" : ""
          }`}
        >
          <div className="container mx-auto px-4">
            <SectionHeader
              title={categoryLabels[category]}
              subtitle={categoryDescriptions[category]}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {groupedActivities[category].map((activity) => (
                <Card
                  key={activity.id}
                  title={activity.name}
                  description={activity.description}
                  image={activity.image}
                  variant="activity"
                  category={categoryLabels[activity.category]}
                />
              ))}
            </div>
          </div>
        </section>
      ))}
    </main>
  );
}
