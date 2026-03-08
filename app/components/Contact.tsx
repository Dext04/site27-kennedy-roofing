"use client";

import { Phone, Mail, MapPin, Clock, Shield, Star, CheckCircle2 } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-warm font-semibold text-sm uppercase tracking-wider mb-3">
            Get in Touch
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-navy mb-4">
            Request a Free Quote
          </h2>
          <p className="text-slate-mid text-lg">
            Fill in the form below or give us a call. We&apos;ll get back to you
            promptly with a no-obligation quote.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Form */}
          <div className="lg:col-span-3">
            <form className="bg-off-white rounded-2xl border border-border p-7 md:p-9">
              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="block text-sm font-semibold text-navy mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. John Smith"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-white text-sm text-slate-dark placeholder:text-slate-light focus:outline-none focus:ring-2 focus:ring-warm/30 focus:border-warm transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-navy mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    placeholder="e.g. 07700 900123"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-white text-sm text-slate-dark placeholder:text-slate-light focus:outline-none focus:ring-2 focus:ring-warm/30 focus:border-warm transition-colors"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="block text-sm font-semibold text-navy mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. john@example.co.uk"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-white text-sm text-slate-dark placeholder:text-slate-light focus:outline-none focus:ring-2 focus:ring-warm/30 focus:border-warm transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-navy mb-1.5">
                    Postcode
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. M20 4BX"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-white text-sm text-slate-dark placeholder:text-slate-light focus:outline-none focus:ring-2 focus:ring-warm/30 focus:border-warm transition-colors"
                  />
                </div>
              </div>

              <div className="mb-5">
                <label className="block text-sm font-semibold text-navy mb-1.5">
                  Service Required
                </label>
                <select className="w-full px-4 py-3 rounded-xl border border-border bg-white text-sm text-slate-dark focus:outline-none focus:ring-2 focus:ring-warm/30 focus:border-warm transition-colors">
                  <option value="">Select a service...</option>
                  <option>Roof Repairs</option>
                  <option>New Roof Installation</option>
                  <option>Flat Roofing</option>
                  <option>Emergency Roof Repair</option>
                  <option>Slate &amp; Tile Roofing</option>
                  <option>Chimney Repairs</option>
                  <option>Fascias, Soffits &amp; Guttering</option>
                  <option>Leadwork</option>
                  <option>Roof Inspection</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-semibold text-navy mb-1.5">
                  Tell Us About Your Project
                </label>
                <textarea
                  rows={4}
                  placeholder="Briefly describe the issue or work required..."
                  className="w-full px-4 py-3 rounded-xl border border-border bg-white text-sm text-slate-dark placeholder:text-slate-light focus:outline-none focus:ring-2 focus:ring-warm/30 focus:border-warm transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-warm hover:bg-warm-dark text-white py-4 rounded-xl font-bold text-lg transition-colors shadow-md shadow-warm/20"
              >
                Request Free Quote
              </button>

              {/* Trust badges under form */}
              <div className="flex flex-wrap items-center justify-center gap-4 mt-5 pt-5 border-t border-border">
                <div className="flex items-center gap-1.5 text-xs text-slate-mid">
                  <Shield className="w-3.5 h-3.5 text-warm" />
                  Fully Insured
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-mid">
                  <Star className="w-3.5 h-3.5 text-warm" />
                  4.9/5 Rating
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-mid">
                  <CheckCircle2 className="w-3.5 h-3.5 text-warm" />
                  No Obligation
                </div>
              </div>
            </form>
          </div>

          {/* Contact info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-navy rounded-2xl p-7 text-white">
              <h3 className="font-heading text-xl mb-6">Contact Details</h3>

              <div className="space-y-5">
                <a
                  href="tel:01614567890"
                  className="flex items-start gap-3 group"
                >
                  <div className="w-10 h-10 bg-warm/15 rounded-xl flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-warm-light" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-light mb-0.5">Phone</p>
                    <p className="font-semibold group-hover:text-warm-light transition-colors">
                      0161 456 7890
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:info@kennedyroofing.co.uk"
                  className="flex items-start gap-3 group"
                >
                  <div className="w-10 h-10 bg-warm/15 rounded-xl flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-warm-light" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-light mb-0.5">Email</p>
                    <p className="font-semibold group-hover:text-warm-light transition-colors">
                      info@kennedyroofing.co.uk
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-warm/15 rounded-xl flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-warm-light" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-light mb-0.5">
                      Areas Covered
                    </p>
                    <p className="font-semibold">
                      Manchester &amp; Greater Manchester
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-warm/15 rounded-xl flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-warm-light" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-light mb-0.5">
                      Opening Hours
                    </p>
                    <p className="font-semibold">Mon–Fri: 7:30am – 6:00pm</p>
                    <p className="text-sm text-slate-light">
                      Sat: 8:00am – 1:00pm
                    </p>
                    <p className="text-sm text-slate-light">
                      Emergency callouts available
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick call card */}
            <div className="bg-warm/10 border border-warm/20 rounded-2xl p-6 text-center">
              <p className="font-heading text-lg text-navy mb-2">
                Prefer to Talk?
              </p>
              <p className="text-slate-mid text-sm mb-4">
                Give us a call for a quick chat about your roofing needs.
              </p>
              <a
                href="tel:01614567890"
                className="inline-flex items-center gap-2 bg-navy hover:bg-charcoal text-white px-6 py-3 rounded-xl font-semibold transition-colors"
              >
                <Phone className="w-4 h-4" />
                0161 456 7890
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
