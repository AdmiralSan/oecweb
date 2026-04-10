import { ReactNode } from "react";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
}

export function SectionWrapper({ children, className = "", containerClassName = "" }: SectionWrapperProps) {
  return (
    <section className={`py-20 ${className}`}>
      <div className={`max-w-7xl mx-auto px-6 lg:px-8 ${containerClassName}`}>
        {children}
      </div>
    </section>
  );
}
