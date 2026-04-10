import { motion } from "motion/react";
import { PageHero } from "../components/PageHero";
import { SectionWrapper } from "../components/SectionWrapper";
import { ServiceCard } from "../components/ServiceCard";
import { Building2, Hammer, ClipboardCheck, Ruler, Users, Wrench, CheckCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import exampleImage from 'figma:asset/9f7fd9167a9940529b2e66575a78498b1858c70a.png';
import heroImage from 'figma:asset/8a430cc53d8018de6a753b4dc7faf07aeea9b0a0.png';

const services = [
  {
    icon: Building2,
    title: "Civil Construction",
    description: "Full-scope civil construction including RCC structures, buildings, godowns, rooms, slabs and foundations for government and industrial clients.",
  },
  {
    icon: Hammer,
    title: "Steel Plant Works",
    description: "Specialised civil & structural works inside steel plants — Blast Furnaces, Hot Strip Mills, slag pits, coil yards, drains and industrial flooring.",
  },
  {
    icon: ClipboardCheck,
    title: "Project Management",
    description: "End-to-end project management ensuring on-time delivery, budget control, and quality assurance at every stage.",
  },
  {
    icon: Ruler,
    title: "Road & Infrastructure",
    description: "PQC roads, RCC roads, drain construction, main gate works and large-scale civil infrastructure for energy and industrial facilities.",
  },
  {
    icon: Users,
    title: "Mechanical Works",
    description: "Mechanical engineering and fabrication works, equipment installation, and mechanical contracting across industrial sectors.",
  },
  {
    icon: Wrench,
    title: "Electrical Works",
    description: "Electrical contracting, installation, wiring, and maintenance for construction sites, facilities and industrial plants.",
  },
];

const processSteps = [
  { number: "01", title: "Initial Consultation", description: "We meet to understand your vision, requirements, and project goals in detail." },
  { number: "02", title: "Planning & Design", description: "Our team develops detailed plans, specifications, and realistic timelines." },
  { number: "03", title: "Budget & Approval", description: "We provide transparent cost estimates and secure all necessary permits and approvals." },
  { number: "04", title: "Construction", description: "Expert execution with regular progress updates and strict quality control." },
  { number: "05", title: "Final Delivery", description: "Thorough inspection, handover documentation, and full post-project support." },
];

const whyChooseUs = [
  { title: "Government & Industrial Clients", desc: "Serving FCI, UP State Construction, Jindal Steel, JSW Energy, Rungta Mines and more across India." },
  { title: "400+ Workmen Strength", desc: "Mobilise 200 workmen within a month with 24+ types of heavy machinery available in-house." },
  { title: "HSE First Culture", desc: "Safety is our highest priority — daily safety pledges, dedicated Safety Managers on every site." },
  { title: "Proven Track Record", desc: "16+ completed projects worth ₹70+ Crores with consistent on-time, on-budget delivery." },
];

export function ServicesPage() {
  return (
    <div className="pt-[80px]">
      <PageHero
        title="Our Services"
        subtitle="Comprehensive construction solutions for every scale and sector."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Services", path: "/services" },
        ]}
        image="https://images.unsplash.com/photo-1773186315172-69ab90f9bae3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGVlbCUyMHBsYW50JTIwY29uc3RydWN0aW9uJTIwaW5kdXN0cmlhbCUyMHNpdGV8ZW58MXx8fHwxNzc1ODQ3NTUwfDA&ixlib=rb-4.1.0&q=80&w=1080"
      />

      {/* ============================================================
          SERVICES GRID
      ============================================================ */}
      <SectionWrapper>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#c9a844]" />
            <span className="text-[#c9a844] tracking-widest uppercase" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.2em' }}>
              What We Offer
            </span>
            <div className="w-8 h-px bg-[#c9a844]" />
          </div>
          <h2
            className="text-[#1a1a1a] mb-5"
            style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700 }}
          >
            Civil, Mechanical & Electrical Solutions
          </h2>
          <p className="text-gray-500 leading-relaxed" style={{ fontSize: '0.95rem' }}>
            From concept to completion, we offer a full range of construction services tailored to meet your specific needs. Our experienced team delivers excellence across every phase of your project.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <ServiceCard {...service} index={index} />
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* ============================================================
          COMMERCIAL CONSTRUCTION DEEP DIVE
      ============================================================ */}
      <SectionWrapper className="bg-[#f5f5f0]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img
              src={exampleImage}
              alt="Commercial construction"
              className="w-full object-cover shadow-2xl"
              style={{ height: '500px' }}
            />
            <div className="absolute -bottom-4 -right-4 w-28 h-28 border-4 border-[#c9a844] -z-10" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-[#c9a844]" />
              <span className="text-[#c9a844] tracking-widest uppercase" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.2em' }}>
                Spotlight
              </span>
            </div>
            <h2
              className="text-[#1a1a1a] mb-5"
              style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight: 700, lineHeight: 1.1 }}
            >
              Steel Plant Civil Works
            </h2>
            <p className="text-gray-500 leading-relaxed mb-6" style={{ fontSize: '0.95rem' }}>
              We are specialists in heavy civil works inside steel and energy plants — including Blast Furnace structures, Hot Strip Mills, slag pits, HRC tanks, coil yard flooring, water proofing, drains and industrial shuttering. Trusted by Jindal Steel Odisha Limited and JSW Energy.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "Blast Furnace (BF2) Construction — Jindal Steel Odisha",
                "Hot Strip Mill (HSM) Construction — Jindal Steel Odisha",
                "HRC Concrete, Slag Pit Walls & Tank Slabs",
                "Flooring, Water Proofing & Drain Works",
                "Primary Crusher Raft — Llyod Metals & Energy",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle size={16} className="text-[#c9a844] flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600" style={{ fontSize: '0.9rem' }}>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 bg-[#244c45] text-white px-8 py-4 hover:bg-[#1a3830] transition-colors group"
              style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.1em', fontSize: '0.85rem' }}
            >
              DISCUSS YOUR PROJECT
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* ============================================================
          INDUSTRIAL DEEP DIVE
      ============================================================ */}
      <SectionWrapper>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-[#c9a844]" />
              <span className="text-[#c9a844] tracking-widest uppercase" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.2em' }}>
                Spotlight
              </span>
            </div>
            <h2
              className="text-[#1a1a1a] mb-5"
              style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight: 700, lineHeight: 1.1 }}
            >
              Government & Infrastructure
            </h2>
            <p className="text-gray-500 leading-relaxed mb-6" style={{ fontSize: '0.95rem' }}>
              We have successfully executed multiple projects for government bodies including Food Corporation of India and UP State Construction & Infrastructure Development Corporation. Our expertise covers godown repairs, cement concrete roads, RCC drains, and store sheds.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "Godown Verandah Repair — FCI, Roza & Shyam Nagar",
                "Cement Concrete Roads — FSD Fatehpur & Talkatora",
                "RCC Road & Drain Works — JSW Energy Limited",
                "Store Shed and Flooring — JSW Energy Limited",
                "Worker Rooms G+2 — Rungta Mines Limited",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle size={16} className="text-[#c9a844] flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600" style={{ fontSize: '0.9rem' }}>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 bg-[#244c45] text-white px-8 py-4 hover:bg-[#1a3830] transition-colors group"
              style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.1em', fontSize: '0.85rem' }}
            >
              GET A QUOTE
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative order-1 lg:order-2"
          >
            <img
              src="https://images.unsplash.com/photo-1763478481810-edeac96d94a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxjb25zdHJ1Y3Rpb24lMjBtYWNoaW5lcnklMjBleGNhdmF0b3IlMjBjcmFuZXxlbnwxfHx8fDE3NzU4NDE3NjR8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Industrial construction"
              className="w-full object-cover shadow-2xl"
              style={{ height: '500px' }}
            />
            <div className="absolute -bottom-4 -left-4 w-28 h-28 border-4 border-[#c9a844] -z-10" />
          </motion.div>
        </div>
      </SectionWrapper>

      {/* ============================================================
          PROCESS SECTION — Dark
      ============================================================ */}
      <div className="bg-[#0f1923] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-px bg-[#c9a844]" />
              <span className="text-[#c9a844] tracking-widest uppercase" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.2em' }}>
                How We Work
              </span>
              <div className="w-8 h-px bg-[#c9a844]" />
            </div>
            <h2 className="text-white mb-4" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700 }}>
              Our Proven Process
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto" style={{ fontSize: '0.95rem' }}>
              A structured workflow that ensures successful project delivery, every single time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative">
            {/* Connecting line */}
            <div className="absolute top-10 left-0 right-0 h-px bg-gray-700 hidden md:block" style={{ top: '2.5rem' }} />

            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative text-center z-10"
              >
                {/* Number circle */}
                <div className="w-20 h-20 border-2 border-[#c9a844] bg-[#0f1923] flex items-center justify-center mx-auto mb-6">
                  <span className="text-[#c9a844]" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: 700 }}>
                    {step.number}
                  </span>
                </div>
                <h3 className="text-white mb-3" style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', letterSpacing: '0.05em' }}>
                  {step.title}
                </h3>
                <p className="text-gray-500 leading-relaxed" style={{ fontSize: '0.8rem' }}>
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ============================================================
          WHY CHOOSE US
      ============================================================ */}
      <SectionWrapper className="bg-[#f5f5f0]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-[#c9a844]" />
              <span className="text-[#c9a844] tracking-widest uppercase" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.2em' }}>
                Why On Engineers & Construction
              </span>
            </div>
            <h2
              className="text-[#1a1a1a] mb-8"
              style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 700, lineHeight: 1.1 }}
            >
              The Difference in Every Detail
            </h2>
            <div className="space-y-6">
              {whyChooseUs.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-10 h-10 bg-[#244c45] flex items-center justify-center flex-shrink-0">
                    <CheckCircle size={18} className="text-[#c9a844]" />
                  </div>
                  <div>
                    <h3 className="text-[#1a1a1a] mb-1" style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', letterSpacing: '0.04em' }}>
                      {item.title}
                    </h3>
                    <p className="text-gray-500" style={{ fontSize: '0.875rem' }}>{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div
            className="relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #244c45 0%, #1a3830 100%)', padding: '3rem' }}
          >
            <div
              className="absolute top-0 right-0 text-white/5 select-none"
              style={{ fontFamily: 'var(--font-heading)', fontSize: '12rem', fontWeight: 700, lineHeight: 0.8 }}
              aria-hidden="true"
            >
              GC
            </div>
            <div className="relative z-10">
              <h3 className="text-white mb-6" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', letterSpacing: '0.04em' }}>
                Ready to Start Your Project?
              </h3>
              <p className="text-gray-300 mb-8 leading-relaxed" style={{ fontSize: '0.9rem' }}>
                Contact our team today for a free consultation and detailed project estimate. We're here to turn your vision into reality.
              </p>
              <div className="space-y-4">
                <Link
                  to="/contact"
                  className="flex items-center justify-center gap-3 bg-[#c9a844] text-white px-8 py-4 hover:bg-[#b8962d] transition-colors group w-full"
                  style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.1em', fontSize: '0.85rem' }}
                >
                  GET FREE CONSULTATION
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}