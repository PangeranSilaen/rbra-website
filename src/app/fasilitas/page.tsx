import Image from "next/image";
import { facilities } from "@/lib/content";
import { Section, EditorialText, Caption } from "@/components/ui/design-system";

export default function FasilitasPage() {
  return (
    <div className="w-full bg-cream-50">
      <SnowfallComponent />
      <div className="pt-32 pb-16 px-6 md:px-12">
        <h1 className="text-editorial-h1 mb-6">Fasilitas</h1>
        <p className="text-xl text-charcoal-500 max-w-xl">
          Ruang-ruang yang dirancang untuk imajinasi dan keamanan.
        </p>
      </div>

      <div className="flex flex-col">
        {facilities.map((facility, index) => (
          <section 
            key={facility.id} 
            className="group min-h-[60vh] grid grid-cols-1 md:grid-cols-2 border-t border-charcoal-900/10 last:border-b"
          >
            {/* Context/Text - Sticky Behavior */}
            <div className={`p-8 md:p-16 flex flex-col justify-center ${index % 2 === 1 ? 'md:order-2 bg-cream-100' : 'md:order-1 bg-cream-50'}`}>
              <div className="max-w-md mx-auto md:mx-0">
                <Caption>Ruang 0{index + 1}</Caption>
                <h2 className="text-3xl md:text-4xl font-heading mb-6 group-hover:text-green-900 transition-colors">
                  {facility.name}
                </h2>
                <EditorialText>
                  {facility.description}
                </EditorialText>
              </div>
            </div>

            {/* Visual - Full Bleed */}
            <div className={`relative min-h-[400px] md:min-h-full overflow-hidden ${index % 2 === 1 ? 'md:order-1' : 'md:order-2'}`}>
              <Image
                src={facility.image || "/images/placeholder.jpg"}
                alt={facility.name}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
