"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Do you offer free quotes?",
    answer:
      "Yes, all our quotes are completely free and come with no obligation. We'll visit your property, inspect the roof and provide a clear, written quotation so you know exactly what's involved before any work begins.",
  },
  {
    question: "Can you help with emergency leaks?",
    answer:
      "Absolutely. We offer a fast emergency roof repair service across Manchester and Greater Manchester. If you've got an active leak or storm damage, call us straight away and we'll aim to get to you as quickly as possible to make the area safe.",
  },
  {
    question: "Do you cover all of Greater Manchester?",
    answer:
      "We cover Manchester and most surrounding areas including Salford, Stockport, Trafford, Bury, Oldham, Bolton, Rochdale and more. If you're unsure whether we cover your area, give us a ring and we'll let you know.",
  },
  {
    question: "How quickly can you inspect a roof?",
    answer:
      "For standard enquiries, we usually arrange a roof inspection within a few working days. For urgent issues or active leaks, we can often attend the same day or the following morning depending on availability.",
  },
  {
    question: "Do you work on both tile and slate roofs?",
    answer:
      "Yes, we work with all common roofing materials including natural slate, concrete tiles, clay tiles, flat roofing systems (GRP, EPDM, felt) and leadwork. Whatever your roof type, we have the experience to handle it.",
  },
  {
    question: "Are you insured?",
    answer:
      "Yes, Kennedy Roofing carries full public liability insurance. All our work is covered, giving you complete peace of mind. We're happy to provide proof of insurance on request.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 md:py-28 bg-off-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <p className="text-warm font-semibold text-sm uppercase tracking-wider mb-3">
            FAQ
          </p>
          <h2 className="font-heading text-3xl md:text-4xl text-navy mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-mid text-lg">
            Common questions from homeowners looking for roofers in Manchester.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl border border-border overflow-hidden"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="w-full flex items-center justify-between p-5 text-left hover:bg-off-white transition-colors"
              >
                <span className="font-semibold text-navy text-[15px] pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-slate-mid shrink-0 transition-transform duration-200 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-5 pb-5 pt-0">
                  <p className="text-slate-mid text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
