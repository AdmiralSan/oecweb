import { useEffect, useState, useRef } from "react";

interface StatCardProps {
  value: string;
  label: string;
  suffix?: string;
  dark?: boolean;
}

function useCountUp(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);

  return count;
}

export function StatCard({ value, label, suffix = "", dark = false }: StatCardProps) {
  const numericValue = parseInt(value.replace(/[^0-9]/g, ""), 10) || 0;
  const ref = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const count = useCountUp(numericValue, 2000, hasStarted);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="text-center group">
      <div
        className={`mb-1 transition-colors ${dark ? "text-white" : "text-[#244c45]"}`}
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(2.5rem, 5vw, 4rem)',
          fontWeight: 700,
          lineHeight: 1,
          letterSpacing: '-0.02em',
        }}
      >
        {hasStarted ? count : 0}
        <span className="text-[#c9a844]">{suffix}</span>
      </div>
      <div
        className={`tracking-widest uppercase ${dark ? "text-gray-400" : "text-gray-500"}`}
        style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.15em' }}
      >
        {label}
      </div>
      {/* Underline accent */}
      <div className="w-8 h-0.5 bg-[#c9a844] mx-auto mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  );
}
