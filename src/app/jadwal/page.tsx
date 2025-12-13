import SectionHeader from "@/components/ui/SectionHeader";
import { schedule, scheduleNote, siteConfig } from "@/lib/content";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jadwal Kegiatan",
  description: `Jadwal kegiatan rutin dan kegiatan pendamping di ${siteConfig.name}. Informasi waktu operasional dan aktivitas RBRA.`,
  openGraph: {
    title: `Jadwal Kegiatan - ${siteConfig.name}`,
    description: `Jadwal kegiatan rutin dan kegiatan pendamping di ${siteConfig.name}. Informasi waktu operasional dan aktivitas RBRA.`,
    type: "website",
    locale: "id_ID",
    siteName: siteConfig.name,
  },
};

export default function JadwalPage() {
  // Separate regular and supplementary schedules
  const regularSchedule = schedule.filter((item) => item.type === "regular");
  const supplementarySchedule = schedule.filter(
    (item) => item.type === "supplementary"
  );

  // Group regular schedule by day
  const groupedRegularSchedule = regularSchedule.reduce((acc, item) => {
    if (!acc[item.day]) {
      acc[item.day] = [];
    }
    acc[item.day].push(item);
    return acc;
  }, {} as Record<string, typeof regularSchedule>);

  const dayOrder = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"];

  return (
    <main className="min-h-screen">
      {/* Page Header */}
      <section className="bg-primary-50 py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">
            Jadwal Kegiatan
          </h1>
          <p className="text-gray-600 text-center mt-4 max-w-2xl mx-auto">
            Informasi jadwal kegiatan rutin dan kegiatan pendamping di RBRA
            Taman Bekapai
          </p>
        </div>
      </section>

      {/* Regular Schedule Section - Requirements 5.1, 5.3 */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Jadwal Rutin RBRA"
            subtitle="Jadwal kegiatan belajar rutin setiap hari Senin sampai Jumat"
          />

          {/* Schedule Table for Desktop */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full border-collapse bg-white rounded-lg shadow-md overflow-hidden">
              <thead>
                <tr className="bg-primary-500 text-white">
                  <th className="px-6 py-4 text-left font-semibold">Hari</th>
                  <th className="px-6 py-4 text-left font-semibold">Waktu</th>
                  <th className="px-6 py-4 text-left font-semibold">
                    Kegiatan
                  </th>
                </tr>
              </thead>
              <tbody>
                {dayOrder.map((day, dayIndex) =>
                  groupedRegularSchedule[day]?.map((item, itemIndex) => (
                    <tr
                      key={`${day}-${itemIndex}`}
                      className={`border-b border-gray-100 ${
                        dayIndex % 2 === 0 ? "bg-gray-50" : "bg-white"
                      } hover:bg-primary-50 transition-colors`}
                    >
                      {itemIndex === 0 && (
                        <td
                          className="px-6 py-4 font-medium text-gray-900"
                          rowSpan={groupedRegularSchedule[day].length}
                        >
                          {day}
                        </td>
                      )}
                      <td className="px-6 py-4 text-gray-600">{item.time}</td>
                      <td className="px-6 py-4 text-gray-700">
                        {item.activity}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Schedule Cards for Mobile */}
          <div className="md:hidden space-y-4">
            {dayOrder.map((day) => (
              <div
                key={day}
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >
                <div className="bg-primary-500 text-white px-4 py-3 font-semibold">
                  {day}
                </div>
                <div className="divide-y divide-gray-100">
                  {groupedRegularSchedule[day]?.map((item, index) => (
                    <div key={index} className="px-4 py-3">
                      <div className="text-sm text-primary-600 font-medium">
                        {item.time}
                      </div>
                      <div className="text-gray-700 mt-1">{item.activity}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supplementary Activities Section - Requirements 5.2, 5.3 */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Kegiatan Pendamping"
            subtitle="Jadwal kegiatan pendamping yang dilaksanakan di akhir pekan"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {supplementarySchedule.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md p-6 border-l-4 border-secondary-500"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {item.day}
                    </h3>
                    <p className="text-primary-600 font-medium mt-1">
                      {item.time}
                    </p>
                  </div>
                  <span className="bg-secondary-100 text-secondary-700 text-xs font-medium px-3 py-1 rounded-full">
                    Pendamping
                  </span>
                </div>
                <p className="text-gray-600 mt-3">{item.activity}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Placeholder Notice - Requirements 5.4 */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
            <div className="flex items-start gap-4">
              <div className="shrink-0">
                <svg
                  className="w-6 h-6 text-amber-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-amber-800 font-semibold">
                  Informasi Jadwal
                </h3>
                <p className="text-amber-700 mt-1 text-sm">{scheduleNote}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
