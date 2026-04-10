import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PageHero } from "../components/PageHero";
import { SectionWrapper } from "../components/SectionWrapper";
import { ProjectCard } from "../components/ProjectCard";
import { ArrowRight, MapPin, Calendar, Maximize } from "lucide-react";
import { Link } from "react-router-dom";

const projects = [
  {
    image: "https://images.unsplash.com/photo-1763478481810-edeac96d94a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxjb25zdHJ1Y3Rpb24lMjBtYWNoaW5lcnklMjBleGNhdmF0b3IlMjBjcmFuZXxlbnwxfHx8fDE3NzU4NDE3NjR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Construction of HSM — Jindal Steel Odisha",
    category: "Steel Plant",
    description: "Hot Strip Mill civil construction at Jindal Steel Odisha Limited, Angul — including drain walls, coil yard flooring, and HRSCC tank slab shuttering.",
    year: "2024–2025",
    location: "Angul, Odisha",
    size: "₹18.00 Crore",
  },
  {
    image: "https://images.unsplash.com/photo-1692166623396-1a44298e22fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBzaXRlJTIwY3JhbmUlMjB3b3JrZXJzJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzc1ODQzMTIyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Construction of BF2 — Jindal Steel Odisha",
    category: "Steel Plant",
    description: "Blast Furnace No. 2 construction at JSOL Angul — HRC concrete, slag pit walls, and heavy industrial civil works.",
    year: "2024–2025",
    location: "Angul, Odisha",
    size: "₹8.71 Crore",
  },
  {
    image: "https://images.unsplash.com/photo-1761550328565-acf20effb1c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwc3RlZWwlMjBzdHJ1Y3R1cmUlMjBicmlkZ2UlMjBpbmZyYXN0cnVjdHVyZXxlbnwxfHx8fDE3NzU4NDMxMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "RCC Road & Drain — JSW Energy (Main Gates)",
    category: "Infrastructure",
    description: "RCC road and drain construction at Main Gates for JSW Energy / KMPCL — large-scale infrastructure project for FY 2025–26.",
    year: "2025–2026",
    location: "JSW Energy Site",
    size: "₹22.44 Crore",
  },
  {
    image: "https://images.unsplash.com/photo-1766524554968-c8374b7d7355?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxjb25zdHJ1Y3Rpb24lMjBtYWNoaW5lcnklMjBleGNhdmF0b3IlMjBjcmFuZXxlbnwxfHx8fDE3NzU4NDE3NjR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "RCC Road & Drain — JSW Energy",
    category: "Infrastructure",
    description: "Pavement Quality Concrete (PQC) road and drain works at JSW Energy Limited site — precision laying and finishing.",
    year: "2025",
    location: "JSW Energy Site",
    size: "₹5.76 Crore",
  },
  {
    image: "https://images.unsplash.com/photo-1692166516388-59870b72f2ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMHx8Y29uc3RydWN0aW9uJTIwc2l0ZSUyMHdvcmtlcnMlMjBidWlsZGluZ3xlbnwxfHx8fDE3NzU4MTQ4NTd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "CTL Project — Jindal Steel Odisha",
    category: "Steel Plant",
    description: "Drain and flooring works for the Cut-to-Length (CTL) project at Jindal Steel Odisha Limited, Angul.",
    year: "2025–2026",
    location: "Angul, Odisha",
    size: "₹5.55 Crore",
  },
  {
    image: "https://images.unsplash.com/photo-1651666176094-2bef8442db12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBidWlsZGluZyUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NzU3OTIxMjR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Primary Crusher & Ground Stockpile — Llyod Metals",
    category: "Industrial",
    description: "Primary crusher raft and ground stockpile construction for Llyod Metals & Energy Limited at Gadchiroli site.",
    year: "2025–2026",
    location: "Gadchiroli, Maharashtra",
    size: "₹2.88 Crore",
  },
  {
    image: "https://images.unsplash.com/photo-1764856601179-dfeca7b37e4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxjb25zdHJ1Y3Rpb24lMjBzaXRlJTIwd29ya2VycyUyMGJ1aWxkaW5nfGVufDF8fHx8MTc3NTgxNDg1N3ww&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Store Shed and Flooring — JSW Energy",
    category: "Infrastructure",
    description: "Store shed construction and industrial flooring works at JSW Energy Limited.",
    year: "2025",
    location: "JSW Energy Site",
    size: "₹3.22 Crore",
  },
  {
    image: "https://images.unsplash.com/photo-1674981208693-de5a9c4c4f44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxtb2Rlcm4lMjBvZmZpY2UlMjBidWlsZGluZyUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NzU3OTIxMjR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Godown Verandah Repair — Food Corporation of India",
    category: "Government",
    description: "Repair of godown verandah at FSD Roza and FSD Shyam Nagar for the Food Corporation of India — Class B contractor work.",
    year: "2021–2022",
    location: "Uttar Pradesh",
    size: "₹93.71 Lakh",
  },
  {
    image: "https://images.unsplash.com/photo-1763478501239-e303465c6670?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMHx8Y29uc3RydWN0aW9uJTIwbWFjaGluZXJ5JTIwZXhjYXZhdG9yJTIwY3JhbmV8ZW58MXx8fHwxNzc1ODQxNzY0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Cement Concrete Roads — Food Corporation of India",
    category: "Government",
    description: "Cement concrete road construction at FSD Fatehpur and FSD Talkatora, Lucknow for Food Corporation of India.",
    year: "2022–2023",
    location: "Uttar Pradesh",
    size: "₹89.89 Lakh",
  },
  {
    image: "https://images.unsplash.com/photo-1651331189280-16715dee5205?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxtb2Rlcm4lMjBvZmZpY2UlMjBidWlsZGluZyUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NzU3OTIxMjR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Worker Rooms G+2 — Rungta Mines Limited",
    category: "Industrial",
    description: "Ground + 2 floor worker accommodation block construction at Rungta Mines Limited.",
    year: "2023–2024",
    location: "Rungta Mines Site",
    size: "₹2.65 Crore",
  },
];

