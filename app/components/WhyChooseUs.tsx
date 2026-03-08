import {
  MapPin,
  Shield,
  FileText,
  Clock,
  Gem,
  Users,
} from "lucide-react";

const reasons = [
  {
    icon: MapPin,
    title: "Local Manchester Specialists",
    description:
      "We know Manchester's housing stock, weather patterns and building styles. Our team lives and works in the local area.",
  },
  {
    icon: Shield,
    title: "Fully Insured Workmanship",
    description:
      "Every job is backed by comprehensive public liability insurance, giving you complete peace of mind throughout the project.",
  },
  {
    icon: FileText,
    title: "Honest, Transparent Quotes",
    description:
      "No hidden costs or surprise extras. We provide clear, written quotes before any work begins so you know exactly what you're paying.",
  },
  {
    icon: Clock,
    title: "Reliable Turnaround",
    description:
      "We turn up when we say we will, get the job done on time, and keep you informed every step of the way. No chasing required.",
  },
  {
    icon: Gem,
    title: "Quality Materials",
    description:
      "We only use trusted, trade-quality materials from reputable suppliers. No cutting corners — your roof is built to perform.",
  },
  {
    icon: Users,
    title: "Friendly, Professional Team",
    description:
      "Our roofers are experienced, courteous and respectful of your property. We tidy up after every job and treat your home as our own.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 md:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-warm font-semibold text-sm uppercase tracking-wider mb-3">
            Why Choose Us
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-navy mb-4">
            Why Manchester Homeowners Trust Kennedy Roofing
          </h2>
          <p className="text-slate-mid text-lg leading-relaxed">
            We&apos;ve built our reputation on doing things properly — quality
            work, fair prices, and a team you can rely on.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="bg-white rounded-2xl p-7 border border-border shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-11 h-11 bg-navy rounded-xl flex items-center justify-center mb-4">
                <Icon className="w-5 h-5 text-warm-light" />
              </div>
              <h3 className="font-heading text-lg text-navy mb-2">{title}</h3>
              <p className="text-slate-mid text-sm leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
