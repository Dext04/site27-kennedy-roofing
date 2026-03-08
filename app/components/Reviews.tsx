"use client";

import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Sarah T.",
    location: "Didsbury",
    rating: 5,
    text: "Had a leak coming through the bedroom ceiling after the heavy rain. Kennedy Roofing came out the next morning, found the problem straight away and had it sorted by lunchtime. Brilliant service, very fair price too.",
  },
  {
    name: "Mark H.",
    location: "Salford",
    rating: 5,
    text: "Used Kennedy for a full re-roof on our 1930s semi. The team were punctual, tidy and the finish is excellent. They even pointed out a chimney issue and fixed it at a very reasonable cost. Would recommend to anyone.",
  },
  {
    name: "Janet & Dave R.",
    location: "Stockport",
    rating: 5,
    text: "We needed new fascias, soffits and guttering all round the house. Kennedy Roofing gave us a clear quote, turned up on time and did a cracking job. The house looks so much smarter now. Really pleased.",
  },
  {
    name: "Paul W.",
    location: "Chorlton",
    rating: 5,
    text: "Fantastic emergency response. Tiles came off during a storm and they were out within hours to make it safe. Came back a few days later for the full repair. Professional from start to finish.",
  },
  {
    name: "Linda M.",
    location: "Trafford",
    rating: 5,
    text: "I had three quotes for a flat roof on the garage extension. Kennedy were the most honest and best value. No pressure, just practical advice. The finished roof looks great and they left the garden spotless.",
  },
  {
    name: "James K.",
    location: "Bury",
    rating: 4,
    text: "Reliable and straightforward. They replaced several broken slates and re-sealed the ridge tiles. No fuss, fair price, and they even sent photos of the work when it was done. Good lads.",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-warm font-semibold text-sm uppercase tracking-wider mb-3">
            Customer Reviews
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-navy mb-4">
            What Our Customers Say
          </h2>
          <p className="text-slate-mid text-lg">
            Real feedback from homeowners across Manchester and Greater
            Manchester.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="bg-off-white rounded-2xl p-7 border border-border hover:shadow-md transition-shadow"
            >
              <Quote className="w-8 h-8 text-warm/20 mb-3" />
              <p className="text-slate-dark text-sm leading-relaxed mb-5">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div>
                  <p className="font-semibold text-navy text-sm">
                    {review.name}
                  </p>
                  <p className="text-slate-mid text-xs">{review.location}</p>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < review.rating
                          ? "text-warm-light fill-warm-light"
                          : "text-border"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
