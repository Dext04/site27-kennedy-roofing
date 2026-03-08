"use client";

import { useState, useEffect } from "react";
import { Phone, Menu, X, ChevronRight } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Areas We Cover", href: "#areas" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top bar */}
      <div className="bg-navy text-white text-sm py-2 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <p className="text-slate-light">
            Serving Manchester &amp; Greater Manchester — Fully Insured
          </p>
          <a
            href="tel:01614567890"
            className="flex items-center gap-2 text-warm-light hover:text-warm transition-colors font-semibold"
          >
            <Phone className="w-3.5 h-3.5" />
            0161 456 7890
          </a>
        </div>
      </div>

      {/* Main header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg shadow-black/5"
            : "bg-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-18 md:h-20">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-3 shrink-0">
              <div className="w-10 h-10 md:w-11 md:h-11 bg-navy rounded-lg flex items-center justify-center">
                <span className="text-warm font-heading text-lg md:text-xl font-bold">
                  K
                </span>
              </div>
              <div className="leading-tight">
                <span className="font-heading text-navy text-lg md:text-xl block">
                  Kennedy Roofing
                </span>
                <span className="text-slate-mid text-xs tracking-wide hidden sm:block">
                  & Co Ltd
                </span>
              </div>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-3 py-2 text-sm text-slate-dark hover:text-navy font-medium transition-colors rounded-lg hover:bg-off-white"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="tel:01614567890"
                className="flex items-center gap-2 text-navy font-semibold text-sm"
              >
                <Phone className="w-4 h-4 text-warm" />
                0161 456 7890
              </a>
              <a
                href="#contact"
                className="bg-warm hover:bg-warm-dark text-white px-5 py-2.5 rounded-lg font-semibold text-sm transition-all duration-200 flex items-center gap-1.5 shadow-md shadow-warm/20"
              >
                Get Free Quote
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>

            {/* Mobile buttons */}
            <div className="flex lg:hidden items-center gap-3">
              <a
                href="tel:01614567890"
                className="bg-navy text-white p-2.5 rounded-lg"
              >
                <Phone className="w-4 h-4" />
              </a>
              <button
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className="p-2.5 rounded-lg text-navy hover:bg-off-white transition-colors"
                aria-label="Toggle menu"
              >
                {isMobileOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileOpen && (
          <div className="lg:hidden border-t border-border bg-white animate-fade-in">
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileOpen(false)}
                  className="block px-4 py-3 text-slate-dark hover:text-navy hover:bg-off-white rounded-lg font-medium transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 border-t border-border mt-3">
                <a
                  href="#contact"
                  onClick={() => setIsMobileOpen(false)}
                  className="block w-full bg-warm hover:bg-warm-dark text-white text-center px-5 py-3 rounded-lg font-semibold transition-colors"
                >
                  Get Free Quote
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