const categories = ["All", "Steel Plant", "Infrastructure", "Industrial", "Government"];

export function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="pt-[80px]">
      <PageHero
        title="Our Projects"
        subtitle="A portfolio of completed works across steel plants, infrastructure, industrial & government sectors."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Projects", path: "/projects" },
        ]}
        image="https://images.unsplash.com/photo-1692166525289-be57203f44a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxjb25zdHJ1Y3Rpb24lMjBzaXRlJTIwd29ya2VycyUyMGJ1aWxkaW5nfGVufDF8fHx8MTc3NTgxNDg1N3ww&ixlib=rb-4.1.0&q=80&w=1080"
      />

      {/* ============================================================
          FILTER + GRID
      ============================================================ */}
      <SectionWrapper>
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#c9a844]" />
            <span className="text-[#c9a844] tracking-widest uppercase" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.2em' }}>
              Portfolio
            </span>
            <div className="w-8 h-px bg-[#c9a844]" />
          </div>
          <h2
            className="text-[#1a1a1a] mb-4"
            style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700 }}
          >
            Portfolio of Excellence
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto mb-10" style={{ fontSize: '0.95rem' }}>
            From Steel Plant civil works at Jindal Steel Odisha to government infrastructure for FCI — explore our completed and ongoing projects.
          </p>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-0 border border-gray-200 w-fit mx-auto overflow-hidden">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-8 py-3 transition-all ${
                  selectedCategory === category
                    ? "bg-[#244c45] text-white"
                    : "bg-white text-gray-600 hover:bg-[#f5f5f0]"
                }`}
                style={{ fontFamily: 'var(--font-heading)', fontSize: '0.85rem', letterSpacing: '0.1em' }}
              >
                {category.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <ProjectCard {...project} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400" style={{ fontSize: '1.1rem' }}>No projects found in this category.</p>
          </div>
        )}
      </SectionWrapper>

      {/* ============================================================
          PROJECT STATS — Dark
      ============================================================ */}
      <div className="bg-[#0f1923]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-gray-800">
            {[
              { val: "16+", label: "Projects Completed" },
              { val: "₹70 Cr+", label: "Total Project Value" },
              { val: "10+", label: "Major Clients" },
              { val: "400+", label: "Workmen Strength" },
            ].map((stat, i) => (
              <div key={i} className="text-center px-4">
                <div className="text-white mb-1" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1 }}>
                  <span className="text-[#c9a844]">{stat.val}</span>
                </div>
                <div className="text-gray-500 uppercase tracking-widest" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.7rem', letterSpacing: '0.15em' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ============================================================
          FEATURED PROJECT DETAIL
      ============================================================ */}
      <SectionWrapper className="bg-[#f5f5f0]">
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-px bg-[#c9a844]" />
              <span className="text-[#c9a844] tracking-widest uppercase" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.2em' }}>
                Featured Project
              </span>
            </div>
            <h2 className="text-[#1a1a1a]" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight: 700 }}>
              Construction of HSM — Jindal Steel Odisha
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-gray-500 leading-relaxed mb-8" style={{ fontSize: '0.95rem' }}>
              Our largest single project — Hot Strip Mill civil construction at Jindal Steel Odisha Limited, Angul. Scope includes drain wall construction, coil yard flooring, HRC concrete, HRSCC tank slab shuttering, and comprehensive civil infrastructure across the HSM site.
            </p>

            <div className="grid grid-cols-2 gap-px bg-gray-200 border border-gray-200 mb-8">
              {[
                { label: "Location", value: "Angul, Odisha", icon: MapPin },
                { label: "Duration", value: "May 2024 – Jul 2025", icon: Calendar },
                { label: "Value", value: "₹18.00 Crore", icon: Maximize },
                { label: "Client", value: "Jindal Steel Odisha Ltd.", icon: Calendar },
              ].map((detail, i) => (
                <div key={i} className="bg-white p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <detail.icon size={14} className="text-[#c9a844]" />
                    <span className="text-gray-400 uppercase tracking-wider" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.7rem', letterSpacing: '0.15em' }}>
                      {detail.label}
                    </span>
                  </div>
                  <div className="text-[#1a1a1a]" style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', letterSpacing: '0.03em' }}>
                    {detail.value}
                  </div>
                </div>
              ))}
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center gap-3 bg-[#244c45] text-white px-8 py-4 hover:bg-[#1a3830] transition-colors group"
              style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.1em', fontSize: '0.85rem' }}
            >
              START YOUR PROJECT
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
              src="https://images.unsplash.com/photo-1763478481810-edeac96d94a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxjb25zdHJ1Y3Rpb24lMjBtYWNoaW5lcnklMjBleGNhdmF0b3IlMjBjcmFuZXxlbnwxfHx8fDE3NzU4NDE3NjR8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Featured project"
              className="w-full h-full object-cover shadow-2xl"
              style={{ minHeight: '400px' }}
            />
            <div className="absolute top-0 left-0 bg-[#c9a844] text-white px-5 py-2" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.15em' }}>
              FEATURED
            </div>
          </motion.div>
        </div>
      </SectionWrapper>
    </div>
  );
}