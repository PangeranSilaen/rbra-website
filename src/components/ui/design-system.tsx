import React from "react";
import { cn } from "@/lib/utils";

// --- Primitives for "Anti-AI" Layouts ---

// 1. Text Wrapper: Editorial style, not full width, comfortable reading
export function EditorialText({ 
  children, 
  className, 
  as: Component = "p" 
}: { 
  children: React.ReactNode; 
  className?: string; 
  as?: any 
}) {
  return (
    <Component className={cn("max-w-prose leading-relaxed text-charcoal-900", className)}>
      {children}
    </Component>
  );
}

// 2. Section: Large vertical padding, avoiding uniform 80px/100px everywhere
export function Section({ 
  children, 
  className, 
  padding = "large" 
}: { 
  children: React.ReactNode; 
  className?: string; 
  padding?: "none" | "small" | "medium" | "large" | "huge" 
}) {
  const paddingMap = {
    none: "",
    small: "py-12 md:py-16",
    medium: "py-16 md:py-24",
    large: "py-24 md:py-32",
    huge: "py-32 md:py-48"
  };

  return (
    <section className={cn("w-full px-6 md:px-12", paddingMap[padding], className)}>
      {children}
    </section>
  );
}

// 3. Asymmetric Grid: For breaking the 12-col / 3-card uniformity
export function AsymmetricGrid({ 
  children, 
  className 
}: { 
  children: React.ReactNode; 
  className?: string; 
}) {
  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-12 gap-y-12 gap-x-8", className)}>
      {children}
    </div>
  );
}

// 4. Caption: Small, technical or side note style
export function Caption({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("block text-xs uppercase tracking-widest text-charcoal-500 font-medium mb-4", className)}>
      {children}
    </span>
  );
}
