import React from "react";
import { Star, type LucideProps } from "lucide-react";

export function GoldenStar({ className = "text-brand-gold", ...props }: LucideProps) {
  const combinedClassName = ["text-brand-gold", className].filter(Boolean).join(" ");

  return <Star className={combinedClassName} fill="currentColor" stroke="currentColor" {...props} />;
}
