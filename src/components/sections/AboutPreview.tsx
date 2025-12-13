import Button from "@/components/ui/Button";
import SectionHeader from "@/components/ui/SectionHeader";

interface AboutPreviewProps {
  title?: string;
  description: string;
  linkText?: string;
  linkHref?: string;
}

export default function AboutPreview({
  title = "Tentang RBRA",
  description,
  linkText = "Selengkapnya",
  linkHref = "/tentang",
}: AboutPreviewProps) {
  return (
    <section
      className="py-12 md:py-16 bg-white"
      aria-labelledby="about-preview-title"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title={title} centered id="about-preview-title" />
        <div className="mt-6 text-center">
          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            {description}
          </p>
          <div className="mt-8">
            <Button href={linkHref} variant="outline">
              {linkText}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
