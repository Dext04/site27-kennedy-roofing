"use client";

import { Phone } from "lucide-react";
import { useState, useEffect } from "react";

export default function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Mobile floating call button */}
      <a
        href="tel:01614567890"
        className="md:hidden fixed bottom-5 right-5 z-50 bg-warm hover:bg-warm-dark text-white w-14 h-14 rounded-full flex items-center justify-center shadow-xl shadow-warm/30 animate-fade-in"
        aria-label="Call Kennedy Roofing"
      >
        <Phone className="w-6 h-6" />
      </a>

      {/* Desktop sticky CTA */}
      <div className="hidden md:block fixed bottom-6 right-6 z-50 animate-fade-in">
        <a
          href="#contact"
          className="bg-warm hover:bg-warm-dark text-white px-5 py-3 rounded-xl font-semibold text-sm shadow-xl shadow-warm/25 flex items-center gap-2 transition-colors"
        >
          <Phone className="w-4 h-4" />
          Get Free Quote
        </a>
      </div>
    </>
  );
}
