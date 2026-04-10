import { useState } from "react";
import { motion } from "motion/react";
import { PageHero } from "../components/PageHero";
import { SectionWrapper } from "../components/SectionWrapper";
import { Mail, MapPin, Clock, ArrowRight, CheckCircle } from "lucide-react";

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", phone: "", company: "", service: "", message: "" });
    }, 4000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const inputClass = "w-full px-4 py-3 bg-[#f5f5f0] border border-transparent focus:border-[#244c45] focus:bg-white focus:outline-none transition-all text-gray-800 placeholder-gray-400";

  const contactItems = [
    {
      icon: MapPin,
      title: "Office Address",
      lines: ["KN No:342 Kanchanpur Matiyari", "Chinhat, Lucknow - 226028, U.P."],
    },
    {
      icon: Mail,
      title: "Email Address",
      lines: ["onengineersmd@gmail.com", "onengineersandconstruction@gmail.com"],
    },
    {
      icon: Clock,
      title: "Business Hours",
      lines: ["Mon – Sat: 9:00 AM – 7:00 PM", "Contact: Krishna Mishra"],
    },
  ];

  return (
    <div className="pt-[80px]">
      <PageHero
        title="Contact Us"
        subtitle="Reach out to our team — we respond within 24 hours."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Contact", path: "/contact" },
        ]}
        image="https://images.unsplash.com/photo-1774599730788-a74cd9253b56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjB0ZWFtJTIwbWVldGluZyUyMHBsYW5uaW5nfGVufDF8fHx8MTc3NTg0MTc2NXww&ixlib=rb-4.1.0&q=80&w=1080"
      />

      {/* ============================================================
          MAIN CONTACT SECTION
      ============================================================ */}
      <SectionWrapper>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

          {/* ---- LEFT: Form ---- */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-[#c9a844]" />
              <span className="text-[#c9a844] tracking-widest uppercase" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.2em' }}>
                Send a Message
              </span>
            </div>
            <h2
              className="text-[#1a1a1a] mb-3"
              style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 700 }}
            >
              Get in Touch
            </h2>
            <p className="text-gray-500 mb-8" style={{ fontSize: '0.95rem' }}>
              Have a project in mind? Fill out the form and our team will get back to you within 24 hours with a detailed response.
            </p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[#244c45]/10 border border-[#244c45]/20 p-10 text-center"
              >
                <div className="w-16 h-16 bg-[#244c45] flex items-center justify-center mx-auto mb-5">
                  <CheckCircle size={32} className="text-[#c9a844]" />
                </div>
                <h3 className="text-[#244c45] mb-3" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem' }}>
                  Message Sent!
                </h3>
                <p className="text-gray-600" style={{ fontSize: '0.9rem' }}>
                  Thank you for reaching out. We'll get back to you within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-gray-700 mb-2 uppercase tracking-wider" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.1em' }}>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-gray-700 mb-2 uppercase tracking-wider" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.1em' }}>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="john@example.com"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2 uppercase tracking-wider" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.1em' }}>
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter phone number"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-gray-700 mb-2 uppercase tracking-wider" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.1em' }}>
                      Company
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Your Company"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2 uppercase tracking-wider" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.1em' }}>
                      Service Needed
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="">Select a service</option>
                      <option value="general">General Construction</option>
                      <option value="renovation">Renovations & Remodeling</option>
                      <option value="project-management">Project Management</option>
                      <option value="design-build">Design & Build</option>
                      <option value="consulting">Consulting Services</option>
                      <option value="infrastructure">Infrastructure Development</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2 uppercase tracking-wider" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.1em' }}>
                    Project Details *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    placeholder="Describe your project, timeline, and any specific requirements..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#244c45] text-white py-4 hover:bg-[#1a3830] transition-colors group flex items-center justify-center gap-3"
                  style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.15em', fontSize: '0.9rem' }}
                >
                  SEND MESSAGE
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            )}
          </motion.div>

          {/* ---- RIGHT: Contact Info ---- */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-[#c9a844]" />
              <span className="text-[#c9a844] tracking-widest uppercase" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.2em' }}>
                Contact Info
              </span>
            </div>
            <h2
              className="text-[#1a1a1a] mb-3"
              style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 700 }}
            >
              We'd Love to Hear From You
            </h2>
            <p className="text-gray-500 mb-8" style={{ fontSize: '0.9rem' }}>
              Reach out through any channel that's convenient for you.
            </p>

            <div className="space-y-5 mb-8">
              {contactItems.map((item, i) => (
                <div key={i} className="flex items-start gap-4 group">
                  <div className="w-11 h-11 bg-[#244c45] flex items-center justify-center flex-shrink-0 group-hover:bg-[#c9a844] transition-colors">
                    <item.icon size={18} className="text-white" />
                  </div>
                  <div>
                    <div className="text-[#1a1a1a] mb-1" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.9rem', letterSpacing: '0.04em' }}>
                      {item.title}
                    </div>
                    {item.lines.map((line, j) => (
                      <div key={j} className="text-gray-500" style={{ fontSize: '0.85rem' }}>
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Emergency CTA */}
            <div className="bg-[#0f1923] p-6">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 bg-[#c9a844] animate-pulse" />
                <span className="text-[#c9a844] uppercase tracking-wider" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.7rem', letterSpacing: '0.2em' }}>
                  Emergency Line
                </span>
              </div>
              <h3 className="text-white mb-2" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem' }}>
                24/7 Emergency Support
              </h3>
              <p className="text-gray-400 mb-4" style={{ fontSize: '0.8rem' }}>
                For urgent construction issues on active project sites.
              </p>
              <a
                href="mailto:md@oecinfratech.com"
                className="flex items-center gap-3 bg-[#c9a844] text-white px-6 py-3 hover:bg-[#b8962d] transition-colors w-full justify-center"
                style={{ fontFamily: 'var(--font-heading)', fontSize: '0.85rem', letterSpacing: '0.1em' }}
              >
                <Mail size={16} />
                EMAIL SUPPORT
              </a>
            </div>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* ============================================================
          MAP SECTION
      ============================================================ */}
      <div className="bg-[#f5f5f0]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 gap-8 items-stretch">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-px bg-[#c9a844]" />
                <span className="text-[#c9a844] tracking-widest uppercase" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.2em' }}>
                  Find Us
                </span>
              </div>
              <h2 className="text-[#1a1a1a] mb-5" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', fontWeight: 700 }}>
                Our Location
              </h2>
              <p className="text-gray-500 mb-6" style={{ fontSize: '0.9rem', lineHeight: 1.7 }}>
                Visit us at our main office in the Industrial District. We welcome project consultations by appointment.
              </p>
              <div className="flex items-start gap-4 p-5 bg-white border-l-4 border-[#c9a844]">
                <MapPin size={20} className="text-[#244c45] flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-[#1a1a1a] mb-1" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.9rem' }}>
                    KN No:342 Kanchanpur Matiyari
                  </div>
                  <div className="text-gray-500" style={{ fontSize: '0.85rem' }}>Chinhat, Lucknow</div>
                  <div className="text-gray-500" style={{ fontSize: '0.85rem' }}>Uttar Pradesh - 226028</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================
          CTA STRIP
      ============================================================ */}
      <div
        className="relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #244c45 0%, #1a3830 100%)' }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-px bg-[#c9a844]" />
                <span className="text-[#c9a844] tracking-widest uppercase" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.2em' }}>
                  Let's Talk
                </span>
              </div>
              <h2 className="text-white" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: 700 }}>
                Have Questions? We're Here.
              </h2>
              <p className="text-gray-300 mt-2" style={{ fontSize: '0.95rem' }}>
                Our team is ready to discuss your project and provide expert guidance.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
              <a
                href="mailto:md@oecinfratech.com"
                className="inline-flex items-center gap-3 border border-white/40 text-white px-8 py-4 hover:bg-white/10 hover:border-white transition-all"
                style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.1em', fontSize: '0.85rem' }}
              >
                <Mail size={16} />
                EMAIL US
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}