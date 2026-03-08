import { AlertTriangle, Phone, ChevronRight } from "lucide-react";

export default function EmergencyCTA() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-red-700 via-red-800 to-red-900" />
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(255,255,255,.04) 20px, rgba(255,255,255,.04) 40px)`,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-20">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/15 rounded-2xl mb-6">
            <AlertTriangle className="w-8 h-8 text-white" />
          </div>

          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-white mb-4">
            Emergency Roof Repair?
          </h2>
          <p className="text-red-100 text-lg md:text-xl mb-4 max-w-2xl mx-auto">
            Leaking roof? Storm damage? Slipped slates or tiles? Damaged
            flashing? Don&apos;t wait — we offer a rapid emergency callout
            service across Manchester.
          </p>
          <p className="text-red-200 text-base mb-8">
            We respond quickly to protect your property from further damage.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:01614567890"
              className="bg-white text-red-800 hover:bg-red-50 px-7 py-4 rounded-xl font-bold text-lg transition-colors flex items-center justify-center gap-2 shadow-lg"
            >
              <Phone className="w-5 h-5" />
              Call Now: 0161 456 7890
            </a>
            <a
              href="#contact"
              className="bg-white/15 hover:bg-white/25 text-white border border-white/30 px-7 py-4 rounded-xl font-semibold text-lg transition-colors flex items-center justify-center gap-2"
            >
              Request Free Quote
              <ChevronRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
