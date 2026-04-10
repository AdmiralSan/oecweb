import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  ChevronLeft, ChevronRight, Building2, Users, Award,
  CheckCircle, ArrowRight, Shield, Zap
} from "lucide-react";
import { SectionWrapper } from "../components/SectionWrapper";
import { StatCard } from "../components/StatCard";
import { TestimonialCard } from "../components/TestimonialCard";
import { ServiceCard } from "../components/ServiceCard";
import excavatorImg from "figma:asset/8a430cc53d8018de6a753b4dc7faf07aeea9b0a0.png";

const heroSlides = [
  {
    image: "https://images.unsplash.com/photo-1692166623396-1a44298e22fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBzaXRlJTIwY3JhbmUlMjB3b3JrZXJzJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzc1ODQzMTIyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    label: "INFRASTRUCTURE",
    title: "Building the",
    titleAccent: "Future",
    subtitle: "All types of Civil, Mechanical & Electrical works — delivering landmark projects across industrial and government sectors.",
  },
  {
    image: "https://images.unsplash.com/photo-1714601344981-75e003bc5d18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBnbGFzcyUyMHNreXNjcmFwZXIlMjBhcmNoaXRlY3R1cmUlMjB1cmJhbnxlbnwxfHx8fDE3NzU4NDMxMjJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    label: "STEEL PLANT WORKS",
    title: "Precision",
    titleAccent: "Engineering",
    subtitle: "From Blast Furnace construction to Hot Strip Mills — trusted by Jindal Steel, JSW Energy & more.",
  },
  {
    image: excavatorImg,
    label: "EARTHWORKS",
    title: "Heavy",
    titleAccent: "Machinery",
    subtitle: "State-of-the-art excavation and earthmoving capabilities.",
  },
  {
    image: "https://images.unsplash.com/photo-1761550328565-acf20effb1c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwc3RlZWwlMjBzdHJ1Y3R1cmUlMjBicmlkZ2UlMjBpbmZyYXN0cnVjdHVyZXxlbnwxfHx8fDE3NzU4NDMxMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    label: "CIVIL WORKS",
    title: "Trusted",
    titleAccent: "Partners",
    subtitle: "From foundation to finish — your vision, our commitment to uncompromising excellence.",
  },
];

const homeServices = [
  { icon: Building2, title: "Civil Construction", description: "Full-scope civil construction for government, industrial, and infrastructure projects." },
  { icon: Users, title: "Project Management", description: "End-to-end coordination ensuring on-time delivery with budget precision." },
  { icon: Shield, title: "Steel Plant Works", description: "Specialised civil & structural works at Blast Furnaces, HSM, and industrial plants." },
  { icon: Zap, title: "Infrastructure Works", description: "RCC roads, drains, godown repairs, and large-scale civil engineering works." },
];

