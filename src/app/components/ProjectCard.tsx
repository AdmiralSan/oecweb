import { ArrowUpRight } from "lucide-react";

interface ProjectCardProps {
  image: string;
  title: string;
  category: string;
  description: string;
}

export function ProjectCard({ image, title, category, description }: ProjectCardProps) {
  return (
    <div className="group relative overflow-hidden bg-gray-900 cursor-pointer" style={{ aspectRatio: '4/3' }}>
      {/* Image */}
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-60"
      />

      {/* Category badge - always visible */}
      <div className="absolute top-4 left-4 z-10">
        <span
          className="bg-[#c9a844] text-white px-4 py-1.5 tracking-widest"
          style={{ fontFamily: 'var(--font-heading)', fontSize: '0.7rem', letterSpacing: '0.15em' }}
        >
          {category.toUpperCase()}
        </span>
      </div>

      {/* Arrow indicator - always visible */}
      <div className="absolute top-4 right-4 z-10 w-9 h-9 bg-white/10 border border-white/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <ArrowUpRight size={16} className="text-white" />
      </div>

      {/* Overlay content - slides up on hover */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0f1923] via-[#0f1923]/90 to-transparent p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-400">
        {/* Gold line */}
        <div className="w-8 h-0.5 bg-[#c9a844] mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100" />

        <h3
          className="text-white mb-2"
          style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', letterSpacing: '0.04em' }}
        >
          {title}
        </h3>
        <p
          className="text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-150"
          style={{ fontSize: '0.8rem', lineHeight: 1.6 }}
        >
          {description}
        </p>
      </div>

      {/* Title visible when not hovered (bottom baseline) */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5 group-hover:opacity-0 transition-opacity duration-200">
        <h3
          className="text-white"
          style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem' }}
        >
          {title}
        </h3>
      </div>
    </div>
  );
}
