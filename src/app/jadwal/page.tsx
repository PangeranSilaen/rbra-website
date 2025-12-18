import { schedule, scheduleNote } from "@/lib/content";
import { Section, Caption } from "@/components/ui/design-system";

export default function JadwalPage() {
  // Group schedule by day
  const days = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];
  const groupedSchedule = days.map(day => ({
    day,
    items: schedule.filter(s => s.day === day)
  })).filter(g => g.items.length > 0);

  return (
    <div className="w-full bg-cream-50 min-h-screen">
      <Section padding="medium">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-24">
            <h1 className="text-editorial-h1 mb-6">Jadwal Minggu Ini</h1>
            <p className="text-xl text-charcoal-500 italic font-serif">
              Waktu berkunjung dan bermain.
            </p>
          </div>

          <div className="space-y-16">
            {groupedSchedule.map((group) => (
              <div key={group.day} className="grid grid-cols-1 md:grid-cols-12 gap-6 border-t border-charcoal-900 pt-6">
                <div className="md:col-span-3">
                  <h2 className="text-3xl font-heading text-green-900">{group.day}</h2>
                </div>
                <div className="md:col-span-9 space-y-8">
                  {group.items.map((item, idx) => (
                    <div key={idx} className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-12 group">
                       <span className="font-mono text-sm text-charcoal-500 shrink-0 w-32 py-1 px-2 border border-charcoal-900/10 rounded-full text-center">
                        {item.time}
                      </span>
                      <div>
                        <h3 className="text-xl font-medium text-charcoal-900 group-hover:text-green-900 transition-colors">
                          {item.activity}
                        </h3>
                        {item.type === 'supplementary' && (
                          <span className="inline-block mt-1 text-xs font-bold uppercase tracking-wider text-green-800 bg-green-100 px-2 py-0.5 rounded">
                            Program Khusus
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* <div className="mt-24 p-8 bg-cream-100 border-l-4 border-green-900">
            <Caption>Catatan Penting</Caption>
            <p className="text-charcoal-900 leading-relaxed">
              {scheduleNote}
            </p>
          </div> */}
        </div>
      </Section>
    </div>
  );
}
