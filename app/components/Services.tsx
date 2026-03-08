import {
  Wrench,
  Home,
  Layers,
  AlertTriangle,
  LayoutGrid,
  Flame,
  Droplets,
  ChevronRight,
} from "lucide-react";

const services = [
  {
    icon: Wrench,
    title: "Roof Repairs",
    description:
      "Slipped tiles, damaged flashing, leaks — we diagnose and fix roof problems quickly. From small patch repairs to larger restoration work across Manchester.",
  },
  {
    icon: Home,
    title: "New Roofs",
    description:
      "Full roof installations for new builds, extensions and complete re-roofs. We use quality materials and proven methods to deliver roofs built to last.",
  },
  {
    icon: Layers,
    title: "Flat Roofing",
    description:
      "GRP fibreglass, EPDM rubber and felt flat roofing systems. Ideal for garages, extensions and commercial properties across Greater Manchester.",
  },
  {
    icon: AlertTriangle,
    title: "Emergency Roof Repairs",
    description:
      "Storm damage? Active leak? We offer a fast emergency roof repair service across Manchester with rapid response to protect your property.",
  },
  {
    icon: LayoutGrid,
    title: "Slate & Tile Roofing",
    description:
      "Expert slate and tile work including replacement, re-laying and conservation. We work with natural slate, concrete tiles and clay tiles.",
  },
  {
    icon: Flame,
    title: "Chimney Repairs",
    description:
      "Chimney repointing, stack rebuilds, lead flashing and cowl fitting. We resolve chimney issues that cause leaks and structural problems.",
  },
  {
    icon: Droplets,
    title: "Fascias, Soffits & Guttering",
    description:
      "Full replacement and repair of uPVC fascias, soffits and guttering. Keeps your roofline tidy and protects against water damage.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <p className="text-warm font-semibold text-sm uppercase tracking-wider mb-3">
            Our Services
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-navy mb-4">
            Complete Roofing Services in Manchester
          </h2>
          <p className="text-slate-mid text-lg leading-relaxed">
            Whatever your roofing need, we have the skills and experience to
            deliver. From urgent repairs to planned installations, every job gets
            our full attention.
          </p>
        </div>

        {/* Service cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {services.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group bg-off-white hover:bg-navy border border-border hover:border-navy rounded-2xl p-6 transition-all duration-300 cursor-pointer"
            >
              <div className="w-12 h-12 bg-warm/10 group-hover:bg-warm/20 rounded-xl flex items-center justify-center mb-4 transition-colors">
                <Icon className="w-6 h-6 text-warm group-hover:text-warm-light transition-colors" />
              </div>
              <h3 className="font-heading text-xl text-navy group-hover:text-white mb-2 transition-colors">
                {title}
              </h3>
              <p className="text-slate-mid group-hover:text-slate-light text-sm leading-relaxed mb-4 transition-colors">
                {description}
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-1 text-warm group-hover:text-warm-light text-sm font-semibold transition-colors"
              >
                Get a Quote
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
