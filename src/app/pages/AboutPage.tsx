import { motion } from "motion/react";
import { PageHero } from "../components/PageHero";
import { SectionWrapper } from "../components/SectionWrapper";
import { StatCard } from "../components/StatCard";
import { Target, Eye, Award, Shield, Users, Lightbulb, ArrowRight, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

const values = [
  {
    icon: Award,
    title: "Speed",
    description: "Responsive and being proactive. A sense of urgency on all matters related to our customers — we own problems and deliver fast.",
    num: "01",
  },
  {
    icon: Shield,
    title: "Integrity",
    description: "Highest standard of ethics through integrity and trust. No employee acts in conflict with the company's interests.",
    num: "02",
  },
  {
    icon: Users,
    title: "Respect",
    description: "Treat all stakeholders with respect and dignity. Employees are treated with professional respect at all times.",
    num: "03",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Innovative and collaborative approach with our partners to achieve excellence in execution and delivery.",
    num: "04",
  },
];

const team = [
  {
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    name: "Ankita Mishra",
    role: "Partner & Principal Employer",
    since: "2016",
  },
  {
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    name: "Krishna Chandra Mishra",
    role: "Managing Partner & Contact Person",
    since: "2016",
  },
];

const milestones = [
  { year: "2016", event: "Company Founded", desc: "M/s On Engineers and Construction registered as a partnership firm under the Indian Partnership Act, 1932, Lucknow, U.P." },
  { year: "2017", event: "GST & Trade Licences", desc: "Received GST registration (09AAFF01677G1Z2), Labour Dept. registration & Sales Tax licence — fully compliant from day one." },
  { year: "2018", event: "EPF & ESI Registration", desc: "Registered with Employees' Provident Fund Organisation (UPLKO1683031000) and ESI Corporation, Lucknow." },
  { year: "2021", event: "Government Contracts", desc: "Secured multiple contracts with Food Corporation of India — godown repairs and cement concrete roads across Uttar Pradesh." },
  { year: "2023", event: "Steel Plant Entry", desc: "Awarded civil works at Jindal Steel Odisha (HSM) and Rungta Mines Ltd. — marking entry into major industrial projects." },
  { year: "2025", event: "₹20 Crore Turnover", desc: "FY 2024-25 revenue reached ₹2,000 Lakhs (₹20 Crores) — a 4× jump from the previous year with 16+ projects running." },
];

export function AboutPage() {
  return (
    <div className="pt-[80px]">
      <PageHero
        title="About Us"
        subtitle="Registered partnership firm delivering Civil, Mechanical & Electrical works since December 2016."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "About", path: "/about" },
        ]}
        image="https://images.unsplash.com/photo-1692166525289-be57203f44a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxjb25zdHJ1Y3Rpb24lMjBzaXRlJTIwd29ya2VycyUyMGJ1aWxkaW5nfGVufDF8fHx8MTc3NTgxNDg1N3ww&ixlib=rb-4.1.0&q=80&w=1080"
      />

      {/* ============================================================
          COMPANY INTRO
      ============================================================ */}
      <SectionWrapper>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-[#c9a844]" />
              <span className="text-[#c9a844] tracking-widest uppercase" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.2em' }}>
                Our Story
              </span>
            </div>
            <h2
              className="text-[#1a1a1a] mb-6"
              style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, lineHeight: 1.1 }}
            >
              Building Excellence
              <br />
              <span className="text-[#244c45]">Since 2016</span>
            </h2>
            <p className="text-gray-500 leading-relaxed mb-5" style={{ fontSize: '0.95rem' }}>
              Our company was originally formed and registered as a partnership firm under the Indian Partnership Act, 1932 in the name and style of <strong>"M/s On Engineers and Construction"</strong>, pursuant to a deed of partnership dated December 2016, registered with the Registrar of Firms, Lucknow, U.P.
            </p>
            <p className="text-gray-500 leading-relaxed mb-5" style={{ fontSize: '0.95rem' }}>
              The firm has two partners — Ms. Ankita Mishra and Mr. Krishna Chandra Mishra — and specialises in all types of Civil, Mechanical & Electrical construction, serving both government bodies and India's leading industrial corporations.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8" style={{ fontSize: '0.95rem' }}>
              With a workman strength of 400 and a mobilisation capacity of 200 within a month, we scale rapidly to meet project demands — from godown repairs for FCI to massive Blast Furnace and HSM construction at Jindal Steel Odisha.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                "GST & PAN Registered",
                "EPF & ESI Compliant",
                "400+ Workmen Strength",
                "Government & Industrial Clients",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle size={15} className="text-[#c9a844] flex-shrink-0" />
                  <span className="text-gray-600" style={{ fontSize: '0.85rem' }}>{item}</span>
                </div>
              ))}
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center gap-3 bg-[#244c45] text-white px-8 py-4 hover:bg-[#1a3830] transition-colors group"
              style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.1em', fontSize: '0.85rem' }}
            >
              WORK WITH US
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1651331189447-704ac3643c07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxtb2Rlcm4lMjBvZmZpY2UlMjBidWlsZGluZyUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NzU3OTIxMjR8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Modern building"
              className="w-full object-cover shadow-2xl"
              style={{ height: '520px' }}
            />
            <div className="absolute -bottom-4 -left-4 w-28 h-28 border-4 border-[#c9a844] -z-10" />
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-[#244c45]/10 -z-10" />
          </motion.div>
        </div>
      </SectionWrapper>

      {/* ============================================================
          MISSION & VISION — Creative Full-Bleed Split
      ============================================================ */}
      <div className="relative overflow-hidden">

        {/* ── Top label bar ── */}
        <div className="bg-[#0f1923] py-6 flex items-center justify-center gap-4">
          <div className="h-px bg-[#c9a844] w-12" />
          <span className="text-[#c9a844] tracking-[0.3em] uppercase" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.7rem' }}>
            Our Foundation
          </span>
          <div className="h-px bg-[#c9a844] w-12" />
        </div>

        {/* ── Two-panel layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2">

          {/* ══ MISSION PANEL ══ */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative overflow-hidden flex flex-col justify-between"
            style={{ background: 'linear-gradient(135deg, #1a3830 0%, #244c45 60%, #2d5c52 100%)', minHeight: '580px' }}
          >
            {/* Watermark */}
            <div
              className="absolute inset-0 flex items-center justify-center select-none pointer-events-none"
              aria-hidden="true"
            >
              <span
                className="text-white/[0.04] leading-none text-center"
                style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(4rem, 12vw, 9rem)', fontWeight: 700, lineHeight: 0.85 }}
              >
                BUILD<br />TO<br />LAST
              </span>
            </div>

            {/* Grid texture overlay */}
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)',
                backgroundSize: '48px 48px',
              }}
            />

            {/* Gold corner accent */}
            <div className="absolute top-0 left-0 w-2 h-full bg-[#c9a844]" />
            <div className="absolute top-0 left-2 w-24 h-2 bg-[#c9a844]" />

            {/* Content */}
            <div className="relative z-10 p-10 lg:p-14 flex flex-col h-full justify-between">
              {/* Top: label + icon */}
              <div className="flex items-start justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 border-2 border-[#c9a844] flex items-center justify-center">
                    <Target size={20} className="text-[#c9a844]" />
                  </div>
                  <span className="text-[#c9a844] tracking-[0.25em] uppercase" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.7rem' }}>
                    Our Mission
                  </span>
                </div>
                <span
                  className="text-white/10"
                  style={{ fontFamily: 'var(--font-heading)', fontSize: '5rem', fontWeight: 700, lineHeight: 1 }}
                  aria-hidden="true"
                >01</span>
              </div>

              {/* Big slogan */}
              <div className="mb-8">
                <h2
                  className="text-white"
                  style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.4rem, 5vw, 3.6rem)', fontWeight: 700, lineHeight: 1.0, letterSpacing: '-0.01em' }}
                >
                  Build
                </h2>
                <h2
                  style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.4rem, 5vw, 3.6rem)', fontWeight: 700, lineHeight: 1.0, color: '#c9a844', letterSpacing: '-0.01em' }}
                >
                  To Last.
                </h2>
              </div>

              {/* Divider */}
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px bg-white/20 flex-1" />
                <div className="w-1.5 h-1.5 bg-[#c9a844] rotate-45" />
                <div className="h-px bg-white/20 flex-1" />
              </div>

              {/* Body text with highlighted phrases */}
              <div className="space-y-4">
                <p className="text-gray-300 leading-relaxed" style={{ fontSize: '0.9rem' }}>
                  Our mission is to excel with{" "}
                  <span className="text-white border-b border-[#c9a844]">uncompromising trust</span>{" "}
                  in all fields of engineering & technology — Unmatched Performance powered by advanced technology.
                </p>
                <p className="text-gray-400 leading-relaxed" style={{ fontSize: '0.875rem' }}>
                  The secret of our success is commitment to hard work, professional management, and quality & schedule consciousness — delivering outstanding project execution, every time.
                </p>
              </div>

              {/* Bottom pill tags */}
              <div className="flex flex-wrap gap-2 mt-10">
                {["Hard Work", "Quality First", "On Schedule", "Innovation"].map((tag) => (
                  <span key={tag} className="border border-white/20 text-white/60 px-3 py-1" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.65rem', letterSpacing: '0.15em' }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ══ VISION PANEL ══ */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
            className="relative overflow-hidden flex flex-col justify-between"
            style={{ background: '#0f1923', minHeight: '580px' }}
          >
            {/* Watermark */}
            <div
              className="absolute inset-0 flex items-center justify-center select-none pointer-events-none"
              aria-hidden="true"
            >
              <span
                className="text-white/[0.03] leading-none text-center"
                style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(4rem, 12vw, 9rem)', fontWeight: 700, lineHeight: 0.85 }}
              >
                EARN<br />SUCCESS
              </span>
            </div>

            {/* Gold right accent */}
            <div className="absolute top-0 right-0 w-2 h-full bg-[#c9a844]" />
            <div className="absolute top-0 right-2 w-24 h-2 bg-[#c9a844]" />

            {/* Dot-grid texture */}
            <div
              className="absolute inset-0 opacity-[0.05]"
              style={{
                backgroundImage: 'radial-gradient(circle, #c9a844 1px, transparent 1px)',
                backgroundSize: '32px 32px',
              }}
            />

            {/* Content */}
            <div className="relative z-10 p-10 lg:p-14 flex flex-col h-full justify-between">
              {/* Top: label + icon */}
              <div className="flex items-start justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 border-2 border-[#c9a844] flex items-center justify-center">
                    <Eye size={20} className="text-[#c9a844]" />
                  </div>
                  <span className="text-[#c9a844] tracking-[0.25em] uppercase" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.7rem' }}>
                    Our Vision
                  </span>
                </div>
                <span
                  className="text-white/10"
                  style={{ fontFamily: 'var(--font-heading)', fontSize: '5rem', fontWeight: 700, lineHeight: 1 }}
                  aria-hidden="true"
                >02</span>
              </div>

              {/* Big slogan */}
              <div className="mb-8">
                <h2
                  className="text-white"
                  style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.4rem, 5vw, 3.6rem)', fontWeight: 700, lineHeight: 1.0, letterSpacing: '-0.01em' }}
                >
                  Earn Success,
                </h2>
                <h2
                  style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.4rem, 5vw, 3.6rem)', fontWeight: 700, lineHeight: 1.0, color: '#c9a844', letterSpacing: '-0.01em' }}
                >
                  The Hard Way.
                </h2>
              </div>

              {/* Divider */}
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px bg-white/10 flex-1" />
                <div className="w-1.5 h-1.5 bg-[#c9a844] rotate-45" />
                <div className="h-px bg-white/10 flex-1" />
              </div>

              {/* Body text with highlighted phrase */}
              <div className="space-y-4">
                <p className="text-gray-300 leading-relaxed" style={{ fontSize: '0.9rem' }}>
                  To be recognised as the{" "}
                  <span className="text-white border-b border-[#c9a844]">leading construction company</span>{" "}
                  in the areas we operate — through our Performance, our People & Commitment to our Core Values.
                </p>
                <p className="text-gray-400 leading-relaxed" style={{ fontSize: '0.875rem' }}>
                  We wish to collaborate with leading companies across the world to achieve best results through synergy of experience, knowledge, labour, finance, and equipment.
                </p>
              </div>

              {/* Three pillars */}
              <div className="grid grid-cols-3 gap-3 mt-10">
                {[
                  { label: "Performance", icon: "▲" },
                  { label: "People", icon: "◆" },
                  { label: "Commitment", icon: "●" },
                ].map((pillar) => (
                  <div key={pillar.label} className="border border-white/10 p-3 text-center hover:border-[#c9a844]/50 transition-colors">
                    <div className="text-[#c9a844] mb-1" style={{ fontSize: '0.65rem' }}>{pillar.icon}</div>
                    <div className="text-white/70 tracking-wider" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.65rem', letterSpacing: '0.1em' }}>
                      {pillar.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── Bottom connecting bar ── */}
        <div className="bg-[#c9a844] py-5 px-8">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-white tracking-wider text-center sm:text-left" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.8rem', letterSpacing: '0.18em' }}>
              GST: 09AAFF01677G1Z2 &nbsp;|&nbsp; PAN: AAFFO1677G &nbsp;|&nbsp; Est. December 2016, Lucknow U.P.
            </p>
            <div className="flex items-center gap-2 text-white/80" style={{ fontSize: '0.75rem', fontFamily: 'var(--font-heading)', letterSpacing: '0.12em' }}>
              <span className="w-4 h-px bg-white/60" />
              REGISTERED PARTNERSHIP FIRM
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================
          CORE VALUES
      ============================================================ */}
      <SectionWrapper>
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#c9a844]" />
            <span className="text-[#c9a844] tracking-widest uppercase" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.2em' }}>
              What Drives Us
            </span>
            <div className="w-8 h-px bg-[#c9a844]" />
          </div>
          <h2 className="text-[#1a1a1a]" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700 }}>
            Our Core Values
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-white border border-gray-100 p-8 hover:shadow-xl transition-all hover:-translate-y-1 relative overflow-hidden"
            >
              {/* Number watermark */}
              <div
                className="absolute -bottom-4 -right-2 text-gray-50 select-none group-hover:text-[#c9a844]/10 transition-colors"
                style={{ fontFamily: 'var(--font-heading)', fontSize: '5rem', fontWeight: 700, lineHeight: 1 }}
                aria-hidden="true"
              >
                {value.num}
              </div>
              <div className="relative z-10">
                <div className="w-14 h-14 bg-[#244c45] flex items-center justify-center mb-5 group-hover:bg-[#c9a844] transition-colors">
                  <value.icon size={28} className="text-white" />
                </div>
                <h3 className="text-[#1a1a1a] mb-3" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', letterSpacing: '0.04em' }}>
                  {value.title}
                </h3>
                <p className="text-gray-500 leading-relaxed" style={{ fontSize: '0.875rem' }}>
                  {value.description}
                </p>
              </div>
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#c9a844] group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* ============================================================
          TIMELINE / MILESTONES
      ============================================================ */}
      <SectionWrapper className="bg-[#0f1923]">
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#c9a844]" />
            <span className="text-[#c9a844] tracking-widest uppercase" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.2em' }}>
              Our Journey
            </span>
            <div className="w-8 h-px bg-[#c9a844]" />
          </div>
          <h2 className="text-white" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700 }}>
            Key Milestones
          </h2>
        </div>

        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-700 hidden lg:block" />

          <div className="space-y-8 lg:space-y-0">
            {milestones.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`relative flex items-center lg:mb-8 ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
              >
                <div className={`w-full lg:w-5/12 ${i % 2 === 0 ? 'lg:text-right lg:pr-16' : 'lg:text-left lg:pl-16'} mb-4 lg:mb-0`}>
                  <div className="bg-[#1a2535] border border-gray-700 p-6 hover:border-[#c9a844]/40 transition-colors">
                    <div className="text-[#c9a844] mb-1" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.8rem', letterSpacing: '0.15em' }}>
                      {m.year}
                    </div>
                    <div className="text-white mb-2" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', letterSpacing: '0.04em' }}>
                      {m.event}
                    </div>
                    <div className="text-gray-400" style={{ fontSize: '0.85rem' }}>{m.desc}</div>
                  </div>
                </div>

                {/* Center dot */}
                <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-[#c9a844] border-4 border-[#0f1923] z-10" />

                <div className="w-full lg:w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ============================================================
          LEADERSHIP TEAM
      ============================================================ */}
      <SectionWrapper className="bg-[#f5f5f0]">
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#c9a844]" />
            <span className="text-[#c9a844] tracking-widest uppercase" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.2em' }}>
              Meet The Partners
            </span>
            <div className="w-8 h-px bg-[#c9a844]" />
          </div>
          <h2 className="text-[#1a1a1a]" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700 }}>
            Our Leadership
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-white overflow-hidden shadow-md hover:shadow-xl transition-all"
            >
              <div className="relative overflow-hidden" style={{ height: '300px' }}>
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#244c45]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white/80" style={{ fontSize: '0.75rem', fontFamily: 'var(--font-heading)' }}>Since {member.since}</span>
                </div>
              </div>
              <div className="p-5 border-b-4 border-transparent group-hover:border-[#c9a844] transition-colors">
                <h3 className="text-[#1a1a1a] mb-1" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', letterSpacing: '0.04em' }}>
                  {member.name}
                </h3>
                <p className="text-[#244c45]" style={{ fontSize: '0.8rem', fontFamily: 'var(--font-heading)', letterSpacing: '0.08em' }}>
                  {member.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* ============================================================
          STATS SECTION
      ============================================================ */}
      <div
        className="relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #244c45 0%, #1a3830 100%)' }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-px bg-[#c9a844]" />
              <span className="text-[#c9a844] tracking-widest uppercase" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.2em' }}>
                Our Impact
              </span>
              <div className="w-8 h-px bg-[#c9a844]" />
            </div>
            <h2 className="text-white" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700 }}>
              Numbers in Numbers
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/10">
            <StatCard value="16" label="Completed Projects" suffix="+" dark />
            <StatCard value="10" label="Major Clients" suffix="+" dark />
            <StatCard value="8" label="Years Experience" suffix="+" dark />
            <StatCard value="400" label="Workmen Strength" suffix="+" dark />
          </div>
        </div>
      </div>
    </div>
  );
}