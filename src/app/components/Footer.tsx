import { Link } from "react-router-dom";
import { Mail, MapPin, Facebook, Linkedin, Instagram, ArrowRight } from "lucide-react";

export function Footer() {
  const services = [
    "Civil Construction",
    "Mechanical Engineering",
    "Electrical Works",
    "Project Management",
    "Steel Plant Works",
    "Infrastructure Development",
  ];

  const quickLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About Us" },
    { path: "/services", label: "Our Services" },
    { path: "/projects", label: "Projects" },
    { path: "/contact", label: "Contact Us" },
  ];

  return (
    <footer className="bg-[#0f1923] text-white">
      {/* Gold accent top bar */}
      <div className="h-1 bg-gradient-to-r from-[#c9a844] via-[#244c45] to-[#c9a844]" />

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-[#244c45] flex items-center justify-center relative overflow-hidden flex-shrink-0">
                <span className="text-white font-bold" style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem' }}>OEC</span>
                <div className="absolute bottom-0 right-0 w-4 h-4 bg-[#c9a844]" />
              </div>
              <div>
                <div className="font-bold text-white tracking-wider" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.95rem' }}>ON ENGINEERS & CONSTRUCTION</div>
                <div className="text-gray-500 tracking-widest" style={{ fontSize: '0.6rem', letterSpacing: '0.18em' }}>CIVIL · MECHANICAL · ELECTRICAL</div>
              </div>
            </Link>
            <p className="text-gray-400 leading-relaxed mb-6" style={{ fontSize: '0.875rem' }}>
              A registered partnership firm delivering exceptional Civil, Mechanical & Electrical construction works across government and industrial sectors since December 2016.
            </p>
            <div className="flex gap-3">
              {[
                { icon: <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>, label: "Facebook" },
                { icon: <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>, label: "LinkedIn" },
                { icon: <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>, label: "Instagram" },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  aria-label={social.label}
                  className="w-9 h-9 border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white hover:border-[#c9a844] hover:bg-[#c9a844]/10 transition-all duration-200"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white mb-6 pb-3 border-b border-gray-700 tracking-widest" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.9rem', letterSpacing: '0.15em' }}>
              QUICK LINKS
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="flex items-center gap-2 text-gray-400 hover:text-[#c9a844] transition-colors group"
                    style={{ fontSize: '0.875rem' }}
                  >
                    <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity -ml-4 group-hover:ml-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white mb-6 pb-3 border-b border-gray-700 tracking-widest" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.9rem', letterSpacing: '0.15em' }}>
              OUR SERVICES
            </h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service} className="flex items-center gap-2 text-gray-400" style={{ fontSize: '0.875rem' }}>
                  <span className="w-1 h-1 bg-[#c9a844] rounded-full flex-shrink-0" />
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white mb-6 pb-3 border-b border-gray-700 tracking-widest" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.9rem', letterSpacing: '0.15em' }}>
              CONTACT INFO
            </h3>
            <ul className="space-y-5">
              <li className="flex items-start gap-4">
                <div className="w-9 h-9 bg-[#244c45] flex items-center justify-center flex-shrink-0">
                  <MapPin size={16} className="text-[#c9a844]" />
                </div>
                <span className="text-gray-400 leading-relaxed" style={{ fontSize: '0.875rem' }}>
                  KN No:342 Kanchanpur Matiyari<br />Chinhat, Lucknow - 226028
                </span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-9 h-9 bg-[#244c45] flex items-center justify-center flex-shrink-0">
                  <Mail size={16} className="text-[#c9a844]" />
                </div>
                <a href="mailto:onengineersmd@gmail.com" className="text-gray-400 hover:text-[#c9a844] transition-colors" style={{ fontSize: '0.875rem' }}>
                  onengineersmd@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-9 h-9 bg-[#244c45] flex items-center justify-center flex-shrink-0">
                  <Mail size={16} className="text-[#c9a844]" />
                </div>
                <a href="mailto:md@oecinfratech.com" className="text-gray-400 hover:text-[#c9a844] transition-colors" style={{ fontSize: '0.875rem' }}>
                  md@oecinfratech.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-gray-500" style={{ fontSize: '0.8rem' }}>
            <p>© 2026 <span className="text-[#c9a844]">On Engineers & Construction</span>. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-[#c9a844] transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-[#c9a844] transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-[#c9a844] transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}