export function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    if (isAnimating || index === currentSlide) return;
    setCurrentSlide(index);
  };

  const nextSlide = () => goToSlide((currentSlide + 1) % heroSlides.length);
  const prevSlide = () => goToSlide((currentSlide - 1 + heroSlides.length) % heroSlides.length);

  return (
    <div>
      {/* ============================================================
          HERO SLIDER — Full Screen
      ============================================================ */}
      <div className="relative overflow-hidden" style={{ height: '100vh', minHeight: '620px' }}>
        {/* Slides */}
        {heroSlides.map((slide, index) => (
          <motion.div
            key={index}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: currentSlide === index ? 1 : 0 }}
            transition={{ duration: 1 }}
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url(${slide.image})`,
                transform: currentSlide === index ? 'scale(1.05)' : 'scale(1)',
                transition: 'transform 8s ease-out',
              }}
            />
            {/* Gradient overlays */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-black/10" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </motion.div>
        ))}

        {/* Hero Content */}
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
            <div className="max-w-3xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.7 }}
                >
                  {/* Category label */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-px bg-[#c9a844]" />
                    <span
                      className="text-[#c9a844] tracking-widest"
                      style={{ fontFamily: 'var(--font-heading)', fontSize: '0.8rem', letterSpacing: '0.25em' }}
                    >
                      {heroSlides[currentSlide].label}
                    </span>
                  </div>

                  {/* Title */}
                  <h1
                    className="text-white mb-6"
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: 'clamp(3rem, 8vw, 6rem)',
                      fontWeight: 700,
                      lineHeight: 1.05,
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {heroSlides[currentSlide].title}
                    <br />
                    <span className="text-[#c9a844]">{heroSlides[currentSlide].titleAccent}</span>
                  </h1>

                  {/* Subtitle */}
                  <p className="text-gray-300 mb-10 max-w-xl" style={{ fontSize: '1.05rem', lineHeight: 1.7 }}>
                    {heroSlides[currentSlide].subtitle}
                  </p>

                  {/* CTAs */}
                  <div className="flex flex-wrap gap-4">
                    <Link
                      to="/projects"
                      className="inline-flex items-center gap-3 border border-white/40 text-white px-8 py-4 hover:border-white hover:bg-white/10 transition-all"
                      style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.1em', fontSize: '0.9rem' }}
                    >
                      VIEW OUR WORK
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all duration-300 ${
                currentSlide === index
                  ? "w-10 h-1 bg-[#c9a844]"
                  : "w-4 h-1 bg-white/40 hover:bg-white/70"
              }`}
              aria-label={`Slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Arrow Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 border border-white/30 flex items-center justify-center text-white hover:bg-[#c9a844] hover:border-[#c9a844] transition-all duration-200"
        >
          <ChevronLeft size={22} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 border border-white/30 flex items-center justify-center text-white hover:bg-[#c9a844] hover:border-[#c9a844] transition-all duration-200"
        >
          <ChevronRight size={22} />
        </button>

        {/* Slide counter */}
        <div className="absolute bottom-10 right-8 z-20 text-white/50 hidden md:block" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.8rem' }}>
          <span className="text-white">{String(currentSlide + 1).padStart(2, '0')}</span>
          <span className="mx-2">/</span>
          {String(heroSlides.length).padStart(2, '0')}
        </div>

        {/* Diagonal bottom cut */}
        <div
          className="absolute bottom-0 left-0 right-0 bg-white"
          style={{ height: '80px', clipPath: 'polygon(0 100%, 100% 30%, 100% 100%)' }}
        />
      </div>

      {/* ============================================================
          FLOATING STATS BAR
      ============================================================ */}
      <div className="bg-[#244c45] relative z-10" style={{ marginTop: '-2px' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 divide-x divide-white/10">
            {[
              { icon: Building2, value: "16+", label: "Projects Completed" },
              { icon: Users, value: "400+", label: "Workmen Strength" },
              { icon: Award, value: "8+", label: "Years Experience" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 py-6 px-6">
                <item.icon size={28} className="text-[#c9a844] flex-shrink-0 hidden md:block" />
                <div>
                  <div className="text-white" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', fontWeight: 700, lineHeight: 1 }}>
                    {item.value}
                  </div>
                  <div className="text-gray-300" style={{ fontSize: '0.75rem', letterSpacing: '0.05em' }}>{item.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ============================================================
          ABOUT INTRO SECTION
      ============================================================ */}
      <SectionWrapper>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image with accent */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1774600166818-e554a4d4c376?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBibHVlcHJpbnRzJTIwZW5naW5lZXJpbmclMjBwbGFubmluZ3xlbnwxfHx8fDE3NzU4MzQzODd8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Construction planning"
                className="w-full object-cover shadow-2xl"
                style={{ height: '500px' }}
              />
              {/* Gold border accent */}
              <div className="absolute -bottom-4 -right-4 w-32 h-32 border-4 border-[#c9a844] -z-10" />
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#244c45]/10 -z-10" />

              {/* Experience Badge */}
              <div className="absolute bottom-8 -right-6 bg-[#244c45] text-white p-6 shadow-xl hidden lg:block">
                <div className="text-center">
                  <div className="text-[#c9a844]" style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', fontWeight: 700, lineHeight: 1 }}>25</div>
                  <div className="text-gray-300 uppercase tracking-widest" style={{ fontSize: '0.65rem' }}>Years of</div>
                  <div className="text-white uppercase tracking-widest" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem' }}>Excellence</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Section label */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-[#c9a844]" />
              <span className="text-[#c9a844] tracking-widest uppercase" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.2em' }}>
                About On Engineers & Construction
              </span>
            </div>

            <h2
              className="text-[#1a1a1a] mb-6"
              style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, lineHeight: 1.1 }}
            >
              We Build Your Vision
              <br />
              <span className="text-[#244c45]">Into Reality</span>
            </h2>

            <p className="text-gray-500 leading-relaxed mb-5" style={{ fontSize: '0.95rem' }}>
              On Engineers and Construction is a registered partnership firm established in December 2016, specialising in all types of Civil, Mechanical & Electrical construction works. We operate across government and major industrial sectors with a team of 400+ workmen.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8" style={{ fontSize: '0.95rem' }}>
              From godown repairs for the Food Corporation of India to constructing Blast Furnaces and Hot Strip Mills for Jindal Steel Odisha, we bring expertise, precision, and dedication to every build.
            </p>

            {/* Feature list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
              {[
                "GST & PAN Registered",
                "400+ Workmen Strength",
                "Rapid Mobilisation Capacity",
                "On-Time, Within Budget",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle size={16} className="text-[#c9a844] flex-shrink-0" />
                  <span className="text-gray-600" style={{ fontSize: '0.875rem' }}>{item}</span>
                </div>
              ))}
            </div>

            <Link
              to="/about"
              className="inline-flex items-center gap-3 bg-[#244c45] text-white px-8 py-4 hover:bg-[#1a3830] transition-colors group"
              style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.1em', fontSize: '0.85rem' }}
            >
              DISCOVER OUR STORY
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* ============================================================
          SERVICES SECTION
      ============================================================ */}
      <SectionWrapper className="bg-[#f5f5f0]">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#c9a844]" />
            <span className="text-[#c9a844] tracking-widest uppercase" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.2em' }}>
              What We Offer
            </span>
            <div className="w-8 h-px bg-[#c9a844]" />
          </div>
          <h2
            className="text-[#1a1a1a] mb-4"
            style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700 }}
          >
            Our Core Services
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto" style={{ fontSize: '0.95rem' }}>
            Comprehensive construction solutions tailored to your vision — delivered with precision and professionalism.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {homeServices.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ServiceCard {...service} index={index} />
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/services"
            className="inline-flex items-center gap-3 border-2 border-[#244c45] text-[#244c45] px-8 py-3 hover:bg-[#244c45] hover:text-white transition-all group"
            style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.1em', fontSize: '0.85rem' }}
          >
            VIEW ALL SERVICES
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </SectionWrapper>

      {/* ============================================================
          SPLIT BANNER
      ============================================================ */}
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div
          className="relative flex flex-col justify-center p-12 lg:p-20 overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #1a3830 0%, #244c45 100%)' }}
        >
          {/* Background number */}
          <div
            className="absolute -right-8 top-1/2 -translate-y-1/2 text-white/5 select-none pointer-events-none"
            style={{ fontFamily: 'var(--font-heading)', fontSize: '16rem', fontWeight: 700, lineHeight: 1 }}
            aria-hidden="true"
          >
            OEC
          </div>

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-[#c9a844]" />
              <span className="text-[#c9a844] tracking-widest" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.2em' }}>
                OUR COMMITMENT
              </span>
            </div>
            <h2
              className="text-white mb-6"
              style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight: 700, lineHeight: 1.15 }}
            >
              Trusted by India's Largest Steel & Energy Companies
            </h2>
            <p className="text-gray-300 mb-8 leading-relaxed" style={{ fontSize: '0.95rem' }}>
              Our integrated approach combines expert civil engineering, mechanical works, and electrical contracting — delivering projects for Jindal Steel, JSW Energy, Llyods Metals, Rungta Mines, and government bodies like FCI and UP State Construction.
            </p>
            <Link
              to="/services"
              className="inline-flex items-center gap-3 border border-[#c9a844] text-[#c9a844] px-8 py-3 hover:bg-[#c9a844] hover:text-white transition-all group w-fit"
              style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.1em', fontSize: '0.85rem' }}
            >
              EXPLORE SERVICES
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        <div
          className="relative flex items-center justify-center p-12 lg:p-20 overflow-hidden"
          style={{ minHeight: '420px' }}
        >
          <img
            src="https://images.unsplash.com/photo-1692166623396-1a44298e22fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBzaXRlJTIwY3JhbmUlMjB3b3JrZXJzJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzc1ODQzMTIyfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Construction site"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#244c45]/40" />
          <div className="relative z-10 text-center">
            <Link
              to="/projects"
              className="inline-block bg-white text-[#244c45] px-12 py-5 hover:bg-[#c9a844] hover:text-white transition-all shadow-2xl"
              style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', letterSpacing: '0.1em' }}
            >
              VIEW OUR PROJECTS
            </Link>
          </div>
        </div>
      </div>

      {/* ============================================================
          STATS SECTION — Dark
      ============================================================ */}
      <div className="bg-[#0f1923] relative overflow-hidden">
        {/* Background decorative text */}
        <div
          className="absolute inset-0 flex items-center justify-center text-white/3 select-none pointer-events-none"
          style={{ fontFamily: 'var(--font-heading)', fontSize: '20rem', fontWeight: 700, lineHeight: 1 }}
          aria-hidden="true"
        >
          500+
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 relative z-10">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-px bg-[#c9a844]" />
              <span className="text-[#c9a844] tracking-widest" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.2em' }}>
                OUR TRACK RECORD
              </span>
              <div className="w-8 h-px bg-[#c9a844]" />
            </div>
            <h2 className="text-white" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700 }}>
              Numbers That Speak For Themselves
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-gray-800">
            <StatCard value="16" label="Completed Projects" suffix="+" dark />
            <StatCard value="8" label="Years of Experience" suffix="+" dark />
            <StatCard value="400" label="Workmen Strength" suffix="+" dark />
            <StatCard value="10" label="Major Clients" suffix="+" dark />
          </div>
        </div>
      </div>

      {/* ============================================================
          TESTIMONIALS
      ============================================================ */}
      <SectionWrapper className="bg-[#f5f5f0]">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#c9a844]" />
            <span className="text-[#c9a844] tracking-widest" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.2em' }}>
              CLIENT TESTIMONIALS
            </span>
            <div className="w-8 h-px bg-[#c9a844]" />
          </div>
          <h2
            className="text-[#1a1a1a]"
            style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700 }}
          >
            What Our Clients Say
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              quote: "On Engineers & Construction delivered our civil works at our steel plant ahead of schedule and within budget. Their professionalism and attention to detail on the BF2 project were outstanding.",
              author: "Site Manager",
              role: "Project Head",
              company: "Jindal Steel Odisha Limited",
              rating: 5,
            },
            {
              quote: "The team's expertise in industrial construction is unmatched. They handled our RCC road and drain works at JSW Energy with precision and commitment to safety.",
              author: "Operations In-Charge",
              role: "Project Coordinator",
              company: "JSW Energy Limited",
              rating: 5,
            },
            {
              quote: "From foundation to completion, OEC was a reliable partner on our worker rooms project. The quality of their civil work speaks for itself.",
              author: "Project Manager",
              role: "Civil Head",
              company: "Rungta Mines Limited",
              rating: 5,
            },
          ].map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <TestimonialCard {...testimonial} />
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* ============================================================
          CTA SECTION
      ============================================================ */}
      <div
        className="relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #244c45 0%, #1a3830 100%)' }}
      >
        <div
          className="absolute right-0 top-0 bottom-0 w-1/2 opacity-10"
          style={{
            backgroundImage: `url(https://images.unsplash.com/photo-1714601344981-75e003bc5d18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBnbGFzcyUyMHNreXNjcmFwZXIlMjBhcmNoaXRlY3R1cmUlMjB1cmJhbnxlbnwxfHx8fDE3NzU4NDMxMjJ8MA&ixlib=rb-4.1.0&q=80&w=1080)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-[#c9a844]" />
              <span className="text-[#c9a844] tracking-widest" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.2em' }}>
                START YOUR PROJECT
              </span>
            </div>
            <h2
              className="text-white mb-6"
              style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 700, lineHeight: 1.1 }}
            >
              Ready to Build Something{" "}
              <span className="text-[#c9a844]">Extraordinary?</span>
            </h2>
            <p className="text-gray-300 mb-10 max-w-xl" style={{ fontSize: '0.95rem', lineHeight: 1.7 }}>
              Get in touch with our team today. We'll walk you through the process and give you a free consultation on your project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-3 bg-[#c9a844] text-white px-10 py-4 hover:bg-[#b8962d] transition-colors group"
                style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.1em', fontSize: '0.9rem' }}
              >
                CONTACT US TODAY
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}