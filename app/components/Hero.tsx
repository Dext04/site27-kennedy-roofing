"use client";

import { Phone, ChevronRight, Shield, Clock, MapPin, Star, BadgeCheck } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-light to-charcoal" />
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1632759145351-1d592919f522?w=1600&q=80')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/60" />

      {/* Subtle pattern overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.03) 35px, rgba(255,255,255,.03) 70px)`,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 md:py-28 lg:py-36">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="animate-fade-in-up opacity-0 inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full px-4 py-2 mb-6">
            <BadgeCheck className="w-4 h-4 text-warm-light" />
            <span className="text-white/90 text-sm font-medium">
              Trusted Local Roofers — Over 20 Years&apos; Experience
            </span>
          </div>

          {/* Headline */}
          <h1 className="animate-fade-in-up opacity-0 delay-100 font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-[1.1] mb-6">
            Trusted Roof Repairs
            <span className="block text-warm-light">in Manchester</span>
          </h1>

          {/* Subheading */}
          <p className="animate-fade-in-up opacity-0 delay-200 text-lg md:text-xl text-slate-light max-w-xl mb-8 leading-relaxed">
            From emergency leak repairs to complete re-roofs, Kennedy Roofing
            delivers reliable, quality workmanship across Manchester and Greater
            Manchester. Free quotes, honest advice, no fuss.
          </p>

          {/* CTAs */}
          <div className="animate-fade-in-up opacity-0 delay-300 flex flex-col sm:flex-row gap-4 mb-10">
            <a
              href="#contact"
              className="bg-warm hover:bg-warm-dark text-white px-7 py-4 rounded-xl font-semibold text-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-warm/25"
            >
              Get Free Quote
              <ChevronRight className="w-5 h-5" />
            </a>
            <a
              href="tel:01614567890"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/20 px-7 py-4 rounded-xl font-semibold text-lg transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" />
              Call 0161 456 7890
            </a>
          </div>

          {/* Trust indicators */}
          <div className="animate-fade-in-up opacity-0 delay-400 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Shield, label: "Fully Insured" },
              { icon: BadgeCheck, label: "Free Quotes" },
              { icon: Clock, label: "Fast Response" },
              { icon: MapPin, label: "Local Roofers" },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2.5 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg px-3 py-2.5"
              >
                <Icon className="w-4 h-4 text-warm-light shrink-0" />
                <span className="text-white/90 text-sm font-medium">
                  {label}
                </span>
              </div>
            ))}
          </div>

          {/* Review snippet */}
          <div className="animate-fade-in-up opacity-0 delay-500 mt-8 flex items-center gap-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 text-warm-light fill-warm-light"
                />
              ))}
            </div>
            <span className="text-white/70 text-sm">
              Rated 4.9/5 from 120+ local reviews
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
