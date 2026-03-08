import { CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image side */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80"
                alt="Roofing work in progress on a residential property"
                className="w-full h-[400px] md:h-[480px] object-cover"
              />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -right-4 md:right-8 bg-navy text-white rounded-xl p-5 shadow-xl max-w-[220px]">
              <div className="font-heading text-3xl text-warm-light mb-1">
                20+
              </div>
              <div className="text-sm text-slate-light">
                Years serving Manchester homeowners and businesses
              </div>
            </div>
          </div>

          {/* Content side */}
          <div>
            <p className="text-warm font-semibold text-sm uppercase tracking-wider mb-3">
              About Us
            </p>
            <h2 className="font-heading text-3xl md:text-4xl text-navy mb-6">
              Experienced Local Roofers You Can Count On
            </h2>
            <div className="space-y-4 text-slate-mid leading-relaxed mb-8">
              <p>
                Kennedy Roofing &amp; Co Ltd has been providing dependable
                roofing services across Manchester and Greater Manchester for
                over two decades. What started as a small family operation has
                grown into a trusted local roofing company with a strong
                reputation for quality workmanship and reliable service.
              </p>
              <p>
                We handle everything from straightforward repairs and gutter
                replacements to full re-roofs and complex leadwork. Every member
                of our team is experienced, fully insured and committed to
                getting the job done properly — first time.
              </p>
              <p>
                We&apos;re proud to be a local company. We understand
                Manchester&apos;s weather, its older housing stock and the
                specific challenges that come with roofing in the North West.
                Our approach is simple: honest advice, fair pricing and work
                that lasts.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {[
                "Over 3,500 jobs completed",
                "Residential & commercial work",
                "Fully insured & qualified",
                "Free, no-obligation quotes",
                "Clean, tidy workmanship",
                "Reliable & on schedule",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-warm shrink-0" />
                  <span className="text-sm text-slate-dark font-medium">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
