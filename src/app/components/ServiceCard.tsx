import { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index?: number;
}

export function ServiceCard({ icon: Icon, title, description, index = 0 }: ServiceCardProps) {
  const num = String(index + 1).padStart(2, "0");
  return (
    <div className="group relative bg-white border border-gray-100 overflow-hidden transition-all duration-400 hover:shadow-2xl hover:-translate-y-1">
      {/* Top accent bar */}
      <div className="h-1 bg-gray-100 group-hover:bg-[#c9a844] transition-colors duration-300" />

      <div className="p-8">
        {/* Number + Icon Row */}
        <div className="flex items-start justify-between mb-6">
          <div className="w-14 h-14 bg-[#244c45] flex items-center justify-center group-hover:bg-[#c9a844] transition-colors duration-300">
            <Icon size={28} className="text-white" />
          </div>
          <span
            className="text-gray-100 group-hover:text-[#c9a844]/20 transition-colors select-none"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '3.5rem',
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: '-0.02em',
            }}
          >
            {num}
          </span>
        </div>

        {/* Content */}
        <h3
          className="text-[#1a1a1a] mb-3 group-hover:text-[#244c45] transition-colors"
          style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', letterSpacing: '0.04em' }}
        >
          {title}
        </h3>
        <p className="text-gray-500 leading-relaxed mb-6" style={{ fontSize: '0.875rem' }}>
          {description}
        </p>

        {/* Link */}
        <div className="flex items-center gap-2 text-[#244c45] group-hover:text-[#c9a844] transition-colors" style={{ fontSize: '0.8rem', fontFamily: 'var(--font-heading)', letterSpacing: '0.1em' }}>
          <span>LEARN MORE</span>
          <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </div>
      </div>

      {/* Bottom left corner accent */}
      <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#244c45] group-hover:w-full transition-all duration-500" />
    </div>
  );
}
