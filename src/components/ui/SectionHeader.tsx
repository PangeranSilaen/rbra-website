interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  id?: string;
}

export default function SectionHeader({
  title,
  subtitle,
  centered = false,
  id,
}: SectionHeaderProps) {
  const headerId = id || title.toLowerCase().replace(/\s+/g, "-");

  return (
    <header className={`mb-8 ${centered ? "text-center" : ""}`}>
      <h2
        id={headerId}
        className="text-2xl md:text-3xl font-bold text-gray-900 mb-2"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="text-gray-500 text-base md:text-lg max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </header>
  );
}
