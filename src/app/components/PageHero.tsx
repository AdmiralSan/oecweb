import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  breadcrumbs: { label: string; path: string }[];
  image: string;
}

export function PageHero({ title, subtitle, breadcrumbs, image }: PageHeroProps) {
  return (
    <div className="relative overflow-hidden" style={{ height: '420px' }}>
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: `url(${image})` }}
      />

      {/* Layered overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />
      <div className="absolute inset-0 bg-[#244c45]/30" />

      {/* Diagonal bottom cut */}
      <div
        className="absolute bottom-0 left-0 right-0 bg-white"
        style={{ height: '80px', clipPath: 'polygon(0 100%, 100% 0, 100% 100%)' }}
      />

      {/* Gold vertical accent line */}
      <div className="absolute left-16 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#c9a844]/40 to-transparent hidden lg:block" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center max-w-7xl mx-auto px-6 lg:px-8 pb-12">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-5">
          <div className="w-6 h-px bg-[#c9a844]" />
          {breadcrumbs.map((crumb, index) => (
            <div key={crumb.path} className="flex items-center gap-2">
              {index > 0 && <ChevronRight size={14} className="text-gray-400" />}
              <Link
                to={crumb.path}
                className={`transition-colors tracking-wider ${
                  index === breadcrumbs.length - 1
                    ? "text-[#c9a844]"
                    : "text-gray-300 hover:text-white"
                }`}
                style={{ fontFamily: 'var(--font-heading)', fontSize: '0.8rem', letterSpacing: '0.1em' }}
              >
                {crumb.label}
              </Link>
            </div>
          ))}
        </div>

        {/* Title */}
        <h1
          className="text-white mb-3"
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            fontWeight: 700,
            letterSpacing: '0.04em',
            lineHeight: 1.1,
          }}
        >
          {title}
          <span className="block w-16 h-1 bg-[#c9a844] mt-4" />
        </h1>

        {subtitle && (
          <p className="text-gray-200 max-w-xl" style={{ fontSize: '1rem' }}>
            {subtitle}
          </p>
        )}
      </div>

      {/* Corner decorative element */}
      <div className="absolute top-0 right-0 w-48 h-48 border-t-4 border-r-4 border-[#c9a844]/20 hidden lg:block" />
    </div>
  );
}
