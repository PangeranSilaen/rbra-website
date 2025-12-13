import Image from "next/image";
import { aboutContent, siteConfig } from "@/lib/content";
import { Section, EditorialText, Caption } from "@/components/ui/design-system";

export default function TentangPage() {
  return (
    <div className="w-full bg-cream-50">
      {/* Header */}
      <div className="pt-32 pb-16 px-6 md:px-12 border-b border-charcoal-900/10">
        <h1 className="text-editorial-h1 mb-6">Tentang Kami</h1>
        <p className="text-xl text-charcoal-500 max-w-2xl">
          Membangun ruang aman untuk masa depan Balikpapan, satu anak pada satu waktu.
        </p>
      </div>

      {/* Main Narrative - Alternating Layout */}
      <Section padding="medium">
        <div className="flex flex-col gap-32">
          
          {/* History Section */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-5 relative aspect-square">
               <Image 
                src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=2000&auto=format&fit=crop"
                alt="Sejarah RBRA"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div className="md:col-span-6 md:col-start-7 pt-8">
              <Caption>Latar Belakang</Caption>
              <h2 className="text-3xl font-heading mb-6">Sebuah Inisiatif Kota</h2>
              <EditorialText className="mb-6 whitespace-pre-wrap">
                {aboutContent.history}
              </EditorialText>
              <EditorialText>
                {aboutContent.location}
              </EditorialText>
            </div>
          </div>

           {/* Vision/Objectives Section - Reversed */}
           <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-6 md:order-1 order-2 pt-8">
              <Caption>Tujuan Kami</Caption>
              <h2 className="text-3xl font-heading mb-6">Apa yang Kami Perjuangkan</h2>
              <EditorialText className="mb-6">
                Kami percaya bahwa setiap anak berhak atas ruang publik yang tidak hanya ramah, tetapi juga memberdayakan.
              </EditorialText>
              <ul className="space-y-4">
                {aboutContent.objectives.map((obj, idx) => (
                  <li key={idx} className="flex gap-4 items-baseline group">
                    <span className="font-heading text-green-900 font-bold text-lg">0{idx + 1}</span>
                    <span className="text-charcoal-900 leading-relaxed group-hover:text-green-900 transition-colors">{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:col-span-5 md:col-start-8 md:order-2 order-1 relative aspect-[4/5]">
               <Image 
                src="https://images.unsplash.com/photo-1472162072942-cd5147eb3902?q=80&w=2069&auto=format&fit=crop"
                alt="Visi RBRA"
                fill
                className="object-cover"
              />
            </div>
          </div>

        </div>
      </Section>
    </div>
  );
}
