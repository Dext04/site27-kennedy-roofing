import { Calendar, Hammer, Clock, ThumbsUp } from "lucide-react";

const stats = [
  {
    icon: Calendar,
    value: "20+",
    label: "Years' Experience",
  },
  {
    icon: Hammer,
    value: "3,500+",
    label: "Roofing Jobs Completed",
  },
  {
    icon: Clock,
    value: "24hr",
    label: "Emergency Response",
  },
  {
    icon: ThumbsUp,
    value: "98%",
    label: "Customer Satisfaction",
  },
];

export default function TrustStrip() {
  return (
    <section className="bg-charcoal border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-14">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-warm/10 rounded-xl mb-3">
                <Icon className="w-6 h-6 text-warm-light" />
              </div>
              <div className="font-heading text-3xl md:text-4xl text-white mb-1">
                {value}
              </div>
              <div className="text-slate-light text-sm">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
