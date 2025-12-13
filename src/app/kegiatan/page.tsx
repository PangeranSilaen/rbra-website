import Image from "next/image";
import { activities } from "@/lib/content";
import { Section, EditorialText, Caption } from "@/components/ui/design-system";

export default function KegiatanPage() {
  return (
    <div className="w-full bg-cream-50">
      <div className="pt-32 pb-16 px-6 md:px-12">
        <h1 className="text-editorial-h1 mb-6">Kegiatan</h1>
        <p className="text-xl text-charcoal-500 max-w-2xl">
          Kurikulum bermain kami dirancang untuk menstimulasi rasa ingin tahu.
        </p>
      </div>

      <Section padding="small">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.map((activity, index) => (
            <div 
              key={activity.id} 
              className={`group flex flex-col ${index % 3 === 1 ? 'md:mt-12' : index % 3 === 2 ? 'md:mt-24' : ''}`}
            >
              <div className="relative aspect-[3/4] mb-6 overflow-hidden">
                <Image
                  src={activity.image || "/images/placeholder.jpg"}
                  alt={activity.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-green-900/0 group-hover:bg-green-900/10 transition-colors duration-500" />
              </div>
              
              <div className="pr-4">
                <Caption>{activity.category}</Caption>
                <h3 className="text-2xl font-heading mb-3 leading-tight group-hover:underline decoration-1 underline-offset-4">
                  {activity.name}
                </h3>
                <EditorialText className="text-sm text-charcoal-500">
                  {activity.description}
                </EditorialText>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
