import Image from "next/image";
import Link from "next/link";

type CardVariant = "default" | "feature" | "activity";

interface CardProps {
  title: string;
  description: string;
  image?: string;
  href?: string;
  variant?: CardVariant;
  category?: string;
}

const variantStyles: Record<CardVariant, string> = {
  default: "bg-white",
  feature: "bg-primary-50 border-primary-100",
  activity: "bg-white",
};

export default function Card({
  title,
  description,
  image,
  href,
  variant = "default",
  category,
}: CardProps) {
  const content = (
    <>
      {image && (
        <div className="relative w-full h-48 overflow-hidden rounded-t-lg">
          <Image
            src={image}
            alt={`Gambar ${title}`}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
      )}
      <div className="p-4">
        {variant === "activity" && category && (
          <span
            className="inline-block px-2 py-1 mb-2 text-xs font-medium rounded-full bg-secondary-100 text-secondary-600"
            aria-label={`Kategori: ${category}`}
          >
            {category}
          </span>
        )}
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
      </div>
    </>
  );

  const baseStyles = `block rounded-lg shadow-md border border-gray-100 overflow-hidden transition-shadow duration-200 ${variantStyles[variant]}`;

  if (href) {
    return (
      <Link
        href={href}
        className={`${baseStyles} hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 min-h-[44px]`}
        aria-label={`${title} - ${description.substring(0, 50)}...`}
      >
        {content}
      </Link>
    );
  }

  return <article className={baseStyles}>{content}</article>;
}
