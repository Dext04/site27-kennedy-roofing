import { Phone, Mail, MapPin } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About Us", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

const serviceLinks = [
  "Roof Repairs",
  "New Roofs",
  "Flat Roofing",
  "Emergency Repairs",
  "Slate & Tile",
  "Chimney Repairs",
  "Fascias & Guttering",
];

const areaLinks = [
  "Manchester",
  "Salford",
  "Stockport",
  "Trafford",
  "Bury",
  "Oldham",
  "Bolton",
  "Rochdale",
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                <span className="text-warm-light font-heading text-lg font-bold">
                  K
                </span>
              </div>
              <div>
                <span className="font-heading text-lg block">
                  Kennedy Roofing
                </span>
                <span className="text-slate-light text-xs">& Co Ltd</span>
              </div>
            </div>
            <p className="text-slate-light text-sm leading-relaxed mb-5">
              Trusted local roofers serving Manchester and Greater Manchester
              for over 20 years. Quality workmanship, honest pricing and
              reliable service — every time.
            </p>
            <div className="space-y-2.5">
              <a
                href="tel:01614567890"
                className="flex items-center gap-2 text-sm text-slate-light hover:text-warm-light transition-colors"
              >
                <Phone className="w-4 h-4" />
                0161 456 7890
              </a>
              <a
                href="mailto:info@kennedyroofing.co.uk"
                className="flex items-center gap-2 text-sm text-slate-light hover:text-warm-light transition-colors"
              >
                <Mail className="w-4 h-4" />
                info@kennedyroofing.co.uk
              </a>
              <div className="flex items-center gap-2 text-sm text-slate-light">
                <MapPin className="w-4 h-4" />
                Manchester, Greater Manchester
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-heading text-lg mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-light hover:text-warm-light transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg mb-5">Our Services</h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-sm text-slate-light hover:text-warm-light transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Areas */}
          <div>
            <h4 className="font-heading text-lg mb-5">Areas We Cover</h4>
            <ul className="space-y-2.5">
              {areaLinks.map((area) => (
                <li key={area}>
                  <a
                    href="#areas"
                    className="text-sm text-slate-light hover:text-warm-light transition-colors"
                  >
                    {area}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
            <p className="text-slate-light text-xs">
              © 2025 Kennedy Roofing & Co Ltd. All rights reserved.
            </p>
            <p className="text-slate-light/60 text-xs">
              Trusted roofers in Manchester &amp; Greater Manchester
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
