import { MessageSquare, ClipboardCheck, HardHat, ThumbsUp } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    step: "01",
    title: "Get in Touch",
    description:
      "Give us a call or fill in our online form. Tell us about your roofing issue or project and we'll arrange a convenient time to visit.",
  },
  {
    icon: ClipboardCheck,
    step: "02",
    title: "Free Roof Assessment",
    description:
      "We inspect the roof, identify the problem and provide a clear, written quote with no hidden charges. No obligation, no pressure.",
  },
  {
    icon: HardHat,
    step: "03",
    title: "Work Completed",
    description:
      "Our experienced team carries out the roofing work to a high standard, keeping you informed throughout. We respect your property at all times.",
  },
  {
    icon: ThumbsUp,
    step: "04",
    title: "Final Inspection & Tidy Finish",
    description:
      "We walk you through the completed work, answer any questions and leave your property clean and tidy. Your satisfaction is guaranteed.",
  },
];

export default function Process() {
  return (
    <section className="py-20 md:py-28 bg-off-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-warm font-semibold text-sm uppercase tracking-wider mb-3">
            How It Works
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-navy mb-4">
            Simple, Straightforward Process
          </h2>
          <p className="text-slate-mid text-lg">
            From your first call to the finished job — here&apos;s how we make roofing
            work hassle-free.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map(({ icon: Icon, step, title, description }, index) => (
            <div key={step} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[calc(50%+40px)] w-[calc(100%-60px)] h-[2px] bg-border" />
              )}

              <div className="bg-white rounded-2xl p-7 border border-border text-center relative shadow-sm">
                <div className="w-14 h-14 bg-navy rounded-2xl flex items-center justify-center mx-auto mb-4 relative">
                  <Icon className="w-6 h-6 text-warm-light" />
                  <span className="absolute -top-2 -right-2 bg-warm text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                    {step}
                  </span>
                </div>
                <h3 className="font-heading text-lg text-navy mb-2">
                  {title}
                </h3>
                <p className="text-slate-mid text-sm leading-relaxed">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
