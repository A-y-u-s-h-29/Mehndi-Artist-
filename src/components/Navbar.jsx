// src/components/Navbar.jsx
import { useLocation } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { useState } from "react";
import Logo from "/images/Mehandilogo.jpg";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: "/#home", label: "Home" },
    { path: "/#services", label: "Mehndi Services" },
    { path: "/#portfolio", label: "Mehndi Portfolio" },
    { path: "/#testimonials", label: "Client Reviews" },
    { path: "/#contact", label: "Contact" },
    { path: "/mehndi-form", label: "Book Bridal Mehndi" },
  ];

  const isActiveLink = (hash) => location.hash === hash;

  return (
    <nav className="bg-white/80 backdrop-blur-sm border-b border-amber-200/60 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <HashLink smooth to="/#home" className="flex items-center gap-3">
            <img 
              src={Logo} 
              alt="Best Bridal Mehndi Artist Logo – Professional Henna Services" 
              className="w-10 h-10 object-contain rounded-lg shadow-sm"
            />
            <span className="text-xl font-bold bg-gradient-to-br from-amber-900 to-orange-800 bg-clip-text text-transparent">
              Best Bridal Mehndi Artist
            </span>
          </HashLink>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <HashLink
                smooth
                key={link.path}
                to={link.path}
                className={`relative font-medium transition-all duration-300 ${
                  isActiveLink(link.path.replace("/#", "#"))
                    ? "text-amber-700 font-semibold"
                    : "text-amber-900 hover:text-amber-700"
                }`}
              >
                {link.label}
              </HashLink>
            ))}
          </div>

          {/* Mobile Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-amber-900 hover:text-amber-700 transition-colors p-2"
            >
              {isMobileMenuOpen ? "✖" : "☰"}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-sm border-t border-amber-200/60">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navLinks.map((link) => (
                <HashLink
                  smooth
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-3 py-2 rounded-lg transition-all duration-300 ${
                    isActiveLink(link.path.replace("/#", "#"))
                      ? "bg-amber-50 text-amber-700 font-semibold border-l-4 border-amber-600"
                      : "text-amber-900 hover:bg-amber-50 hover:text-amber-700"
                  }`}
                >
                  {link.label}
                </HashLink>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
