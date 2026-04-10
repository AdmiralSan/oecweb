interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  company: string;
  rating?: number;
}

export function TestimonialCard({ quote, author, role, company, rating = 5 }: TestimonialCardProps) {
  const initials = author.split(" ").map(n => n[0]).join("").slice(0, 2);

  return (
    <div className="group bg-white border-b-4 border-transparent hover:border-[#c9a844] transition-all duration-300 p-8 shadow-md hover:shadow-xl relative overflow-hidden">
      {/* Background decoration */}
      <div
        className="absolute top-4 right-4 text-gray-50 select-none pointer-events-none transition-colors group-hover:text-gray-100"
        style={{ fontFamily: 'var(--font-heading)', fontSize: '6rem', lineHeight: 1, fontWeight: 700 }}
        aria-hidden="true"
      >
        "
      </div>

      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill={i < rating ? "#c9a844" : "#e5e7eb"}
            className="flex-shrink-0"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        ))}
      </div>

      {/* Quote */}
      <p className="text-gray-600 leading-relaxed mb-6 relative z-10" style={{ fontSize: '0.9rem', fontStyle: 'italic' }}>
        "{quote}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-4 border-t border-gray-100 pt-5">
        {/* Avatar */}
        <div
          className="w-12 h-12 bg-[#244c45] flex items-center justify-center flex-shrink-0 text-white"
          style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', letterSpacing: '0.05em' }}
        >
          {initials}
        </div>
        <div>
          <div className="font-semibold text-[#1a1a1a]" style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', letterSpacing: '0.03em' }}>
            {author}
          </div>
          <div className="text-gray-400" style={{ fontSize: '0.75rem' }}>{role}</div>
          <div className="text-[#c9a844]" style={{ fontSize: '0.75rem', fontFamily: 'var(--font-heading)', letterSpacing: '0.05em' }}>{company}</div>
        </div>
      </div>
    </div>
  );
}
