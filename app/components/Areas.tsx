import { MapPin, CheckCircle2 } from "lucide-react";

const areas = [
  "Manchester City Centre",
  "Salford",
  "Stockport",
  "Trafford",
  "Didsbury",
  "Chorlton",
  "Bury",
  "Oldham",
  "Bolton",
  "Rochdale",
  "Eccles",
  "Altrincham",
  "Sale",
  "Stretford",
  "Tameside",
  "Wigan",
];

export default function Areas() {
  return (
    <section id="areas" className="py-20 md:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-warm font-semibold text-sm uppercase tracking-wider mb-3">
              Areas We Cover
            </p>
            <h2 className="font-heading text-3xl md:text-4xl text-navy mb-4">
              Roofing Services Across Greater Manchester
            </h2>
            <p className="text-slate-mid text-lg leading-relaxed mb-6">
              Kennedy Roofing covers Manchester and the surrounding areas. If
              you&apos;re within Greater Manchester, there&apos;s a good chance
              we can help. Not sure if we cover your area? Just give us a ring
              and we&apos;ll let you know.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-navy hover:bg-charcoal text-white px-6 py-3 rounded-xl font-semibold transition-colors"
            >
              <MapPin className="w-4 h-4" />
              Check Your Area
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {areas.map((area) => (
              <div
                key={area}
                className="flex items-center gap-2 bg-white rounded-xl px-4 py-3 border border-border"
              >
                <CheckCircle2 className="w-4 h-4 text-warm shrink-0" />
                <span className="text-sm text-slate-dark font-medium">
                  {area}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
