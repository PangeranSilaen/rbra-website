import Image from "next/image";
import { achievements } from "@/lib/content";
import { Section, EditorialText } from "@/components/ui/design-system";

export default function PrestasiPage() {
  return (
    <div className="w-full bg-cream-50">
      <Section padding="medium" className="text-center">
        <h1 className="text-editorial-h1 mb-6">Galeri Karya</h1>
        <p className="text-xl text-charcoal-500 max-w-2xl mx-auto">
          Hasil tangan mungil penuh imajinasi.
        </p>
      </Section>

      <section className="px-6 md:px-12 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {achievements.map((item) => (
            <div key={item.id} className="group flex flex-col items-center text-center">
              <div className="relative w-full aspect-square mb-6 bg-cream-200 overflow-hidden rounded-sm">
                 <Image
                  src={item.image || "/images/placeholder.jpg"}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="text-2xl font-heading mb-2">{item.title}</h3>
              <EditorialText className="text-sm text-charcoal-500 max-w-xs">
                {item.description}
              </EditorialText>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
