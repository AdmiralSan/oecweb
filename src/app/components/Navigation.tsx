import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/services", label: "Services" },
    { path: "/projects", label: "Projects" },
    { path: "/contact", label: "Contact" },
  ];

  const isActive = (path: string) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Main Navigation */}
      <nav
        className={`transition-all duration-300 ${
          isScrolled
            ? "bg-white shadow-lg"
            : "bg-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 flex-shrink-0">
              <div className="w-12 h-12 bg-[#244c45] flex items-center justify-center relative overflow-hidden">
                <span className="text-white font-bold text-lg" style={{ fontFamily: 'var(--font-heading)' }}>OEC</span>
                <div className="absolute bottom-0 right-0 w-4 h-4 bg-[#c9a844]" />
              </div>
              <div>
                <div className="font-bold text-[#244c45] tracking-widest" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', letterSpacing: '0.1em' }}>ON ENGINEERS & CONSTRUCTION</div>
                <div className="text-gray-500 tracking-widest" style={{ fontSize: '0.6rem', letterSpacing: '0.18em' }}>CIVIL · MECHANICAL · ELECTRICAL CONTRACTORS</div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative px-4 py-2 tracking-wider transition-colors group ${
                    isActive(link.path)
                      ? "text-[#244c45]"
                      : "text-gray-700 hover:text-[#244c45]"
                  }`}
                  style={{ fontFamily: 'var(--font-heading)', fontSize: '0.85rem', letterSpacing: '0.1em' }}
                >
                  {link.label}
                  {isActive(link.path) && (
                    <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-[#c9a844]" />
                  )}
                  {!isActive(link.path) && (
                    <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-[#c9a844] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                  )}
                </Link>
              ))}
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-[#244c45]"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white">
            <div className="max-w-7xl mx-auto px-6 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-3 py-3 border-b border-gray-50 transition-colors ${
                    isActive(link.path)
                      ? "text-[#244c45]"
                      : "text-gray-700 hover:text-[#244c45]"
                  }`}
                  style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.1em' }}
                >
                  {isActive(link.path) && <span className="w-1 h-5 bg-[#c9a844]" />}
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}